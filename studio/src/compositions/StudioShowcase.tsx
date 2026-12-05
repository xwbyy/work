import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { ensureStudioFonts, STUDIO_FONTS } from '../lib/fonts';
import { Scene3DStage } from '../components/Scene3DStage';
import { FilmOverlay } from '../components/FilmOverlay';
import {
  CURVES,
  cameraBreath,
  easedRange,
  rhythmicStagger,
  springProgress,
} from '../lib/motion';

ensureStudioFonts();

const PALETTE = {
  bg: '#0c0b0a',
  bgAccent: '#181411',
  ink: '#f3ede2',
  muted: '#a3998b',
  accent: '#e86833',
  hairline: 'rgba(243, 237, 226, 0.16)',
};

const MaskedLine: React.FC<{
  children: React.ReactNode;
  delay: number;
  style?: React.CSSProperties;
}> = ({ children, delay, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = springProgress(frame, fps, delay, 'editorial');
  const y = (1 - p) * 115;
  const opacity = easedRange(frame, delay, delay + 12, 0, 1, CURVES.quartOut);

  return (
    <div style={{ overflow: 'hidden', paddingBottom: 6 }}>
      <div
        style={{
          transform: `translate3d(0, ${y}%, 0)`,
          opacity,
          willChange: 'transform, opacity',
          ...style,
        }}
      >
        {children}
      </div>
    </div>
  );
};

export const StudioShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Organic camera breath so the entire editorial layer lives and breathes
  const breath = cameraBreath(frame, fps, 3.2, 0.35, 'editorial');

  // Opening curtain lift (frame 0..22)
  const curtainScaleY = easedRange(frame, 0, 22, 1, 0, CURVES.quintInOut);

  // Beat 1 -> Beat 2 kinetic shift (frame 36..54)
  const beat2Reveal = springProgress(frame, fps, 36, 'editorial');
  const ruleWidth = easedRange(frame, 14, 52, 0, 420, CURVES.expoOut);

  // Closing subtle pull-back & fade-out tail (frame 108..120)
  const outroOpacity = easedRange(frame, 108, 120, 1, 0.15, CURVES.swiftIn);

  // Live animated timecode display
  const sec = Math.floor(frame / fps);
  const rem = frame % fps;
  const tc = `00:00:${String(sec).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 68% 48%, ${PALETTE.bgAccent} 0%, ${PALETTE.bg} 72%)`,
        color: PALETTE.ink,
        fontFamily: STUDIO_FONTS.sans,
        overflow: 'hidden',
      }}
    >
      {/* Synced procedural cinema SFX cues */}
      <Sequence from={0} durationInFrames={54}>
        <Audio src={staticFile('sfx/riser.wav')} volume={0.35} />
      </Sequence>
      <Sequence from={14} durationInFrames={35}>
        <Audio src={staticFile('sfx/impact.wav')} volume={0.55} />
      </Sequence>
      <Sequence from={60} durationInFrames={22}>
        <Audio src={staticFile('sfx/whoosh.wav')} volume={0.48} />
      </Sequence>
      <Sequence from={64} durationInFrames={78}>
        <Audio src={staticFile('sfx/shimmer.wav')} volume={0.42} />
      </Sequence>

      {/* Real-time Three.js 3D sculptural backdrop */}
      <AbsoluteFill style={{ opacity: outroOpacity }}>
        <Scene3DStage />
      </AbsoluteFill>

      {/* Editorial Foreground Layer with micro-camera breath */}
      <AbsoluteFill
        style={{
          padding: '64px 84px',
          justifyContent: 'space-between',
          transform: `translate3d(${breath.x}px, ${breath.y}px, 0) rotate(${breath.rotDeg}deg)`,
          opacity: outroOpacity,
        }}
      >
        {/* Top editorial telemetry bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontFamily: STUDIO_FONTS.mono,
            fontSize: 15,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: PALETTE.muted,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span
              style={{
                width: 9,
                height: 9,
                borderRadius: 99,
                backgroundColor: PALETTE.accent,
                boxShadow: `0 0 14px ${PALETTE.accent}`,
              }}
            />
            <span>ANTIGRAVITY MOTION STUDIO</span>
          </div>
          <div style={{ display: 'flex', gap: 28 }}>
            <span>3D WEBGL + REMOTION</span>
            <span style={{ color: PALETTE.ink }}>{tc}</span>
          </div>
        </div>

        {/* Center-Left Editorial Hero Typography */}
        <div style={{ maxWidth: 840, marginTop: -24 }}>
          <MaskedLine
            delay={rhythmicStagger(0, 6)}
            style={{
              fontFamily: STUDIO_FONTS.mono,
              fontSize: 15,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: PALETTE.accent,
              marginBottom: 18,
            }}
          >
            CRAFTED MOTION — ZERO AI SLOP
          </MaskedLine>

          <MaskedLine
            delay={rhythmicStagger(1, 7)}
            style={{
              fontFamily: STUDIO_FONTS.serif,
              fontSize: 112,
              lineHeight: 0.96,
              letterSpacing: '-0.02em',
              fontWeight: 400,
            }}
          >
            Cinema motion,
          </MaskedLine>

          <MaskedLine
            delay={rhythmicStagger(2, 7)}
            style={{
              fontFamily: STUDIO_FONTS.serif,
              fontSize: 112,
              lineHeight: 0.98,
              letterSpacing: '-0.02em',
              fontStyle: 'italic',
              color: '#e6d8c3',
            }}
          >
            built like film.
          </MaskedLine>

          {/* Animated editorial hairline */}
          <div
            style={{
              height: 1,
              width: ruleWidth,
              backgroundColor: PALETTE.hairline,
              marginTop: 34,
              marginBottom: 26,
            }}
          />

          {/* Beat 2 sub-statement sliding in cleanly on the sound cue */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 32,
              opacity: beat2Reveal,
              transform: `translate3d(0, ${(1 - beat2Reveal) * 26}px, 0)`,
            }}
          >
            <div style={{ fontSize: 22, lineHeight: 1.45, color: PALETTE.muted, maxWidth: 480 }}>
              Real spring physics, physical 3D lighting, procedural Foley SFX, and
              human-grade art direction — ready to render locally.
            </div>
          </div>
        </div>

        {/* Bottom editorial specs strip */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            borderTop: `1px solid ${PALETTE.hairline}`,
            paddingTop: 22,
            fontFamily: STUDIO_FONTS.mono,
            fontSize: 14,
            letterSpacing: '0.1em',
            color: PALETTE.muted,
          }}
        >
          <div style={{ display: 'flex', gap: 40 }}>
            <span>01 / REMOTION + SHOTCRAFT</span>
            <span>02 / THREE.JS + R3F</span>
            <span>03 / HYPERFRAMES + OPUSCAR</span>
            <span>04 / EDGE-TTS + FOLEY</span>
          </div>
          <span style={{ color: PALETTE.ink }}>1920×1080 · 30FPS · ACES</span>
        </div>
      </AbsoluteFill>

      {/* Opening architectural curtain wipe */}
      {curtainScaleY > 0.001 && (
        <AbsoluteFill
          style={{
            backgroundColor: PALETTE.bg,
            transformOrigin: 'top center',
            transform: `scaleY(${curtainScaleY})`,
          }}
        />
      )}

      {/* Organic 35mm cinema grain + optical vignette + subtle warm halation */}
      <FilmOverlay grainOpacity={0.05} vignetteStrength={0.44} warmHalation />
    </AbsoluteFill>
  );
};
