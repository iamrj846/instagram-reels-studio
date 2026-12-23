---
name: cinematic-remotion
description: 4K vertical (2160x3840, 30fps) cinematic Remotion production standards using `@remotion/transitions`, `@remotion/light-leaks`, `@remotion/noise`, `@remotion/three`, `lucide-react`, and Instagram Reels safe zones.
---

# Cinematic Remotion 4K Standards

Apply these rules across every 9:16 composition (`REEL_4K_WIDTH = 2160`, `REEL_4K_HEIGHT = 3840`, `REEL_FPS = 30`):

1. **Installed Motion & Shader Ecosystem:**
   - `@remotion/transitions` (`fade`, `slide`, `wipe`, `flip`, custom WebGL/optical sweeps)
   - `@remotion/light-leaks` & `@remotion/noise` for organic optical glow sweeps and ambient grain/breathing drift (`noise2D`).
   - `three` + `@types/three` + `@react-three/fiber` + `@remotion/three` for metallic PBR 3D hero assemblies (`RoomEnvironment` specular reflections, `preserveDrawingBuffer: true`, strict unmount `dispose()`).
   - `lucide-react` & bespoke vector SVGs (zero plain system emojis in charts/diagrams).

2. **Safe Margins & Framing (4K):**
   - Enforce `paddingHorizontal >= 150px` left/right so Instagram feed crops never clip text.
   - Keep `WordCaptions` in upper-middle (`top: 670px`, `maxWidth <= 1760px`) with 3–5 word Hinglish chunks and color-coded Gold/Crimson/Cyan numbers.
   - Keep critical stats, `<TalkingPresenter />`, and buttons clear of the bottom `~22%` (`paddingBottom >= 380px–460px`).
   - Zero decorative top `.EXE` / corner HUD pills above subtitles. Zero empty/blank dark stretches (`>= 32%` backdrop or full-stage 3D presence).
