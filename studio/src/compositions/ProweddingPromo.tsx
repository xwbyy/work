import React from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { ensureStudioFonts } from '../lib/fonts';
import { EditorialCaptions } from '../prowedding/components';
import {
  Scene1Hook,
  Scene2Relief,
  Scene3Brand,
  Scene4Themes,
  Scene5Features1,
  Scene6Features2,
  Scene7Steps,
  Scene8Pricing,
  Scene9Cta,
} from '../prowedding/scenes';
import { PW_TOTAL_FRAMES, SCENES } from '../prowedding/tokens';

ensureStudioFonts();

/**
 * ProWedding.id — 9:16 Vertical TikTok Luxury Wedding Promo (1080x1920 @ 30fps, 66.80s)
 * 100% authentic assets captured from prowedding.id, /demo/invicraft, and /demo/danaswara.
 * Frame-locked to ElevenLabs voiceover + Canon in D romantic wedding strings + D-Major wedding Foley SFX.
 */
export const ProweddingPromo: React.FC = () => {
  const frame = useCurrentFrame();
  const isDarkScene = frame >= SCENES.s8Pricing.from && frame < SCENES.s8Pricing.end;

  // Dynamic romantic BGM volume envelope: soft fade-in, respectfully ducked under VO, gentle bloom on final CTA outro
  const bgmVolume = (f: number): number => {
    if (f < 25) return interpolate(f, [0, 25], [0.02, 0.17], { extrapolateRight: 'clamp' });
    if (f >= 1945) {
      // Bloom slightly as voice finishes at 65.4s (f=1962), then soft silk fade-out
      if (f < 1972) return interpolate(f, [1945, 1972], [0.17, 0.28], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
      return interpolate(f, [1972, PW_TOTAL_FRAMES], [0.28, 0.0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    }
    return 0.165;
  };

  const silkWhooshFrames = [
    SCENES.s2Relief.from - 4,
    SCENES.s4Themes.from - 4,
    SCENES.s5Features1.from - 4,
    SCENES.s6Features2.from - 4,
    SCENES.s7Steps.from - 4,
    SCENES.s8Pricing.from - 4,
    SCENES.s9Cta.from - 4,
  ];

  const goldChimeFrames = [
    SCENES.s3Brand.from,         // 8.85s — "Kenalin, Prowedding.id!"
    SCENES.s8Pricing.from + 50,  // 51.4s — "Rp 35.000 saja!"
    SCENES.s9Cta.from + 138,     // 62.0s — "Langsung kunjungi Prowedding.id sekarang!"
  ];

  const tapFrames = [
    SCENES.s3Brand.from + 94,      // Tap Lihat Live Demo
    SCENES.s3Brand.from + 156,     // Tap Buka Undangan
    SCENES.s5Features1.from + 280, // Tap Google Maps Lihat Lokasi
    SCENES.s6Features2.from + 56,  // Tap Kirim Konfirmasi RSVP
    SCENES.s6Features2.from + 148, // Tap Kirim Kado -> Amplop Digital modal
    SCENES.s7Steps.from + 142,     // Tap Share WhatsApp
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: '#FAF7F2' }}>
      {/* Primary Lead Voiceover (ElevenLabs — untouched original audio at full clarity) */}
      <Audio src={staticFile('prowedding/audio/voiceover.mp3')} volume={1.0} />

      {/* Romantic Wedding Strings BGM (Canon in D Major — ducked smoothly beneath VO) */}
      <Audio src={staticFile('prowedding/audio/wedding_bgm.mp3')} volume={bgmVolume} />

      {/* Subtle Silk Veil Transition Whooshes */}
      {silkWhooshFrames.map((f) => (
        <Sequence key={`whoosh-${f}`} from={Math.max(0, f)} durationInFrames={18}>
          <Audio src={staticFile('prowedding/audio/silk_whoosh.wav')} volume={0.22} />
        </Sequence>
      ))}

      {/* In-Key D-Major Harp/Celesta Gold Chimes on Hero Reveals */}
      {goldChimeFrames.map((f) => (
        <Sequence key={`chime-${f}`} from={f} durationInFrames={48}>
          <Audio src={staticFile('prowedding/audio/chime_gold.wav')} volume={0.28} />
        </Sequence>
      ))}

      {/* Soft Crystalline Tactile Taps on Real Demo Interactions */}
      {tapFrames.map((f) => (
        <Sequence key={`tap-${f}`} from={f} durationInFrames={6}>
          <Audio src={staticFile('prowedding/audio/soft_tap.wav')} volume={0.25} />
        </Sequence>
      ))}

      {/* 9 Choreographed Editorial Wedding Scenes */}
      <Sequence from={SCENES.s1Hook.from} durationInFrames={SCENES.s1Hook.end - SCENES.s1Hook.from}>
        <Scene1Hook />
      </Sequence>

      <Sequence from={SCENES.s2Relief.from} durationInFrames={SCENES.s2Relief.end - SCENES.s2Relief.from}>
        <Scene2Relief />
      </Sequence>

      <Sequence from={SCENES.s3Brand.from} durationInFrames={SCENES.s3Brand.end - SCENES.s3Brand.from}>
        <Scene3Brand />
      </Sequence>

      <Sequence from={SCENES.s4Themes.from} durationInFrames={SCENES.s4Themes.end - SCENES.s4Themes.from}>
        <Scene4Themes />
      </Sequence>

      <Sequence from={SCENES.s5Features1.from} durationInFrames={SCENES.s5Features1.end - SCENES.s5Features1.from}>
        <Scene5Features1 />
      </Sequence>

      <Sequence from={SCENES.s6Features2.from} durationInFrames={SCENES.s6Features2.end - SCENES.s6Features2.from}>
        <Scene6Features2 />
      </Sequence>

      <Sequence from={SCENES.s7Steps.from} durationInFrames={SCENES.s7Steps.end - SCENES.s7Steps.from}>
        <Scene7Steps />
      </Sequence>

      <Sequence from={SCENES.s8Pricing.from} durationInFrames={SCENES.s8Pricing.end - SCENES.s8Pricing.from}>
        <Scene8Pricing />
      </Sequence>

      <Sequence from={SCENES.s9Cta.from} durationInFrames={SCENES.s9Cta.end - SCENES.s9Cta.from}>
        <Scene9Cta />
      </Sequence>

      {/* TikTok-Safe Frame-Locked Editorial Subtitles */}
      <EditorialCaptions darkScene={isDarkScene} />
    </AbsoluteFill>
  );
};
