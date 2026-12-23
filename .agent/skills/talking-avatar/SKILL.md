---
name: talking-avatar
description: End-to-end 100% free 4K Talking Avatar pipeline optimized for MacBook Air M1 + Google Colab Free T4 GPU (`EchoMimicV2` / `Hallo2`, `CodeFormer`, `Real-ESRGAN`, `BRIA RMBG-2.0`, `ProRes 4444` alpha overlay + Remotion `<TalkingPresenter />`).
---

# Talking Avatar Workflow (Mac M1 + Free Colab T4)

Use this workflow whenever a Reel features a photorealistic transparent presenter speaking Hinglish alongside 4K motion graphics.

## 1. Local Mac M1 Audio & Cutout Prep

1. Run audio mastering (`silero-vad` silence strip + pitch-safe `1.15x` acceleration + `-20dB` BGM mix):
   ```bash
   .venv/bin/python scripts/prep_audio.py \
     --input assets/voiceover_raw.wav \
     --out-clean assets/voiceover_clean.wav \
     --out-master assets/voiceover_mastered.wav \
     --bgm public/sfx/dark-ambient-bed.wav \
     --speed 1.15 \
     --bgm-db -20
   ```
   - Feed `voiceover_clean.wav` (dry speech) to neural lip-sync + Whisper.
   - Feed `voiceover_mastered.wav` (speech + `-20dB` dark ambient bed) into Remotion.
2. For rapid Mac M1 local cutout tests on `8GB` RAM, remove portrait background cleanly with `rembg[cpu]` / ONNX matting (`alpha_matting=True`) + studio edge feathering.

## 2. Cloud Neural Lip-Sync & Hair-Strand Alpha (Google Colab Free T4 GPU)

Open [scripts/colab_avatar_4k.ipynb](file:///Users/iamrj846/Desktop/instagram/scripts/colab_avatar_4k.ipynb) on Colab (`T4 GPU`, `16GB VRAM` — zero local CUDA required):
- **Motion Engine Toggle:**
  - `EchoMimicV2` (default): Upper-torso semi-body talking avatar with natural hand gestures.
  - `Hallo2`: High-detail tight portrait expression close-ups.
- **4K Face Restoration:** `CodeFormer` (`fidelity_weight=0.75`) + `Real-ESRGAN` (`2x` upscale) so facial pores, teeth, beard hair, and shirt stripes stay crisp at `2160x3840`.
- **Hair-Strand Alpha Removal:** `BRIA RMBG-2.0` (`briaai/RMBG-2.0`) per-frame segmentation into transparent RGBA frames.
- **Transparent Video Export:** FFmpeg `prores_ks -profile:v 4444 -pix_fmt yuva444p10le -vendor apl0` -> `avatar_overlay.mov` + `captions_word_level.json`.

## 3. Remotion Integration (`<TalkingPresenter />`)

Use `<TalkingPresenter />` (`src/components/TalkingPresenter.tsx`):
- `mode="lowerHalf"` / `"full"`: Anchors the transparent presenter cleanly in the lower/full stage (`zIndex: 25`) with subtle studio rim glow and soft bottom gradient feathering.
- `mode="pip"`: Smooth circular or rounded-square PiP avatar with animated accent rim while 3D visuals/charts dominate center screen.
- `mode="hidden"`: Auto-exits cleanly during full-screen shock beats.
- Supports both transparent `.mov` / `.webm` (`OffthreadVideo`) from Colab **and** studio-lit animated RGBA portrait cutout (`rembg` + organic M1 `noise2D` breathing/gestural motion) for fast local test renders.
- **8GB M1 Air Render Optimization:** Use pure radial-gradient backlight halos rather than `filter: drop-shadow(...)` or `filter: blur(...)` on 4K transparent overlays so Chrome composites frames cleanly without CPU blur bottlenecks.
