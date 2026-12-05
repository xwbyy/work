#!/usr/bin/env python3
"""
Visual QA Contact Sheet Generator for Antigravity Multimodal Inspection
Extracts evenly-spaced frames (or specific timestamps) from an MP4/WebM,
stamps frame index & timecode, and writes a crisp contact sheet PNG so
Gemini 4 Neon can visually inspect pacing, framing, typography, and polish.
"""
import argparse
import json
import math
import os
import subprocess
import tempfile
from PIL import Image, ImageDraw, ImageFont

FFMPEG = "/workspaces/work/.tools/bin/ffmpeg"
FFPROBE = "/workspaces/work/.tools/bin/ffprobe"


def probe(video_path: str) -> dict:
    cmd = [
        FFPROBE, "-v", "error", "-print_format", "json",
        "-show_format", "-show_streams", video_path,
    ]
    out = subprocess.check_output(cmd, text=True)
    return json.loads(out)


def main():
    p = argparse.ArgumentParser(description="Build a visual QA contact sheet from a rendered video")
    p.add_argument("video", help="Path to MP4/WebM/MOV video")
    p.add_argument("--out", default=None, help="Output PNG path (default: <video>_qa.png)")
    p.add_argument("--frames", type=int, default=9, help="Number of frames to sample (default: 9)")
    p.add_argument("--cols", type=int, default=3, help="Columns in grid (default: 3)")
    p.add_argument("--tile-width", type=int, default=640, help="Tile width in pixels")
    p.add_argument("--times", default=None, help="Comma-separated timestamps in seconds (overrides --frames)")
    args = p.parse_args()

    meta = probe(args.video)
    fmt = meta.get("format", {})
    vstream = next((s for s in meta.get("streams", []) if s.get("codec_type") == "video"), None)
    astream = next((s for s in meta.get("streams", []) if s.get("codec_type") == "audio"), None)
    if not vstream:
        raise SystemExit("No video stream found.")

    # Prefer video stream duration over container duration (AAC priming can make format duration longer than video)
    duration = float(vstream.get("duration") or fmt.get("duration") or 1.0)
    w = int(vstream.get("width", 1920))
    h = int(vstream.get("height", 1080))
    fps_str = vstream.get("r_frame_rate", "30/1")
    num, den = (int(x) for x in fps_str.split("/")) if "/" in fps_str else (int(fps_str), 1)
    fps = num / max(den, 1)

    if args.times:
        times = [max(0.0, min(duration - (1.5 / max(fps, 1.0)), float(x.strip()))) for x in args.times.split(",") if x.strip()]
    else:
        n = max(1, args.frames)
        # Keep well inside the last valid video frame
        end_t = max(0.05, duration - (2.0 / max(fps, 1.0)))
        times = [0.05 if n == 1 else (0.05 + i * (end_t - 0.05) / (n - 1)) for i in range(n)]

    out_png = args.out or f"{os.path.splitext(args.video)[0]}_qa.png"
    tile_w = args.tile_width
    tile_h = int(round(tile_w * h / w))
    cols = args.cols
    rows = math.ceil(len(times) / cols)
    pad = 12
    header_h = 54

    sheet = Image.new("RGB", (cols * tile_w + (cols + 1) * pad, header_h + rows * tile_h + (rows + 1) * pad), (14, 15, 19))
    draw = ImageDraw.Draw(sheet)
    font = ImageFont.load_default()

    audio_info = f"{astream.get('codec_name')} {astream.get('sample_rate')}Hz" if astream else "NO AUDIO"
    header = (
        f"QA SHEET: {os.path.basename(args.video)}  |  {w}x{h} @ {fps:.2f}fps  |  "
        f"{duration:.2f}s  |  {int(fmt.get('size', 0))/1e6:.2f}MB  |  Audio: {audio_info}"
    )
    draw.text((pad, 18), header, fill=(235, 238, 245), font=font)

    with tempfile.TemporaryDirectory() as tmp:
        for i, ts in enumerate(times):
            frame_path = os.path.join(tmp, f"f_{i:02d}.png")
            subprocess.run(
                [FFMPEG, "-y", "-ss", f"{ts:.3f}", "-i", args.video, "-frames:v", "1", "-q:v", "2", frame_path],
                stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=False,
            )
            r, c = divmod(i, cols)
            x = pad + c * (tile_w + pad)
            y = header_h + pad + r * (tile_h + pad)
            if os.path.exists(frame_path):
                img = Image.open(frame_path).convert("RGB").resize((tile_w, tile_h), Image.Resampling.LANCZOS)
                sheet.paste(img, (x, y))
            else:
                draw.rectangle([x, y, x + tile_w, y + tile_h], fill=(50, 20, 20))
            frame_num = int(round(ts * fps))
            badge = f" #{i+1:02d}  t={ts:.2f}s  (f={frame_num}) "
            draw.rectangle([x + 6, y + 6, x + 210, y + 26], fill=(0, 0, 0))
            draw.text((x + 10, y + 10), badge, fill=(255, 224, 102), font=font)

    os.makedirs(os.path.dirname(os.path.abspath(out_png)), exist_ok=True)
    sheet.save(out_png)
    print(header)
    print(f"Saved Visual QA contact sheet -> {out_png}")


if __name__ == "__main__":
    main()
