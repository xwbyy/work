#!/usr/bin/env python3
"""
Studio Neural Voiceover & Word-Level Caption Generator (Edge-TTS — Free, Zero API Key)
Outputs:
  - <out>.mp3        : Clean neural voiceover audio
  - <out>.srt        : Standard SRT subtitle file
  - <out>.words.json : Word-level timestamps ready for Remotion @remotion/captions
"""
import argparse
import asyncio
import json
import os
import edge_tts

PRESET_VOICES = {
    "id-male": "id-ID-ArdiNeural",
    "id-female": "id-ID-GadisNeural",
    "en-male": "en-US-AndrewMultilingualNeural",
    "en-female": "en-US-AvaMultilingualNeural",
    "en-cinematic": "en-US-BrianMultilingualNeural",
    "en-uk": "en-GB-RyanNeural",
}


def fmt_srt_time(ms: float) -> str:
    total_ms = int(round(ms))
    hrs, rem = divmod(total_ms, 3_600_000)
    mins, rem = divmod(rem, 60_000)
    secs, millis = divmod(rem, 1_000)
    return f"{hrs:02d}:{mins:02d}:{secs:02d},{millis:03d}"


async def generate(text: str, voice: str, rate: str, pitch: str, out_prefix: str):
    voice_name = PRESET_VOICES.get(voice, voice)
    os.makedirs(os.path.dirname(os.path.abspath(out_prefix)), exist_ok=True)
    mp3_path = f"{out_prefix}.mp3"
    srt_path = f"{out_prefix}.srt"
    json_path = f"{out_prefix}.words.json"

    communicate = edge_tts.Communicate(
        text=text,
        voice=voice_name,
        rate=rate,
        pitch=pitch,
        boundary="WordBoundary",
    )

    words = []
    with open(mp3_path, "wb") as audio_file:
        async for chunk in communicate.stream():
            if chunk["type"] == "audio":
                audio_file.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                start_ms = chunk["offset"] / 10_000.0
                dur_ms = chunk["duration"] / 10_000.0
                words.append({
                    "text": chunk["text"],
                    "startMs": round(start_ms, 1),
                    "endMs": round(start_ms + dur_ms, 1),
                    "durationMs": round(dur_ms, 1),
                })

    with open(json_path, "w", encoding="utf-8") as jf:
        json.dump({"voice": voice_name, "words": words}, jf, indent=2, ensure_ascii=False)

    # Group words into readable 4-6 word caption cues for SRT
    cues = []
    buf = []
    for w in words:
        buf.append(w)
        if len(buf) >= 5 or w["text"].endswith((".", "!", "?", ",")):
            cues.append(buf)
            buf = []
    if buf:
        cues.append(buf)

    with open(srt_path, "w", encoding="utf-8") as sf:
        for idx, group in enumerate(cues, start=1):
            start = fmt_srt_time(group[0]["startMs"])
            end = fmt_srt_time(group[-1]["endMs"])
            line = " ".join(w["text"] for w in group)
            sf.write(f"{idx}\n{start} --> {end}\n{line}\n\n")

    dur_sec = (words[-1]["endMs"] / 1000.0) if words else 0.0
    print(f"Voiceover generated ({voice_name}, ~{dur_sec:.2f}s, {len(words)} words):")
    print(f"  MP3  : {mp3_path}")
    print(f"  SRT  : {srt_path}")
    print(f"  JSON : {json_path}")


def main():
    p = argparse.ArgumentParser(description="Generate neural voiceover + synced word captions")
    p.add_argument("--text", help="Script text to speak")
    p.add_argument("--file", help="Path to text file to speak")
    p.add_argument("--voice", default="id-male", help=f"Voice preset {list(PRESET_VOICES.keys())} or full Edge voice ID")
    p.add_argument("--rate", default="+0%", help="Speech rate e.g. +8%%, -5%%")
    p.add_argument("--pitch", default="+0Hz", help="Pitch shift e.g. -2Hz, +1Hz")
    p.add_argument("--out", required=True, help="Output path prefix (without extension)")
    args = p.parse_args()

    if args.file:
        with open(args.file, "r", encoding="utf-8") as f:
            text = f.read().strip()
    elif args.text:
        text = args.text.strip()
    else:
        p.error("Provide either --text or --file")

    asyncio.run(generate(text, args.voice, args.rate, args.pitch, args.out))


if __name__ == "__main__":
    main()
