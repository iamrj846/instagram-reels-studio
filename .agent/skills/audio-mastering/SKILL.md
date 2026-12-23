---
name: audio-mastering
description: Mastering Sarvam AI and Hinglish voiceovers on Apple Silicon using Silero VAD silence removal, pitch-preserving FFmpeg `atempo`, `-20dB` dark BGM ducking, and `faster-whisper` word alignment.
---

# Audio Mastering Workflow (`prep_audio.py` + `transcribe.py`)

Follow this checklist for every Instagram Reel voiceover:

1. **VAD Silence Trimming (`silero-vad`):**
   - Run `.venv/bin/python scripts/prep_audio.py --input <raw.wav> --speed 1.15 --bgm-db -20`.
   - `Silero VAD` (`threshold=0.45`, `min_silence_duration_ms=200`, `speech_pad_ms=65`) trims long synthetic pauses down to crisp `75ms` breaths with `8ms` anti-click crossfades.

2. **Pitch-Preserved Time Stretch (`1.15x`):**
   - Use FFmpeg `atempo` (`highpass=f=75, acompressor, alimiter`) instead of naive sample-rate resampling so deep natural vocal timbre stays crisp and unshifted.

3. **Cinema Soundscape Mixing (`-18dB` to `-22dB` BGM):**
   - Mix `public/sfx/dark-ambient-bed.wav` seamlessly via FFmpeg `aloop` at `-20dB` underneath spoken narration, keeping a clean `0.6s` tail fade.
   - Always retain `voiceover_clean.wav` (dry speech without BGM) for accurate `faster-whisper` / `EchoMimicV2` phonetic alignment.

4. **Word-Level Hinglish Timestamps (`captions.json`):**
   - Align exact spoken Hinglish spelling with `npm run transcribe -- --video video-X --model small`.
