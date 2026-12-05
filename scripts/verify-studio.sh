#!/usr/bin/env bash
# End-to-end health check for Antigravity Cinema Motion & 3D Studio
set -euo pipefail

echo "=== 1. Antigravity Skills Check ==="
SKILL_COUNT=$(find /workspaces/work/.agents/skills -maxdepth 2 -name "SKILL.md" | wc -l)
echo "Installed Antigravity Skills: ${SKILL_COUNT}"

echo ""
echo "=== 2. Local FFmpeg & FFprobe ==="
/workspaces/work/.tools/bin/ffmpeg -version | head -n 1
/workspaces/work/.tools/bin/ffprobe -version | head -n 1

echo ""
echo "=== 3. Python Media Stack (Edge-TTS, NumPy, SciPy, Pillow, Requests) ==="
/workspaces/work/.venv/bin/python -c "import edge_tts, numpy, scipy, PIL, requests; print('Python Media Stack OK (edge-tts ' + edge_tts.__version__ + ')')"

echo ""
echo "=== 4. Pre-loaded Assets & SFX ==="
ls -1 /workspaces/work/studio/public/sfx | wc -l | xargs -I{} echo "Cinema SFX WAVs: {}"
ls -1 /workspaces/work/studio/public/assets/hdri | wc -l | xargs -I{} echo "CC0 Studio HDRIs: {}"

echo ""
echo "=== 5. Remotion + Three.js TypeScript Check ==="
cd /workspaces/work/studio && npm run typecheck && echo "TypeScript Check OK"

echo ""
echo "=== STUDIO READY ==="
