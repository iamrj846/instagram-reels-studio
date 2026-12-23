#!/usr/bin/env python3
"""Master Sarvam / TTS voiceover audio for crisp talking-avatar & Remotion Reels.

Pipeline:
1. Detects active speech segments using Silero VAD (`silero-vad`) and strips dead silences
   while preserving natural 70ms breath transitions.
2. Time-stretches speech cleanly by `--speed` (default 1.15x) WITHOUT pitch shift via FFmpeg `atempo`.
3. Exports both:
   - Pure clean speech WAV (`--out-clean`, fed to EchoMimicV2 / Hallo2 / Whisper)
   - Mastered WAV mixed with a looping dark ambient BGM bed at `--bgm-db` (-20dB default).
"""

from __future__ import annotations

import argparse
import json
import subprocess
import tempfile
from pathlib import Path

import numpy as np
import soundfile as sf


def run_ffmpeg(args: list[str]) -> None:
    cmd = ["ffmpeg", "-y", "-v", "error", *args]
    res = subprocess.run(cmd, capture_output=True, text=True, check=False)
    if res.returncode != 0:
        raise RuntimeError(f"FFmpeg error:\n{res.stderr}")


def detect_speech_timestamps_silero(audio_16k: np.ndarray, sr: int = 16000) -> list[dict[str, int]]:
    import torch
    from silero_vad import get_speech_timestamps, load_silero_vad

    model = load_silero_vad()
    wav_tensor = torch.from_numpy(audio_16k.astype(np.float32))
    segments = get_speech_timestamps(
        wav_tensor,
        model,
        sampling_rate=sr,
        threshold=0.45,
        min_speech_duration_ms=120,
        min_silence_duration_ms=200,
        speech_pad_ms=65,
        return_seconds=False,
    )
    return [{"start": int(s["start"]), "end": int(s["end"])} for s in segments]


def strip_silence_vad(
    input_wav: Path,
    stripped_wav: Path,
    max_gap_ms: int = 75,
) -> tuple[float, float, int]:
    """Decode to 16kHz mono for Silero VAD, then splice high-sample-rate audio cleanly."""
    with tempfile.TemporaryDirectory() as tmp:
        tmp_16k = Path(tmp) / "vad_16k.wav"
        run_ffmpeg(["-i", str(input_wav), "-ac", "1", "-ar", "16000", str(tmp_16k)])
        wav_16k, sr_16k = sf.read(str(tmp_16k), dtype="float32")
        if wav_16k.ndim > 1:
            wav_16k = wav_16k.mean(axis=1)

        orig_audio, orig_sr = sf.read(str(input_wav), dtype="float32")
        if orig_audio.ndim > 1:
            orig_audio = orig_audio.mean(axis=1)
        orig_dur = len(orig_audio) / orig_sr

        segments = detect_speech_timestamps_silero(wav_16k, sr_16k)
        if not segments:
            sf.write(str(stripped_wav), orig_audio, orig_sr, subtype="PCM_16")
            return orig_dur, orig_dur, 0

        ratio = orig_sr / sr_16k
        gap_samples = int((max_gap_ms / 1000.0) * orig_sr)
        fade_samples = min(int(0.008 * orig_sr), 256)
        chunks: list[np.ndarray] = []
        silence_pad = np.zeros(gap_samples, dtype=np.float32)

        for idx, seg in enumerate(segments):
            s = max(0, int(seg["start"] * ratio))
            e = min(len(orig_audio), int(seg["end"] * ratio))
            if e <= s:
                continue
            piece = orig_audio[s:e].copy()
            if len(piece) > 2 * fade_samples:
                ramp = np.linspace(0.0, 1.0, fade_samples, dtype=np.float32)
                piece[:fade_samples] *= ramp
                piece[-fade_samples:] *= ramp[::-1]
            chunks.append(piece)
            if idx < len(segments) - 1 and gap_samples > 0:
                chunks.append(silence_pad)

        out_audio = np.concatenate(chunks) if chunks else orig_audio
        sf.write(str(stripped_wav), out_audio, orig_sr, subtype="PCM_16")
        return orig_dur, len(out_audio) / orig_sr, len(segments)


def build_atempo_filter(speed: float) -> str:
    """Chain safe FFmpeg atempo stages (0.5..2.0) to preserve pitch perfectly."""
    factors: list[float] = []
    remaining = speed
    while remaining > 2.0:
        factors.append(2.0)
        remaining /= 2.0
    while remaining < 0.5:
        factors.append(0.5)
        remaining /= 0.5
    factors.append(remaining)
    return ",".join(f"atempo={f:.5f}" for f in factors)


