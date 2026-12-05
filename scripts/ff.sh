#!/usr/bin/env bash
# Cinema FFmpeg Finishing & Post-Processing Wrapper
# Uses local static GPL FFmpeg in /workspaces/work/.tools/bin/
set -euo pipefail

FFMPEG="/workspaces/work/.tools/bin/ffmpeg"
FFPROBE="/workspaces/work/.tools/bin/ffprobe"

cmd="${1:-help}"
shift || true

case "$cmd" in
  film-finish)
    # Adds subtle organic 35mm grain + gentle cinema contrast + loudness norm (-14 LUFS)
    # Usage: ff.sh film-finish input.mp4 output.mp4
    in="$1"; out="$2"
    "$FFMPEG" -y -i "$in" \
      -vf "noise=alls=4:allf=t+u,eq=contrast=1.04:saturation=1.05:gamma=0.98,vignette=PI/6" \
      -af "loudnorm=I=-14:TP=-1.5:LRA=11" \
      -c:v libx264 -preset slow -crf 17 -pix_fmt yuv420p -movflags +faststart \
      -c:a aac -b:a 256k "$out"
    ;;
  mix-audio)
    # Mix video + voiceover + optional music bed (ducked -18dB)
    # Usage: ff.sh mix-audio video.mp4 voice.mp3 output.mp4 [music.mp3]
    vid="$1"; vo="$2"; out="$3"; bg="${4:-}"
    if [[ -n "$bg" ]]; then
      "$FFMPEG" -y -i "$vid" -i "$vo" -i "$bg" \
        -filter_complex "[1:a]volume=1.0[v];[2:a]volume=0.14[b];[v][b]amix=inputs=2:duration=first:dropout_transition=2,loudnorm=I=-14:TP=-1.5[a]" \
        -map 0:v:0 -map "[a]" -c:v copy -c:a aac -b:a 256k -shortest -movflags +faststart "$out"
    else
      "$FFMPEG" -y -i "$vid" -i "$vo" \
        -filter_complex "[1:a]loudnorm=I=-14:TP=-1.5[a]" \
        -map 0:v:0 -map "[a]" -c:v copy -c:a aac -b:a 256k -shortest -movflags +faststart "$out"
    fi
    ;;
  prores-alpha)
    # Transparent ProRes 4444 overlay export from PNG sequence
    # Usage: ff.sh prores-alpha frames/frame_%04d.png 60 output.mov
    pattern="$1"; fps="$2"; out="$3"
    "$FFMPEG" -y -framerate "$fps" -i "$pattern" \
      -c:v prores_ks -profile:v 4444 -pix_fmt yuva444p10le "$out"
    ;;
  gif)
    # Palette-optimized crisp motion GIF
    # Usage: ff.sh gif input.mp4 output.gif [width=960] [fps=24]
    in="$1"; out="$2"; w="${3:-960}"; fps="${4:-24}"
    "$FFMPEG" -y -i "$in" \
      -vf "fps=${fps},scale=${w}:-1:flags=lanczos,split[s0][s1];[s0]palettegen=stats_mode=diff[p];[s1][p]paletteuse=dither=bayer:bayer_scale=3" \
      "$out"
    ;;
  raw)
    exec "$FFMPEG" "$@"
    ;;
  probe)
    exec "$FFPROBE" "$@"
    ;;
  *)
    echo "Usage: scripts/ff.sh {film-finish|mix-audio|prores-alpha|gif|raw|probe} [args...]"
    ;;
esac
