#!/usr/bin/env python3
"""Transcribe voiceover audio into word-level Remotion captions (captions.json).

Uses faster-whisper with word_timestamps=True and optional alignment against an
exact Hinglish / Indian-English script so spellings stay 100% accurate.

Usage examples:
  .venv/bin/python scripts/transcribe.py --video video-1
  .venv/bin/python scripts/transcribe.py --video video-1 --script videos/video-1/script.txt
  .venv/bin/python scripts/transcribe.py --video video-1 --text "Aaj baat karte hain SIP ki..." --model small
"""

from __future__ import annotations

import argparse
import difflib
import json
import os
import re
import shutil
import subprocess
import sys
from pathlib import Path
from typing import Any

import numpy as np

# Avoid huggingface-hub Xet client stalls on macOS; use standard HTTPS CDN.
os.environ.setdefault("HF_HUB_DISABLE_XET", "1")

from faster_whisper import WhisperModel

AUDIO_EXTENSIONS = {".mp3", ".wav", ".m4a", ".aac", ".ogg", ".flac"}
FPS_DEFAULT = 30


def find_video_audio(video_dir: Path) -> Path:
    audio_dir = video_dir / "audio"
    if not audio_dir.exists():
        raise FileNotFoundError(f"Audio directory not found: {audio_dir}")
    candidates = sorted(
        p
        for p in audio_dir.iterdir()
        if p.is_file() and p.suffix.lower() in AUDIO_EXTENSIONS and not p.name.startswith(".")
    )
    if not candidates:
        raise FileNotFoundError(
            f"No audio file ({', '.join(sorted(AUDIO_EXTENSIONS))}) found in {audio_dir}"
        )
    if len(candidates) > 1:
        print(
            f"[transcribe] Multiple audio files found in {audio_dir}; using {candidates[0].name}",
            file=sys.stderr,
        )
    return candidates[0]


def decode_audio_ffmpeg(audio_path: Path, sample_rate: int = 16000) -> np.ndarray:
    """Decode any audio file to 16kHz mono float32 PCM via ffmpeg."""
    cmd = [
        "ffmpeg",
        "-nostdin",
        "-threads",
        "0",
        "-i",
        str(audio_path),
        "-f",
        "s16le",
        "-ac",
        "1",
        "-acodec",
        "pcm_s16le",
        "-ar",
        str(sample_rate),
        "-",
    ]
    res = subprocess.run(cmd, capture_output=True, check=False)
    if res.returncode != 0:
        err = res.stderr.decode("utf-8", errors="replace")
        raise RuntimeError(f"ffmpeg failed to decode {audio_path}:\n{err}")
    return np.frombuffer(res.stdout, np.int16).flatten().astype(np.float32) / 32768.0


def get_audio_duration_seconds(audio_path: Path) -> float:
    cmd = [
        "ffprobe",
        "-v",
        "error",
        "-show_entries",
        "format=duration",
        "-of",
        "default=noprint_wrappers=1:nokey=1",
        str(audio_path),
    ]
    res = subprocess.run(cmd, capture_output=True, text=True, check=False)
    if res.returncode == 0 and res.stdout.strip():
        return float(res.stdout.strip())
    return 0.0


def normalize_token(word: str) -> str:
    return re.sub(r"[^\w]", "", word.lower(), flags=re.UNICODE)


def tokenize_script(script_text: str) -> list[str]:
    return [tok for tok in re.split(r"\s+", script_text.strip()) if tok]


