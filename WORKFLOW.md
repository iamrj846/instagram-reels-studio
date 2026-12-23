# Instagram Reels Master Production Workflow & Playbook

Reusable Remotion workspace for cinema-grade, high-retention 4K (`2160x3840`) 9:16 Instagram Reels with pure-black documentary UI, 3D PBR visuals, and Hinglish word-level synced captions.

> **Living Document Rule:** Always read this entire file (`WORKFLOW.md`) before planning, scripting, or building any video (`video-7`, `video-8`, ...) or edit. Keep it updated whenever new user feedback arrives—superseding or deleting outdated rules so no contradictory instructions remain.

---

## 1. Directory Structure

- `references/` — Reference Reels (`Video-*.MP4`) for benchmarking hook speed, visual density, 3D craft, UI tactile realism, and camera motion.
- `videos/video-X/` — Per-video workspace:
  - `audio/` — Drop Sarvam AI (`.mp3` or `.wav`) voiceover here.
  - `script.txt` *(recommended)* — Exact spoken Hinglish words aligned 1:1 to `audio/` for typo-free caption timing.
  - `captions.json` — Generated word-level `@remotion/captions` timestamps.
  - `meta.json` — Generated audio path & native duration metadata.
  - `output/final-4k.mp4` — Final `2160x3840` 4K 30fps MP4 output.
- `public/videos/video-X/assets/` & `public/sfx/` — Scene backdrops, 3D textures, and custom SFX assets.
- `src/` — Shared Remotion setup, design tokens (`theme.ts`), reusable primitives (`src/components/`), and compositions (`src/compositions/`).
- `scripts/transcribe.py` — Local `faster-whisper` word-level timestamp extractor & Hinglish script aligner.

---

## 2. Production Commands

### Step A — Transcribe Audio & Generate Word Timestamps

1. Listen directly to `videos/video-X/audio/*` and measure exact duration via `ffprobe`.
2. Save the exact spoken Romanized Hinglish script in `videos/video-X/script.txt` (never guess pronunciation or skip listening).
3. Run transcription:

```bash
npm run transcribe -- --video video-X --model small
```

This writes `videos/video-X/captions.json`, updates `videos/video-X/meta.json` (`durationInFrames = Math.ceil(durationInSeconds * 30)`), and copies the voiceover into `public/videos/video-X/voiceover.wav`.

### Step B — Preview in Remotion Studio

```bash
npm run dev
```

Opens Remotion Studio (`http://localhost:3000`) to scrub frame-by-frame and verify sync.

### Step C — Typecheck & Lint

```bash
npm run lint
```

### Step D — Visual Still Audit & Final 4K (`2160x3840`) Render

Always verify composition metadata (`npx remotion compositions src/index.ts`), render 4K verification stills across all scenes & key beats to inspect typography/margins before full export, then render at 4K:

```bash
# Add "render:video-X" to package.json and register <Composition id="VideoX" /> in src/Root.tsx
npx remotion render src/index.ts VideoX videos/video-X/output/final-4k.mp4 --image-format=jpeg --jpeg-quality=92 --x264-preset=veryfast --timeout=90000 --concurrency=3
```

Verify the final `.mp4` stream dimensions (`2160x3840`), framerate (`30/1`), audio stream, and exact duration via `ffprobe`, then delete temporary scratch stills/bundles.

---

## 3. Pre-Flight Setup, Tools & Creative Mandate

1. **Autonomous Tools & Skills Installation:**
   - Before writing code for a new video, inspect installed npm packages (`@remotion/transitions`, `@remotion/rough-notation`, `@remotion/captions`, `@remotion/media`, `@remotion/paths`, `@remotion/shapes`, `@remotion/motion-blur`, `d3-geo`, `topojson-client`, `world-atlas`, `three`), Python venv tools, SFX synthesizers, AI image generators, and workspace skills (`.agents/skills/` including `video-shotcraft`, `anything2explainer`, `bang-motion`, `remotion-cinematic-skill`, `hyperframes`, and official Remotion skills).
   - Autonomously install any free tool, package, library, or skill needed to elevate production quality—do not wait to be asked.

