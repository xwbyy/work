---
name: motion-assets-audio-qa
description: >-
  Studio toolkit for fetching free CC0 3D models, HDRI studio lighting, and PBR textures
  from Poly Haven; generating Indonesian/English neural voiceovers with word-level synced
  captions via Edge-TTS; synthesizing bespoke procedural cinema SFX/Foley; applying FFmpeg
  35mm film grain/color/loudness finishing; and rendering Visual QA contact sheets for
  multimodal inspection. Use whenever a video, 3D scene, or motion project needs real assets,
  voiceover, sound design, post-processing, or visual verification.
---

# Motion Studio Assets, Audio, SFX & Visual QA Toolkit

Never ship silent videos, flat untextured 3D scenes, placeholder stock audio, or visually unverified renders. Use the pre-installed workspace scripts below.

## 0. Bundled Offline Editorial Fonts (Zero Network Required)

`studio/public/fonts/studio-fonts.css` bundles `.woff2` files for `Instrument Serif` (regular + italic), `Syne`, `Plus Jakarta Sans`, and `JetBrains Mono`. Load them in Remotion via:

```ts
import { ensureStudioFonts, STUDIO_FONTS } from '../lib/fonts';
ensureStudioFonts();
```

This guarantees bespoke cinema typography even in 100% offline sandboxed renders.

## 1. Free CC0 3D Models, HDRIs & PBR Textures (Poly Haven)

All assets are CC0 (zero attribution/API keys required) and download directly into `studio/public/assets/` so Remotion/Three.js can load them via `staticFile("assets/...")`.

```bash
# Search CC0 studio HDRIs, 3D GLTF models, or PBR material textures
/workspaces/work/.venv/bin/python /workspaces/work/scripts/fetch-polyhaven.py search hdris "studio"
/workspaces/work/.venv/bin/python /workspaces/work/scripts/fetch-polyhaven.py search models "camera"
/workspaces/work/.venv/bin/python /workspaces/work/scripts/fetch-polyhaven.py search textures "metal"

# Download at 1k, 2k, or 4k directly into studio/public/assets/
/workspaces/work/.venv/bin/python /workspaces/work/scripts/fetch-polyhaven.py download studio_small_09 --res 2k
```

## 2. Procedural Cinema Sound Design & Foley Synthesizer

Starter 48kHz stereo WAV cues are already pre-generated in `studio/public/sfx/`:
- `whoosh.wav` / `whoosh_rev.wav` — stereo-panned transition/camera sweeps
- `sub_drop.wav` — deep 92Hz→31Hz hero reveal sub bass
- `impact.wav` — punchy beat hit + cinematic tail
- `riser.wav` — tension swell with clean pre-drop silence cut
- `ui_tick.wav` / `ui_confirm.wav` — crisp tactile micro-interaction clicks
- `shimmer.wav` — warm stereo ambient reveal pad

Generate custom durations anytime:
```bash
/workspaces/work/.venv/bin/python /workspaces/work/scripts/gen-sfx.py riser --duration 2.4 --out /workspaces/work/studio/public/sfx/riser_long.wav
/workspaces/work/.venv/bin/python /workspaces/work/scripts/gen-sfx.py whoosh --duration 0.45 --out /workspaces/work/studio/public/sfx/whoosh_fast.wav
```

## 3. Free Neural Voiceover + Word-Synced Captions (Edge-TTS)

Outputs `.mp3` + `.srt` + `.words.json` (ready for Remotion `@remotion/captions` kinetic subtitles).

Voice presets: `id-male` (`id-ID-ArdiNeural`), `id-female` (`id-ID-GadisNeural`), `en-male` (`en-US-AndrewMultilingualNeural`), `en-female` (`en-US-AvaMultilingualNeural`), `en-cinematic` (`en-US-BrianMultilingualNeural`), `en-uk` (`en-GB-RyanNeural`).

```bash
/workspaces/work/.venv/bin/python /workspaces/work/scripts/gen-voiceover.py \
  --text "Desain gerak kelas studio, tanpa efek kaku." \
  --voice id-male --rate "+4%" \
  --out /workspaces/work/studio/public/audio/narration
```

## 4. Cinema Finishing & Post-Processing (Local GPL FFmpeg)

Local static FFmpeg lives at `/workspaces/work/.tools/bin/ffmpeg` and is wrapped in `/workspaces/work/scripts/ff.sh`:

```bash
# Subtle 35mm organic grain + gentle cinema contrast/vignette + -14 LUFS loudness normalization
/workspaces/work/scripts/ff.sh film-finish out/raw.mp4 out/master.mp4

# Mix video + voiceover + ducked background bed
/workspaces/work/scripts/ff.sh mix-audio out/raw.mp4 studio/public/audio/narration.mp3 out/mixed.mp4 studio/public/sfx/shimmer.wav

# Transparent ProRes 4444 overlay from PNG sequence
/workspaces/work/scripts/ff.sh prores-alpha frames/frame_%04d.png 60 out/overlay.mov

# Palette-optimized crisp motion GIF
/workspaces/work/scripts/ff.sh gif out/master.mp4 out/preview.gif 960 24
```

## 5. Mandatory Visual QA Contact Sheet

Before declaring ANY video complete, generate a labeled contact sheet and visually inspect it with `read_file`:

```bash
/workspaces/work/.venv/bin/python /workspaces/work/scripts/qa-frames.py /workspaces/work/out/master.mp4 --frames 9 --cols 3
```

Inspect the resulting `*_qa.png` for:
1. Zero text clipping, overflow, or awkward collisions
2. Crisp hierarchy, breathing room, and intentional contrast
3. Smooth motion progression across beats (no frozen dead frames or jarring mid-transition glitches)
4. Zero "AI slop" tells (no generic neon purple/cyan gradients, no flat unlit 3D, no sterile default Inter/Arial typography)