def align_script_with_whisper(
    script_words: list[str],
    whisper_words: list[dict[str, Any]],
    total_duration_ms: int,
) -> list[dict[str, Any]]:
    if not script_words:
        return whisper_words
    if not whisper_words:
        step = max(120, total_duration_ms // max(1, len(script_words)))
        return [
            {
                "word": w,
                "startMs": i * step,
                "endMs": (i + 1) * step,
                "confidence": None,
            }
            for i, w in enumerate(script_words)
        ]

    s_norm = [normalize_token(w) for w in script_words]
    w_norm = [normalize_token(w["word"]) for w in whisper_words]

    matcher = difflib.SequenceMatcher(None, w_norm, s_norm, autojunk=False)
    aligned: list[dict[str, Any]] = []

    for tag, i1, i2, j1, j2 in matcher.get_opcodes():
        if tag == "equal":
            for wi, sj in zip(range(i1, i2), range(j1, j2)):
                ww = whisper_words[wi]
                aligned.append(
                    {
                        "word": script_words[sj],
                        "startMs": ww["startMs"],
                        "endMs": ww["endMs"],
                        "confidence": ww["confidence"],
                    }
                )
        elif tag in ("replace", "insert"):
            count = j2 - j1
            if count == 0:
                continue

            if i2 > i1:
                span_start = whisper_words[i1]["startMs"]
                span_end = whisper_words[i2 - 1]["endMs"]
            else:
                prev_end = (
                    aligned[-1]["endMs"]
                    if aligned
                    else (whisper_words[i1 - 1]["endMs"] if i1 > 0 else 0)
                )
                next_start = (
                    whisper_words[i1]["startMs"]
                    if i1 < len(whisper_words)
                    else max(prev_end + count * 220, total_duration_ms)
                )
                span_start = prev_end
                span_end = max(span_start + count * 120, next_start)

            span_duration = max(count * 80, span_end - span_start)
            step = span_duration / count
            for offset, sj in enumerate(range(j1, j2)):
                w_start = round(span_start + offset * step)
                w_end = round(span_start + (offset + 1) * step)
                aligned.append(
                    {
                        "word": script_words[sj],
                        "startMs": w_start,
                        "endMs": max(w_start + 60, w_end),
                        "confidence": None,
                    }
                )
        elif tag == "delete":
            # Whisper hallucinated or split extra tokens not present in the script.
            continue

    return aligned


def to_remotion_captions(timed_words: list[dict[str, Any]]) -> list[dict[str, Any]]:
    captions: list[dict[str, Any]] = []
    prev_end_ms = 0

    for idx, item in enumerate(timed_words):
        raw_word = item["word"].strip()
        if not raw_word:
            continue

        start_ms = max(prev_end_ms, int(item["startMs"]))
        end_ms = max(start_ms + 50, int(item["endMs"]))
        prev_end_ms = end_ms
        midpoint = (start_ms + end_ms) // 2

        captions.append(
            {
                "text": raw_word if idx == 0 else f" {raw_word}",
                "startMs": start_ms,
                "endMs": end_ms,
                "timestampMs": midpoint,
                "confidence": (
                    round(float(item["confidence"]), 4)
                    if item.get("confidence") is not None
                    else None
                ),
            }
        )

    return captions


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Transcribe voiceover audio into Remotion word-level captions.json"
    )
    parser.add_argument(
        "audio_path",
        nargs="?",
        help="Optional direct path to an audio file (otherwise pass --video video-X)",
    )
    parser.add_argument(
        "--video",
        help="Video folder name under videos/ (e.g. video-1)",
    )
    parser.add_argument(
        "--script",
        help="Optional path to a .txt file containing the exact Hinglish script",
    )
    parser.add_argument(
        "--text",
        help="Optional inline string containing the exact Hinglish script",
    )
    parser.add_argument(
        "--model",
        default="base",
        help="Whisper model size (tiny, base, small, medium, large-v3). Default: base",
    )
    parser.add_argument(
        "--language",
        default=None,
        help="Language code (e.g. 'en' for Romanized Hinglish, 'hi', or 'auto').",
    )
    parser.add_argument(
        "--output",
        help="Output captions.json path (defaults to videos/video-X/captions.json)",
    )
    parser.add_argument(
        "--no-sync-public",
        action="store_true",
        help="Skip copying audio to public/videos/<video>/",
    )
    args = parser.parse_args()

    root_dir = Path(__file__).resolve().parent.parent

    if args.video:
        video_dir = root_dir / "videos" / args.video
        audio_path = (
            Path(args.audio_path).resolve()
            if args.audio_path
            else find_video_audio(video_dir)
        )
        output_path = (
            Path(args.output).resolve()
            if args.output
            else video_dir / "captions.json"
        )
    elif args.audio_path:
        audio_path = Path(args.audio_path).resolve()
        video_dir = audio_path.parent.parent
        output_path = (
            Path(args.output).resolve()
            if args.output
            else video_dir / "captions.json"
        )
    else:
        parser.error("Provide either --video video-X or a direct audio_path.")
        return 2

    if not audio_path.exists():
        raise FileNotFoundError(f"Audio file not found: {audio_path}")

    script_text: str | None = None
    if args.script:
        script_text = Path(args.script).read_text(encoding="utf-8").strip()
    elif args.text:
        script_text = args.text.strip()
    elif (video_dir / "script.txt").exists():
        script_text = (video_dir / "script.txt").read_text(encoding="utf-8").strip()
        print(f"[transcribe] Auto-loaded script from {video_dir / 'script.txt'}")

    # Default to 'en' when Romanized script is given so Whisper emits Latin tokens
    # instead of Devanagari, making alignment clean for Hinglish.
    language = args.language
    if language == "auto":
        language = None
    elif language is None:
        language = "en"

    duration_sec = get_audio_duration_seconds(audio_path)
    total_duration_ms = round(duration_sec * 1000)

    print(f"[transcribe] Audio: {audio_path}")
    print(f"[transcribe] Model: faster-whisper ({args.model}, language={language or 'auto'})")

    model = WhisperModel(args.model, device="cpu", compute_type="int8")
    audio_waveform = decode_audio_ffmpeg(audio_path, sample_rate=16000)
    segments, info = model.transcribe(
        audio_waveform,
        language=language,
        word_timestamps=True,
        initial_prompt=script_text,
        vad_filter=True,
    )

    if total_duration_ms == 0 and getattr(info, "duration", 0):
        duration_sec = float(info.duration)
        total_duration_ms = round(duration_sec * 1000)

    whisper_words: list[dict[str, Any]] = []
    for segment in segments:
        if not segment.words:
            continue
        for w in segment.words:
            token = w.word.strip()
            if not token:
                continue
            whisper_words.append(
                {
                    "word": token,
                    "startMs": round(w.start * 1000),
                    "endMs": round(w.end * 1000),
                    "confidence": w.probability,
                }
            )

    if script_text:
        script_words = tokenize_script(script_text)
        timed_words = align_script_with_whisper(
            script_words, whisper_words, total_duration_ms
        )
        print(
            f"[transcribe] Aligned {len(script_words)} script words with {len(whisper_words)} Whisper tokens"
        )
    else:
        timed_words = whisper_words
        print(f"[transcribe] Extracted {len(timed_words)} Whisper word tokens")

    captions = to_remotion_captions(timed_words)
    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text(
        json.dumps(captions, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )
    print(f"[transcribe] Wrote {len(captions)} captions -> {output_path}")

    if args.video and not args.no_sync_public:
        public_video_dir = root_dir / "public" / "videos" / args.video
        public_video_dir.mkdir(parents=True, exist_ok=True)
        dest_audio = public_video_dir / f"voiceover{audio_path.suffix.lower()}"
        shutil.copy2(audio_path, dest_audio)

        effective_duration_sec = duration_sec or (
            captions[-1]["endMs"] / 1000.0 if captions else 10.0
        )
        meta = {
            "videoId": args.video,
            "sourceAudio": str(audio_path.relative_to(root_dir)),
            "publicAudio": f"videos/{args.video}/{dest_audio.name}",
            "durationInSeconds": round(effective_duration_sec, 3),
            "durationInFrames": max(30, round(effective_duration_sec * FPS_DEFAULT) + 15),
            "fps": FPS_DEFAULT,
            "wordCount": len(captions),
        }
        meta_path = video_dir / "meta.json"
        meta_path.write_text(json.dumps(meta, indent=2) + "\n", encoding="utf-8")
        print(f"[transcribe] Synced public audio -> {dest_audio}")
        print(f"[transcribe] Wrote metadata -> {meta_path}")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