def master_audio(
    input_wav: Path,
    out_clean_wav: Path,
    out_master_wav: Path,
    bgm_path: Path | None,
    speed: float = 1.15,
    bgm_db: float = -20.0,
    max_gap_ms: int = 75,
) -> dict[str, float | int | str]:
    out_clean_wav.parent.mkdir(parents=True, exist_ok=True)
    out_master_wav.parent.mkdir(parents=True, exist_ok=True)

    with tempfile.TemporaryDirectory() as tmp:
        stripped = Path(tmp) / "stripped.wav"
        orig_dur, stripped_dur, seg_count = strip_silence_vad(
            input_wav, stripped, max_gap_ms=max_gap_ms
        )

        # Normalize speech loudness cleanly + pitch-preserving time stretch
        atempo = build_atempo_filter(speed)
        run_ffmpeg([
            "-i", str(stripped),
            "-af", f"{atempo},highpass=f=75,acompressor=threshold=-18dB:ratio=2.5:attack=5:release=60,alimiter=limit=0.95",
            "-ar", "44100",
            "-ac", "1",
            str(out_clean_wav),
        ])

        clean_info = sf.info(str(out_clean_wav))
        final_dur = clean_info.duration

        if bgm_path and bgm_path.exists():
            bgm_gain = 10 ** (bgm_db / 20.0)
            fade_start = max(0.0, final_dur - 0.6)
            filter_complex = (
                f"[0:a]aresample=44100,aformat=channel_layouts=stereo[voice];"
                f"[1:a]aloop=loop=-1:size=2e+09,atrim=0:{final_dur:.4f},"
                f"afade=t=out:st={fade_start:.4f}:d=0.6,volume={bgm_gain:.5f}[bgm];"
                f"[voice][bgm]amix=inputs=2:duration=first:dropout_transition=0:normalize=0,"
                f"alimiter=limit=0.96[out]"
            )
            run_ffmpeg([
                "-i", str(out_clean_wav),
                "-i", str(bgm_path),
                "-filter_complex", filter_complex,
                "-map", "[out]",
                "-ar", "44100",
                "-ac", "2",
                str(out_master_wav),
            ])
        else:
            run_ffmpeg(["-i", str(out_clean_wav), "-ac", "2", str(out_master_wav)])

        return {
            "source": str(input_wav),
            "originalDurationSec": round(orig_dur, 3),
            "vadStrippedDurationSec": round(stripped_dur, 3),
            "speechSegments": seg_count,
            "speed": speed,
            "finalDurationSec": round(final_dur, 3),
            "bgmMixed": bool(bgm_path and bgm_path.exists()),
            "bgmDb": bgm_db,
            "cleanVoiceover": str(out_clean_wav),
            "masteredAudio": str(out_master_wav),
        }


def main() -> None:
    parser = argparse.ArgumentParser(description="Prepare Sarvam voiceover with Silero VAD + speed + BGM mix.")
    parser.add_argument("--input", required=True, help="Raw Sarvam/TTS wav path")
    parser.add_argument("--out-clean", default="assets/voiceover_clean.wav", help="Clean speech output (for avatar lip-sync & Whisper)")
    parser.add_argument("--out-master", default="assets/voiceover_mastered.wav", help="Mastered speech + -20dB BGM mix")
    parser.add_argument("--bgm", default="public/sfx/dark-ambient-bed.wav", help="Optional BGM bed path")
    parser.add_argument("--speed", type=float, default=1.15, help="Pitch-preserved speed factor (default 1.15x)")
    parser.add_argument("--bgm-db", type=float, default=-20.0, help="BGM bed level in dB (default -20)")
    parser.add_argument("--max-gap-ms", type=int, default=75, help="Max silence gap kept between speech segments")
    args = parser.parse_args()

    bgm_path = Path(args.bgm) if args.bgm else None
    report = master_audio(
        input_wav=Path(args.input),
        out_clean_wav=Path(args.out_clean),
        out_master_wav=Path(args.out_master),
        bgm_path=bgm_path,
        speed=args.speed,
        bgm_db=args.bgm_db,
        max_gap_ms=args.max_gap_ms,
    )
    print(json.dumps(report, indent=2))


if __name__ == "__main__":
    main()