2. **Creative Ownership & Strict Priority Hierarchy (Blueprint `.txt` Files Are Non-Strict Reference Only):**
   - **Priority Order:** Always prioritize **(1) `WORKFLOW.md` standards**, **(2) your own creative direction, visual storytelling judgment, and technical experience**, and **(3) per-video `.txt` instruction/blueprint files** (script/scene notes).
   - **Treat every per-video `.txt` instruction/blueprint file strictly as loose reference inspiration, NEVER as mandatory rules.** If a `.txt` file suggests static boxes, weak hooks, repetitive grids, or generic visuals, override those suggestions freely with bespoke 3D assets, dynamic moving graphs, maps, and cinematic motion design—while preserving factual accuracy and exact voiceover sync.
   - Periodically study `references/` reels to match or exceed their hook speed, UI polish, and 3D depth.

3. **Strict Audio-First Sync & Factual Discipline:**
   - Keep `durationInFrames` matched 100% to native `1.0x` voiceover audio (`getAudioDurationInSeconds`). Never stretch, pad, or truncate voiceover audio unless explicitly instructed.
   - **NEVER invent unverified numbers, dates, percentages, prices, or claims.** Every stat, chart, and headline must match verified sources or carry an explicit `EXAMPLE` tag when illustrating a hypothetical calculation.

---

## 4. Format, 4K Export & Instagram Safe Zones

1. **Export Specification (4K Always):**
   - Resolution: **`2160x3840`** (9:16 vertical 4K) at **`30 fps`**.
   - Output file: `videos/video-X/output/final-4k.mp4`.

2. **Mobile & Instagram Crop Safe Margins & Center-Zone Rule (CRITICAL):**
   - Instagram feeds, Reels UI bars, and side icons aggressively cover top, bottom (~28%), and extreme left/right edges. Enforce **`paddingHorizontal >= 220px`** (`<= 1720px` content width on `2160px`) so ZERO elements touch edges or Reels icons.
   - Keep `WordCaptions` `maxWidth <= 1720px` (`top: 560px–650px` in 4K).
   - **Expanded Center-to-Lower Stage (`y = 920px–2960px`, CRITICAL):** Utilize the expanded vertical hero zone (`y = 920px–2960px`, leaving `bottom >= 880px` clear of the lowest IG caption overlay and `left/right >= 160px` safe) for larger square/vertical framed videos, oversized photos, cutouts, and bold balanced rectangular cards. Fill full `2160x3840` screen (`100%` canvas) for dynamic zooming maps, satellite recon, aerials, and studio crimson stages—NEVER shrink maps or full-bleed photos into cramped small boxes when they belong edge-to-edge.
   - Keep boxes strictly square (`1:1`) or well-proportioned (`4:3`, `3:4`, `16:10`) cards—**NEVER use horizontally elongated skinny bars with small text**.
   - Keep ALL cards, news clippings, charts, UI mockups, and map frames strictly straight (`rotate(0deg)`). Zero tilted boxes or skewed cards.

---

## 5. Theme, Color Architecture & Virtual 3-Row Grid

1. **Pure Black (`#000000`) Base + Focused Multi-Accent Palette:**
   - Anchor every video on pure `#000000` with translucent dark frosted glass surfaces (`rgba(10, 12, 18, 0.85–0.94)` + subtle `1px–3px` semantic borders).
   - Limit each beat to `#000000` + **1 primary accent + 1 warning accent** so the viewer's eye locks immediately onto the punchline:
     - Danger / Layoffs / Traps / High APR: **Electric Crimson (`#FF3B30` / `#EF4444`)**
     - Money / Wealth / Fees / Bait: **Champagne Gold / Molten Amber (`#F59E0B` / `#EA580C`)**
     - AI / Tech / Terminals / Youth Data: **Cyber Cyan (`#06B6D4`) & Electric Violet (`#8B5CF6`)**
     - Solutions / Growth / Follow CTA: **Emerald Mint (`#10B981` / `#14B8A6`)**
   - Use opposing color temperatures (warm gold/amber vs. cold slate/crimson) for comparisons (e.g., rich vs. middle class, offer vs. reality).

