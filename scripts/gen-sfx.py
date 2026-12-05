#!/usr/bin/env python3
"""
Procedural Cinema Sound Design & Foley Synthesizer (48kHz Stereo 16-bit WAV)
Synthesizes clean, studio-grade motion SFX without generic stock clips:
  whoosh, sub_drop, riser, impact, ui_tick, shimmer, bass_hit, pack
"""
import argparse
import os
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, filtfilt, sosfilt

SR = 48000


def normalize_stereo(L: np.ndarray, R: np.ndarray, peak_db: float = -1.5) -> np.ndarray:
    stereo = np.stack([L, R], axis=-1)
    peak = np.max(np.abs(stereo)) + 1e-12
    gain = 10 ** (peak_db / 20.0) / peak
    stereo = np.clip(stereo * gain, -1.0, 1.0)
    return (stereo * 32767.0).astype(np.int16)


def pink_noise(n: int, rng: np.random.Generator) -> np.ndarray:
    white = rng.standard_normal(n)
    freqs = np.fft.rfftfreq(n, 1.0 / SR)
    spec = np.fft.rfft(white)
    spec /= np.maximum(freqs, 20.0) ** 0.55
    return np.fft.irfft(spec, n=n)


def synth_whoosh(duration: float = 0.65, pan_dir: float = 1.0, seed: int = 7) -> np.ndarray:
    rng = np.random.default_rng(seed)
    n = int(SR * duration)
    t = np.linspace(0, duration, n, endpoint=False)
    noise = pink_noise(n, rng)

    # Time-varying bandpass sweep via overlapping filtered bands
    low = filtfilt(*butter(3, [140 / (SR / 2), 650 / (SR / 2)], btype="band"), noise)
    mid = filtfilt(*butter(3, [500 / (SR / 2), 2600 / (SR / 2)], btype="band"), noise)
    high = filtfilt(*butter(3, [1800 / (SR / 2), 6800 / (SR / 2)], btype="band"), noise)

    u = t / duration
    env_main = np.sin(np.pi * u) ** 1.7 * np.exp(-1.1 * (u - 0.42) ** 2)
    w_low = np.exp(-((u - 0.30) / 0.28) ** 2)
    w_mid = np.exp(-((u - 0.48) / 0.20) ** 2)
    w_hi = np.exp(-((u - 0.56) / 0.14) ** 2)

    body = (0.75 * w_low * low + 1.0 * w_mid * mid + 0.55 * w_hi * high) * env_main
    # Subtle resonant sub-air tone
    freq = 95 + 140 * np.sin(np.pi * u) ** 2
    sub = 0.28 * np.sin(2 * np.pi * np.cumsum(freq) / SR) * (np.sin(np.pi * u) ** 2.2)

    mono = np.tanh((body + sub) * 1.4)
    pan = np.clip(0.5 + 0.38 * pan_dir * (2 * u - 1), 0.05, 0.95)
    L = mono * np.cos(pan * np.pi / 2)
    R = mono * np.sin(pan * np.pi / 2)
    return normalize_stereo(L, R, peak_db=-2.0)


def synth_sub_drop(duration: float = 1.6, seed: int = 11) -> np.ndarray:
    rng = np.random.default_rng(seed)
    n = int(SR * duration)
    t = np.linspace(0, duration, n, endpoint=False)

    # Exponential pitch glide 92 Hz -> 31 Hz
    freq = 31.0 + 61.0 * np.exp(-t * 3.8)
    phase = 2 * np.pi * np.cumsum(freq) / SR
    sub = np.sin(phase) + 0.22 * np.sin(2 * phase) * np.exp(-t * 4.5)
    env = (1 - np.exp(-t / 0.008)) * np.exp(-t * 2.1)

    # Subtle transient click at t=0
    click = pink_noise(n, rng) * np.exp(-t * 95.0) * 0.45
    sig = np.tanh((sub * env + click) * 1.5)
    # Slight stereo air spread on upper harmonics
    air = filtfilt(*butter(2, 220 / (SR / 2), btype="high"), pink_noise(n, rng)) * np.exp(-t * 6.0) * 0.06
    return normalize_stereo(sig + air, sig - air, peak_db=-1.0)


def synth_impact(duration: float = 1.1, seed: int = 19) -> np.ndarray:
    rng = np.random.default_rng(seed)
    n = int(SR * duration)
    t = np.linspace(0, duration, n, endpoint=False)

    # Punchy low kick + cinematic boom
    f_punch = 42.0 + 180.0 * np.exp(-t * 34.0)
    punch = np.sin(2 * np.pi * np.cumsum(f_punch) / SR) * np.exp(-t * 3.2)

    # Crisp mid crunch + stereo tail
    nL = pink_noise(n, rng)
    nR = pink_noise(n, rng)
    crunch_L = filtfilt(*butter(2, [300 / (SR / 2), 4500 / (SR / 2)], btype="band"), nL) * np.exp(-t * 14.0)
    crunch_R = filtfilt(*butter(2, [300 / (SR / 2), 4500 / (SR / 2)], btype="band"), nR) * np.exp(-t * 14.0)
    tail_L = filtfilt(*butter(2, [180 / (SR / 2), 1400 / (SR / 2)], btype="band"), nL) * np.exp(-t * 3.5) * 0.25
    tail_R = filtfilt(*butter(2, [180 / (SR / 2), 1400 / (SR / 2)], btype="band"), nR) * np.exp(-t * 3.5) * 0.25

    attack = 1 - np.exp(-t / 0.002)
    L = np.tanh((punch + 0.65 * crunch_L + tail_L) * attack * 1.6)
    R = np.tanh((punch + 0.65 * crunch_R + tail_R) * attack * 1.6)
    return normalize_stereo(L, R, peak_db=-1.0)


