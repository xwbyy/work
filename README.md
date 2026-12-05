# Antigravity Cinema Motion, 3D & Design Studio (Gemini 4 Neon)

Setup lengkap kebutuhan **Video Motion, 3D WebGL/R3F/Blender, Desain Anti-AI-Slop, Aset CC0, Voiceover Neural, Procedural Foley SFX, dan Visual QA** khusus untuk **Antigravity CLI (Gemini 4 Neon)**.

---

## Struktur Workspace

```text
/workspaces/work/
├── GEMINI.md                     # Konstitusi Anti-AI-Slop, Anti-Kaku & Skill Router untuk Neon
├── .agents/skills/               # 39 Skill Kurasi (Video, Motion, 3D, Design, Anti-Slop, Assets)
├── studio/                       # Remotion 4 + Three.js + React Three Fiber + Drei + GSAP Studio
│   ├── src/
│   │   ├── lib/motion.ts         # Physics springs, Apple/Emil curves, cameraBreath(), rhythmicStagger()
│   │   ├── components/
│   │   │   ├── FilmOverlay.tsx   # 35mm organic grain + lens vignette + warm halation
│   │   │   └── Scene3DStage.tsx  # Three.js ACESFilmic 3-point physical lighting 3D stage
│   │   └── compositions/
│   │       └── StudioShowcase.tsx # Contoh komposisi 3D + Editorial Motion + Synced SFX
│   └── public/
│       ├── fonts/                # Offline editorial fonts (Instrument Serif, Syne, Plus Jakarta Sans, JetBrains Mono)
│       ├── sfx/                  # 8 Cinema Foley/SFX 48kHz stereo WAV siap pakai
│       └── assets/hdri/          # CC0 Poly Haven Studio HDRI lighting map
├── scripts/
│   ├── fetch-polyhaven.py        # Cari & download model 3D GLTF, HDRI, PBR texture CC0 gratis
│   ├── gen-voiceover.py          # Generate voiceover neural (ID & EN) + .srt + .words.json gratis
│   ├── gen-sfx.py                # Synthesizer Foley & SFX sinematik (whoosh, riser, impact, dll.)
│   ├── qa-frames.py              # Extract contact sheet PNG untuk Visual QA oleh Antigravity
│   ├── ff.sh                     # FFmpeg presets (35mm film-finish, audio mix, ProRes alpha, GIF)
│   └── verify-studio.sh          # Health check seluruh pipeline studio
├── .tools/bin/                   # Static GPL FFmpeg & FFprobe
├── .venv/                        # Python media stack (edge-tts, numpy, scipy, pillow, requests)
└── out/                          # Hasil render MP4, PNG, dan Visual QA contact sheet
```

---

## Daftar 39 Skill Terpasang (`.agents/skills/`)

### 1. Video & Programmatic Motion Engines (14 Skills)
- `remotion-best-practices`, `remotion-create`, `remotion-markup`, `remotion-multimedia`, `remotion-captions`, `remotion-render`, `remotion-studio` *(Official Remotion)*
- `video-shotcraft` *(124+ shot recipe cards / 150 motion shots promo Remotion)*
- `hyperframes`, `motion-doctrine`, `cut-the-curve`, `seam-craft` *(HeyGen HyperFrames HTML/GSAP/Canvas frame-accurate engine + anti-slop motion craft)*
- `brag` *(Latent Spaces launch video director)*
- `lemo-opuscar` *(Code Film — 99 gaya film artistik berbasis kode)*
- `faceless-shorts`, `vox-explainer`, `suggest-sfx` *(Vertical Shorts, Vox editorial explainer, & SFX cueing)*

### 2. Anti-Kaku Motion Craft & Micro-Interactions (7 Skills)
- `motion-design` *(LottieFiles — 12 prinsip Disney, timing, easing, choreography)*
- `emil-design-eng`, `apple-design`, `choreograph`, `improve-animations`, `animation-vocabulary`, `gestures` *(Emil Kowalski)*

### 3. 3D Design, WebGL, Shaders, GSAP & Blender (12 Skills)
- `3d-web-experience` *(Three.js, R3F, Spline, WebGL)*
- `threejs-scene`, `scroll-film`, `render-reel`, `exploded-view`, `motion-assets` *(Open 3D Skills)*
- `react-three-fiber`, `gsap-scrolltrigger`, `spline-interactive`
- `blender-director`, `camera-cinematography`, `blender-animation`

### 4. Anti-AI-Slop Art Direction & Visual Taste (2 Skills)
- `taste-skill` *(Leon Lin — Design Variance, Motion Intensity, Visual Density)*
- `impeccable` *(Paul Bakaus — Design Vocabulary & Craft Steering)*

### 5. Assets, Audio, Voiceover, SFX & Visual QA (1 Skill)
- `motion-assets-audio-qa` *(Poly Haven CC0 + Edge-TTS + Procedural SFX + FFmpeg + Visual QA)*

---

## Perintah Cepat

```bash
# Cek kesehatan seluruh studio
bash /workspaces/work/scripts/verify-studio.sh

# Render komposisi Remotion 3D + 2D
cd /workspaces/work/studio && npm run render:showcase

# Visual QA contact sheet (9 frame grid)
/workspaces/work/.venv/bin/python /workspaces/work/scripts/qa-frames.py /workspaces/work/out/showcase.mp4

# Cinema 35mm finishing + -14 LUFS loudness normalization
/workspaces/work/scripts/ff.sh film-finish /workspaces/work/out/showcase.mp4 /workspaces/work/out/showcase_master.mp4

# Cari & download aset 3D / HDRI / PBR CC0 dari Poly Haven
/workspaces/work/.venv/bin/python /workspaces/work/scripts/fetch-polyhaven.py search models "headphones"
/workspaces/work/.venv/bin/python /workspaces/work/scripts/fetch-polyhaven.py download <asset_id> --res 2k

# Generate voiceover Bahasa Indonesia + word-level captions gratis
/workspaces/work/.venv/bin/python /workspaces/work/scripts/gen-voiceover.py \
  --text "Gerakan sinematik kelas studio, tanpa kesan kaku." \
  --voice id-male --out /workspaces/work/studio/public/audio/vo
```