2. **Virtual 3-Row Vertical Grid (NO Visible Divider Lines):**
   - **Row 1 (Upper Zone, `y ~ 670–980`):** Synced Hinglish word-by-word captions (`WordCaptions` kept clear over dark top 30% negative space).
   - **Row 2 (Upper-Middle Dock, `y ~ 1020–1680`):** Expressive Companion (`AnalystBuddy` / faceless channel character) paired with a LARGE mobile-readable News Clipping (`ArticleScreenshot` with `focusMode`) or Insight Card.
     - *INTRO EXCEPTION:* Omit the news clipping and character companion in Scene 1 so the cold open hooks purely on explosive visual scale and drama.
   - **Row 3 / Zone 3 (Lower Main Stage, `y ~ 1720–3460`):** Full-height dominant visual stage (`height ~ 1480px–1520px` or full-bleed hero layout). Never leave empty vertical voids above/below Zone 3 boxes or render empty shells waiting 150+ frames to populate.

---

## 6. Visual Diversity, Backgrounds & Mobile Readability

1. **Zero Monotonic Layouts & Bespoke Scene Invention (Strict Data-Only Boxes):**
   - **Never repeat the same structural template or dashboard layout across scenes.** Keep every scene crisp and punchy (**maximum 4–5 seconds per scene**, unless an extended continuous graph/quote beat strictly demands 6–7s) so the edit maintains explosive visual momentum and never turns static or boring. Use zoom-in/zoom-out focus shifts and dynamic optical transitions between focal subjects.
   - **Strict Box Rule & Healthy Proportions:** Only use static boxes/cards when strictly necessary to present unavoidable structured data, voting/sensor tallies, checklists, or realistic OS/chat alerts (`<= 3` scannable rows). **NEVER design skinny elongated horizontal bars (very low height + extreme width).** Keep cards well-proportioned (tall feature frames, balanced `4:3` / `1:1` grids, or investigation cards) enclosing generous typography and real subject imagery.
   - **Never Overuse Maps (Max 1–2 Scenes per Reel):** Reserve maps & 3D globes strictly for geographical openings or multi-country transitions; across the rest of the video vary boldly across **linked investigation corkboards with pins & string threads, dedicated AI subject photography inside frames, interactive app screens, radial dials, and physical 3D metaphors**.
   - Alternate dynamically across this visual toolkit:
     - **Photorealistic 3D Hero Objects & Multi-Part Props** (e.g., 3D amphitheater seating bowls, glossy padlocks wrapped in caution tape, tilted laptops, metallic EMV keycards swiping open 3D cargo containers, glowing charcoal braziers, frosted-glass ice slabs that crack apart)
     - **Dynamic Moving Graphs & Live Metaphors** (tilting physical seesaws/weighing scales, live vote-threshold bars with angled stamps, 3D stacked cube bars, 12-month radial wheels morphing into donut charts with a 3D hero nested inside, live ECG traces, sliding ratio bars)
     - **Maps, Particle Globes & Architectural Schematics** (vector city-block/river maps that redraw boundaries & drop alert pins, rotating 3D dot-matrix globes lighting up countries, interactive room/bathroom/car cross-sections with animated airflow ribbons, opening doors/windows, and sunlight rays)
     - **Tactile Paper, OS & Messaging Artifacts** (interactive iPhone lock screens, macOS browsers/code-trees/antivirus scanners, WhatsApp-style `FAMILY GROUP` forward cards, tan Manila `CASE FILE` folders, paper trails stamped sequentially by an animated 3D rubber stamp, horizontal sliding scenario carousels)
     - **Persistent Multi-Step Timeline Engine & Dual-Tone Running Market Chart:**
       - For chronological macro/market stories: anchor scenes on a **continuous sliding horizontal hairline track** (`1px–2px` glowing cyan/gold rail) with **glowing circular timestamp nodes** (`SEPT`, `OCT`, `NOV`, `12:30 AM`, `1:00 AM`, `2:45 AM`, `9:00 AM`). Vertical luminous stems rise straight up from each active node to reveal press documents (`URGENT` stamp), radial orbital spoke diagrams, circular portrait quote cards, or shock stats—while earlier nodes physically camera-pan left and dim (`scale ~ 0.65`, `opacity ~ 0.45`) instead of cutting like static PowerPoint slides.
       - When tracking price/market journeys across time, reserve a dedicated **Running Price Timeline Graph Zone (`y ~ 2020–2710px`, strictly above Instagram's bottom 28% UI crop)** rendered with `@remotion/paths` (`evolvePath`, `getPointAtLength`): emerald green strokes on rallies/support, electric crimson strokes on sell-offs/crashes, dashed horizontal baseline, crisp milestone ticks, live pulsing white-core tip halo, and large right-aligned `tabular-nums` price readout.
   - Avoid nested boxes ("boxes inside boxes"). Give every beat **ONE dominant focal hero** with clean breathing room.

2. **Scroll-Stopping Scene 1 Hook, Bumper & Finale Callback:**
   - Never start with a small plain box floating in empty darkness.
   - Fill the hero stage dynamically from Frame 0 using dramatic photorealistic 3D objects, architectural wide-to-macro camera dives, rolling counters, caution-tape glass overlays, or whip-pan transitions.
   - Optionally separate the Cold Open Hook from the deep dive with a crisp **1.0s–1.3s branded channel bumper** (`samjho.exe` / `CONCEPT DETECTED` / loading bar), and close Scene Finale with a **visual callback** to Frame 0 (e.g., zooming back to the same 3D amphitheater seat, untouched padlock beside a job offer, or a darkened deadly room transforming into a sunlit open window).

3. **Scene-Relevant Lighting, AI Imagery & Macro Focus (Zero Blank Screens):**
   - **Never leave blank, sparse, or empty dark screens for even 1 second.** Every scene and sub-beat (including financial charts, node flows, checklists, and end screens) must actively fill both the upper-middle and lower-middle visual stages with large (`>= 1000px`) 3D props, rich multi-element diagrams, and layered backdrops.
   - **Pair EVERY scene—including data, network, and bank scenes—with strongly related AI/documentary backdrops at 32%–50% opacity** and directional obsidian vignettes keeping only the upper caption zone deep black.
   - **NO decorative top-corner HUD pills / fake `.EXE` status tags** (such as `PRICING.EXE`, `AVIATION.EXE`, `REALITY CHECK`, `SMART FLYER`) floating above subtitles—they add clutter and look cheap. Keep the upper frame pure and let captions + hero visuals own the viewer's focus.
   - **Zero plain system emojis (`✈️`, `🏦`, `✂️`, `🍽️`) in hero diagrams or charts.** Always use bespoke photorealistic Three.js 3D models or custom vector illustrations with crisp metallic/glass shading.
   - For dramatic crime, raid, or scam news beats: replace plain text news cards with moody documentary recreations, red/blue police rim light, hazard caution tape, Manila case files, or bold kinetic stamps (`BUSTED`, `CLOSED`, `BILL GIR GAYA`).

4. **Mobile-First Readability, Instant Entrance & Real News Clippings:**
   - Scale EVERY mobile text element & container generously—ZERO small timeline ribbons or cramped `28px–36px` inside-box labels:
     - Hero stats: `160px–300px` bold (`tabular-nums`)
     - Box headlines & primary statements: **`74px–110px` bold**
     - Badges, pill tags, timeline dates, comparison labels & secondary titles: **`42px–64px` minimum** (timeline docks `>= 200px` tall with bold prominent date/status labels, never thin small strips)
     - News Clippings (`ArticleScreenshot` with `focusMode`): **`~92px–108px` Serif headlines** paired with crisp **`48px`** snippets—integrate verified news clippings across financial/regulatory beats for editorial credibility.
   - **Instant Entrance (`<= 10–12 frames`):** Elements must enter cleanly right at beat start without sluggish crossfades or overlapping ghosts; keep every second dense and alive.
   - Turn dense multi-fact segments into dedicated **2.5–3s center-screen micro-beats** instead of burying stats in cramped footers.
   - Audit every chart unit for 100% consistency (never mix `₹40K` under a `LAKH CRORE` header—write `₹0.40L Cr` or label each pillar explicitly with full units).
   - High-contrast icon grids: bright glowing active units (`Cyan`/`Gold`) vs. `~15%` opacity muted inactive icons, plus compact subtle source/date tags (`RBI 2026`, `AAI / DGCA`).

---

## 7. 3D Assets, Animated Metaphors & Character Rules

1. **Photorealistic AI Studio 3D Renders Over Toy/Cartoon Geometry:**
   - **NEVER use low-poly / toy-like procedural Three.js shapes** (cartoon coins, blocky airplanes, plastic cylinders) as centerpiece heroes. Generate **ultra-photorealistic dark-studio AI 3D hero images** via `image-generator` (macro brushed metallic coins, obsidian credit cards, luxury bank vaults, sleek jetliners, glowing bills) or high-craft metallic Three.js PBR cards with rich lighting.
   - Pair AI studio visuals with crisp **custom vector UI, animated maps (`d3-geo`), live candlesticks, physical scales, and `ArticleScreenshot` news clippings** layered seamlessly across the center stage.
   - Keep corporate/private brands masked with clean stylized illustrative proxies (`EXAMPLE` badges) unless citing verified public institutions/figures.

2. **Interactive Channel Companion (Faceless Identity) & Tone Discipline:**
   - Maintain a consistent faceless character/companion language across episodes for instant channel recognition.
   - Scale the companion cleanly to physically interact with UI elements (flipping switches, dodging/reacting to falling bills, squinting with a magnifying glass)—never leave it parked passively.
   - **TONE RULE:** Remove cartoony characters completely during serious crime, physical assault, or tragedy segments.

---

## 8. Camera Choreography & Motion Timing

1. **Continuous Camera Life, Dense Staging & Active Scanners:**
   - Apply continuous subtle micro-zooms (`1.00x -> 1.05x`), horizontal drift, or parallax depth in every scene, plus macro camera dives straight into a highlighted focal target (e.g., diving into one glowing seat, zooming tight onto glowing coals or a macro cell).
   - Add quick camera punch-ins (`1.0x -> 1.12x`) on shocking reveals and chart peaks, and overlay rotating circular **target/radar scan reticles** or sweeping red laser beams when exposing invisible threats.
   - Transition between parallel scenarios via horizontal side-scrolling carousels or sleek split comparisons—avoid floating tiny disconnected tags or empty canvas space.
   - Use 3D perspective transitions, whip-pans, and elevator wipes between scenes/beats, and trigger **4–6 frame screen shakes + crimson edge vignette flashes** when a trap snaps shut.

2. **Syllable-Accurate Motion Physics:**
   - Drive all motion strictly via `useCurrentFrame()`, `spring()`, and `interpolate()` (never CSS transitions/keyframes).
   - Reveal numbers, kinetic stamps (`SCAM`, `TRAPPED`, `8X`), marker highlights, and alerts strictly on the exact spoken syllable—and escalate long 12s+ scenes visually (`1 alert -> 50 alerts -> 300+ missed calls`).

---

## 9. Audio Architecture, Hinglish Captions & Storytelling Playbook

1. **Layered Cinema Soundscape:**
   - Mix a mood-matched dark BGM bed (`-18dB` to `-24dB`, matched to episode genre: thriller tension for scams, synth pulse for markets, heist bass for cybercrimes) underneath the voiceover, dropping or shifting intensity cleanly before the climax.
   - Layer frame-accurate SFX (`-15dB` to `-20dB`): approval chimes on bait hooks, sub-bass booms/stamp slams on twists, mechanical counter ticks on rolling numbers, ascending pitch hits on growth bars, phone vibration buzzes/notification cascades, electric zaps on toggle kills, marker swipes on news highlights, and mouse-click + chime on the `FOLLOW` epilogue.

2. **Hinglish Captions & TTS Script Prep:**
   - **Signature Upper-Left Bare Typography (`Video-40191` Style):** Position upper-left stacked bold sans-serif captions (`fontSize: 112px–124px`, tight `lineHeight: 1.06`, `top: 540px`, `left: 140px`, `right: 160px`) **directly on the clean visual/atmospheric sky WITHOUT an opaque box wrapper or left border bar**. Give normal words crisp drop shadows (`0 8px 28px rgba(0,0,0,0.92)`), and highlight ONLY shocking/key trigger words inside tight crisp rectangular crimson (`#DC1424`, or `#09090D` on crimson stages) inline highlight pills.
   - Keep synced caption chunks punchy (**3–5 words**, fast 1–2 line swaps) aligned to exact spoken spelling.
   - When preparing scripts for TTS/Sarvam AI upfront: tighten runtime toward **1:15–1:45** (snappy pace, zero dead silence gaps) and write acronyms phonetically in Devanagari (`एच डी एफ सी`, `आर बी आई`) so TTS never misreads them.

3. **High-Retention Storytelling Structure (Samjho.exe Playbook):**
   - Focus razor-deep on **1 core hidden mechanism** per Reel and tag numbered series (`EP 07` / `Part 1`) to encourage binge-watching.
   - Open with a relatable paradox question (`"Minimum due bhara, phir bhi bill badha?"`).
   - Anchor abstract math to a relatable fictional protagonist (`Rohit`, `Abhishek`) using a sticky 1-line desi metaphor (`"App bas dukaan ka shutter hai"`).
   - Include a practical **1-Step Defense / How to Protect Yourself** beat (e.g., `1930` cyber helpline, RBI/SEBI rule, safer habit) to boost Saves.
   - Close with a quotable 1-line takeaway aphorism + targeted Save/Share CTAs (`"Save karke rakho"`, `"Family group mein bhejo"`) leading into the pure-black Epilogue (`DATA-BACKED FINANCE UPDATES` / `Don't Miss the Next One` + `FOLLOW` -> `FOLLOWING ✓` click).
   - Pair delivered scripts/videos with a scannable 4–5 bullet emoji summary caption for Instagram posting.

---

## 10. Revision & Feedback Log

- **2026-12-03:** Unified CLI workflow and full 4K dark-mode production playbook inside `WORKFLOW.md`, incorporating all Video 1–6 upgrades (`>=150px` Instagram horizontal safe margins, 0.5s explosive Scene 1 3D hooks, full-height Zone 3 usage, large mobile `focusMode` news clippings, fewer nested boxes, bright 30–45% backdrops, and the 46-point Samjho.exe visual/storytelling checklist). Removed superseded light-theme Video 1 defaults.
- **2026-12-03 (Video 7 Feedback Update):** Added strict anti-emptiness & polish rules in Sections 6 & 8: banned distracting decorative top `.EXE` / corner HUD pills above subtitles, banned empty dark gaps ("no blank screen even for 1 second"), mandated atmospheric 32%–50% AI backdrops across financial/diagram scenes as well as documentary scenes, replaced flat system emojis with custom Three.js 3D models/bespoke vector art, and enforced dense upper+lower focal filling.
- **2026-12-04 (Center-Zone & Anti-Toy Refinement):** Raised horizontal margins to `>=220px` and anchored ALL primary graphics/prices/maps/buttons/clippings strictly inside the Instagram **Center Zone (`y = 980px–2740px`, `paddingBottom >= 1060px`)** so Reels UI/captions never obscure interactive content; enforced `48px+` minimum label sizing; mandated `<=10–12f` instant entrances with zero overlapping crossfades; replaced toy-like procedural 3D primitives with photorealistic AI studio 3D renders & large `focusMode` `ArticleScreenshot` news clippings; and boosted cinematic BGM presence.
- **2026-12-10 (Timeline Documentary & Running Price Graph Upgrade):** Installed free community creator skills (`bang-motion`, `video-shotcraft`, `anything2explainer`, `remotion-cinematic-skill`, `hyperframes`) into `.agents/skills/` plus `@remotion/paths`, `@remotion/shapes`, and `@remotion/motion-blur`; codified the sliding horizontal glowing-node timeline engine (camera-panning past milestones left rather than static crossfades), dedicated dual-color green/red **Running Price Timeline Graph Dock (`y: 2020–2710px`)** with `@remotion/paths` live laser tip & dashed baseline below the Main Stage, moody piano + sub-drone BGM bed, and riser-impact-shimmer SFX grammar.
- **2026-12-10 (Video 9 Crimson-Noir Geopolitics & Safe-Zone Subtitle Calibration):** Positioned top captions strictly inside both 9:16 Reels and 4:5 Instagram feed crop safe bounds (`top: 600px`, `left/right: 140px`, `102px` bold with `gap: 16px 34px` and zero pre-speech `scale > 1.0` horizontal overlap); replaced static opening frames with immediate frame-0 rotating `geoOrthographic` 3D crimson-obsidian globe + geodesic flight arcs (`TacticalGlobe3D`), `2.5D` tilted radar war maps, tactile interactive toggle cards, 40-unit evacuation grids, Congressional semicircle vote seat diagrams, and full custom AI photography blended cleanly with `remocn` optical transitions (`zoomBlur`, `whipPan`, `filmBurn`, `crosswarp`).
- **2026-12-10 (Video 10 Australia AI Cyberwave & Persistent Timeline Dock):** Upsized editorial top captions cleanly to `112px` at `top: 590px` inside Instagram safe margins; added directional per-city label offset anchoring on regional `2.5D` vector maps (`AustraliaTacticalMap`) to eliminate label collisions around dense clusters (Sydney/Canberra/Melbourne/Adelaide); added a persistent progressive timeline dock (`AttackTimelineRibbon` at `bottom: 810px`) across multi-date story chapters alongside crimson-graded CC0 data-center, skyline, and Canberra backdrops paired with `video10-cyber-siege-bgm.wav`.
- **2026-12-10 (Video 10 Post-Render Visual Layout & Box Sizing Feedback):** Locked into Sections 4 & 6.4 for Video 11+: (1) **Never leave the Center Zone (`y = 1020px–2280px`) empty**—never anchor primary scene cards at `bottom: 920px` leaving empty photo above; ALWAYS fill the Center Zone first and only spill extra cards/docks into the Third Zone below center when the Center Zone already holds an active visual hero; (2) **Enlarge timeline bars, boxes, and in-box text** substantially (timeline labels/pill tags `>= 42px–64px`, box headlines `>= 74px–110px`, taller prominent containers instead of skinny bottom timeline boxes).
- **2026-12-13 (Video 13 Pacing, Artifacts & Fast 4K Render Rules):** Capped scenes at **4–5 seconds max** for continuous kinetic pacing; mandated inspecting and integrating ALL artifacts in `videos/video-X/artifacts/` strictly in matching contextual scenes alongside public event footage/portraits and bespoke AI visuals; optimized 4K render speed using `--image-format=jpeg --jpeg-quality=92 --x264-preset=veryfast --concurrency=3` and avoiding heavy CSS `drop-shadow` / blur filters on 4K animated layers.
- **2026-12-14 (Reference Map Style, Box Proportions, Highlighting & Clean Audio Rules):** (1) **Full-Screen Satellite Maps (`Archive.zip` / `mapmangeo` benchmark):** Render real Web-Mercator satellite terrain (`Esri World Imagery` stitched & scale-matched pixel-for-pixel to `d3.geoMercator`) beneath vibrant translucent country fills + white outer-glow borders + glowing vector arcs + large bold floating country names (`use map scenes only 1–2 times per video`, NO tiny mini-map insets); (2) **Boxes & Typography:** Max `2–3` large, solid, well-proportioned square/4:3/vertical cards per scene with tight spacing and huge typography—ZERO skinny elongated horizontal boxes, ZERO wide vertical voids, ZERO repetitive overuse of news clippings (`max 2` tall editorial clippings per video, using genuine full-line-height yellow marker sweep highlights rather than bottom underlines); (3) **Non-Looping Video Playback:** Never truncate/restart video clips mid-scene with `<Loop>` (`playbackRate` stretch cleanly when needed); (4) **Audio Purity:** Never inject high-pitched synthetic tones/pings or excessive SFX—use pure clean voiceover unless crisp non-irritating underscore is verified clean.
- **2026-12-14 (Unobstructed Map & Full-Video Rule + Dynamic 3D Flyover Arrows):** (1) **Zero Boxes on Full-Screen Maps:** When showing a full-screen satellite map (`mapmangeo`/`stalemate_stateyt` style), NEVER place overlay boxes, cards, or broadcast insets on top of the map—let the map fill 100% cleanly behind captions; (2) **Upgrade Map Motion & Arrows:** Replace plain curved lines with animated glowing vector trails + real custom triangular/jet arrowheads tracking `getPointAtLength()` cleanly along the curve, paired with dynamic 3D perspective camera tilt (`rotateX` + smooth flight pan/zoom across focus countries) and clean border-fill sweep reveals; (3) **Zero Empty Interior Card Voids:** Fill tall split cards evenly from top to bottom rather than pinning text at top/bottom with blank solid space in the middle.
- **2026-12-15 (Video 16 Center-Zone, Solid Studio-Grid & Zero Elongated Bottom-Bar Rule):** (1) **Ban Elongated Horizontal Bottom Bars Completely:** NEVER place thin wide horizontal callout bars at the bottom of full-bleed clips leaving the center empty; (2) **Prioritize Center-Zone Framed Media & Square/Near-Square Cards:** Display video/photo beats either as bold centered framed `4:3`/`1:1` viewports on studio grids (paired with compact chunky badges/quotes directly beneath, benchmarked on `Video-28479`, `Video-83283`, and the Iran tankers reference reel) OR as pure full-bleed footage with compact floating kinetic type/stamps (zero full-width dark bars); (3) **Solid Studio-Grid Rotation (3–5 Beats per Reel):** Alternate boldly between **Solid Cream-White Paper Grid (`#F6F2E8`)**, **Solid Crimson Red Grid (`#DC1424`)**, and **Solid Obsidian Black Grid (`#070709`)** center-zone poster/data/quote scenes—these deliver the cleanest mobile readability and visual rhythm; (4) **Square Center-Zone News Clippings:** Size ALL editorial news clippings as balanced `~1:1` square magazine cards positioned dead-center (`y = 1120–2680px`), enriched with thumbnail photo strips, big bold serif/sans headlines, and full-line-height yellow marker sweep highlights.