def synth_riser(duration: float = 1.8, seed: int = 23) -> np.ndarray:
    rng = np.random.default_rng(seed)
    n = int(SR * duration)
    t = np.linspace(0, duration, n, endpoint=False)
    u = t / duration

    # Rising fifth interval harmonics + filtered noise swell, clean 40ms silence cut at end for drop anticipation
    f1 = 110.0 * (2 ** (1.6 * u ** 1.9))
    f2 = 165.0 * (2 ** (1.6 * u ** 1.9))
    p1 = 2 * np.pi * np.cumsum(f1) / SR
    p2 = 2 * np.pi * np.cumsum(f2) / SR
    tone = 0.5 * np.sin(p1) + 0.35 * np.sin(p2) + 0.15 * np.sin(2 * p1)

    nL = pink_noise(n, rng)
    nR = pink_noise(n, rng)
    hi_L = filtfilt(*butter(2, [800 / (SR / 2), 7500 / (SR / 2)], btype="band"), nL)
    hi_R = filtfilt(*butter(2, [800 / (SR / 2), 7500 / (SR / 2)], btype="band"), nR)

    env = (u ** 2.3) * np.minimum(1.0, (1.0 - u) / 0.03)
    L = (tone * 0.6 + hi_L * 0.7) * env
    R = (tone * 0.6 + hi_R * 0.7) * env
    return normalize_stereo(L, R, peak_db=-2.0)


def synth_ui_tick(duration: float = 0.08, pitch_hz: float = 1650.0) -> np.ndarray:
    n = int(SR * duration)
    t = np.linspace(0, duration, n, endpoint=False)
    # Tactile Apple/Linear-like dampened woody-glass tick
    f = pitch_hz * (0.65 + 0.35 * np.exp(-t * 280.0))
    sig = (
        0.75 * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 140.0)
        + 0.35 * np.sin(2 * np.pi * (pitch_hz * 0.42) * t) * np.exp(-t * 95.0)
    ) * (1 - np.exp(-t / 0.0007))
    return normalize_stereo(sig, sig, peak_db=-4.0)


def synth_shimmer(duration: float = 2.6, root_hz: float = 220.0) -> np.ndarray:
    n = int(SR * duration)
    t = np.linspace(0, duration, n, endpoint=False)
    u = t / duration
    # Warm cinematic A-minor9 / sus2 glass pad swell
    ratios = [1.0, 1.5, 2.0, 2.25, 3.0, 4.0]
    L = np.zeros(n)
    R = np.zeros(n)
    for i, r in enumerate(ratios):
        detune = 1.0 + (0.0035 if i % 2 == 0 else -0.0035)
        amp = 1.0 / (1.0 + 0.45 * i)
        L += amp * np.sin(2 * np.pi * root_hz * r * t + i * 0.7)
        R += amp * np.sin(2 * np.pi * root_hz * r * detune * t + i * 1.1)
    env = (np.sin(np.pi * u) ** 1.4) * np.exp(-0.5 * (u - 0.35) ** 2)
    return normalize_stereo(L * env, R * env, peak_db=-6.0)


GENERATORS = {
    "whoosh": lambda args: synth_whoosh(args.duration or 0.65, pan_dir=1.0),
    "whoosh_rev": lambda args: synth_whoosh(args.duration or 0.65, pan_dir=-1.0),
    "sub_drop": lambda args: synth_sub_drop(args.duration or 1.6),
    "impact": lambda args: synth_impact(args.duration or 1.1),
    "riser": lambda args: synth_riser(args.duration or 1.8),
    "ui_tick": lambda args: synth_ui_tick(args.duration or 0.08, pitch_hz=1650.0),
    "ui_confirm": lambda args: synth_ui_tick(args.duration or 0.10, pitch_hz=2100.0),
    "shimmer": lambda args: synth_shimmer(args.duration or 2.6),
}


def main():
    p = argparse.ArgumentParser(description="Synthesize procedural cinema SFX WAVs")
    p.add_argument("preset", choices=[*GENERATORS.keys(), "pack"])
    p.add_argument("--out", required=True, help="Output WAV path (or directory for 'pack')")
    p.add_argument("--duration", type=float, default=None)
    args = p.parse_args()

    if args.preset == "pack":
        os.makedirs(args.out, exist_ok=True)
        for name, fn in GENERATORS.items():
            wav = fn(argparse.Namespace(duration=None))
            path = os.path.join(args.out, f"{name}.wav")
            wavfile.write(path, SR, wav)
            print(f"Generated SFX: {path} ({len(wav)/SR:.2f}s)")
    else:
        os.makedirs(os.path.dirname(os.path.abspath(args.out)), exist_ok=True)
        wav = GENERATORS[args.preset](args)
        wavfile.write(args.out, SR, wav)
        print(f"Generated SFX: {args.out} ({len(wav)/SR:.2f}s)")


if __name__ == "__main__":
    main()
