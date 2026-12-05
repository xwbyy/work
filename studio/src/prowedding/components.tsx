import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { STUDIO_FONTS } from '../lib/fonts';
import { CURVES, easedRange, springProgress } from '../lib/motion';
import { CAPTIONS, PW_COLORS } from './tokens';

/**
 * Luxury Wedding Stationery Canvas:
 * - Warm sunlit porcelain ivory silk gradient OR deep royal espresso foil backdrop (for Pricing Climax)
 * - Real authentic floral roses from demo/invicraft & subtle Javanese Kayon filigree from demo/danaswara
 * - Delicate sunlit champagne dust motes rising continuously (zero dead frames)
 * - Soft editorial 35mm grain
 */
export const AtelierBackdrop: React.FC<{
  darkMode?: boolean;
  showFlorals?: boolean;
  showKayon?: boolean;
  floralOpacity?: number;
  kayonOpacity?: number;
}> = ({
  darkMode = false,
  showFlorals = true,
  showKayon = false,
  floralOpacity = 0.85,
  kayonOpacity = 0.08,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const grainSeed = Math.floor(frame / 3) % 180;

  // Deterministic warm champagne sunlit particles gently rising across the whole video
  const motes = [
    { x: 140, y0: 1720, r: 5, spd: 32, ph: 0.4 },
    { x: 310, y0: 1480, r: 3.5, spd: 24, ph: 1.7 },
    { x: 760, y0: 1620, r: 6, spd: 28, ph: 2.3 },
    { x: 920, y0: 1300, r: 4, spd: 22, ph: 0.9 },
    { x: 220, y0: 960, r: 3, spd: 19, ph: 3.1 },
    { x: 840, y0: 820, r: 5.5, spd: 26, ph: 4.2 },
    { x: 520, y0: 1840, r: 4.5, spd: 30, ph: 5.0 },
  ];

  return (
    <AbsoluteFill
      style={{
        background: darkMode
          ? `radial-gradient(ellipse 85% 70% at 50% 38%, #2E261C 0%, ${PW_COLORS.espresso} 72%, #13100E 100%)`
          : `radial-gradient(ellipse 92% 74% at 50% 28%, #FFFDF9 0%, ${PW_COLORS.ivory} 55%, #EFE6D8 100%)`,
        overflow: 'hidden',
      }}
    >
      {/* Warm sunlight diagonal wash */}
      <AbsoluteFill
        style={{
          background: darkMode
            ? 'radial-gradient(ellipse 70% 45% at 50% 35%, rgba(191,158,78,0.16) 0%, rgba(191,158,78,0) 70%)'
            : 'radial-gradient(ellipse 75% 48% at 75% 18%, rgba(255,238,206,0.55) 0%, rgba(255,238,206,0) 72%)',
        }}
      />

      {/* Subtle architectural double hairline stationery frame */}
      <div
        style={{
          position: 'absolute',
          inset: 34,
          borderRadius: 28,
          border: `1px solid ${darkMode ? 'rgba(191,158,78,0.22)' : 'rgba(110,86,24,0.14)'}`,
          pointerEvents: 'none',
        }}
      />

      {/* Subtle authentic Javanese Kayon filigree (from prowedding.id/demo/danaswara) */}
      {showKayon && (
        <Img
          src={staticFile('prowedding/ornaments/danaswara_kayon.svg')}
          style={{
            position: 'absolute',
            left: '50%',
            top: '46%',
            width: 780,
            opacity: kayonOpacity,
            transform: `translate(-50%, -50%) scale(${1 + t * 0.004})`,
            filter: darkMode ? 'sepia(1) saturate(1.4) brightness(1.3)' : 'sepia(0.8) saturate(0.8)',
            pointerEvents: 'none',
          }}
        />
      )}

      {/* Authentic watercolor wedding roses from prowedding.id/demo/invicraft */}
      {showFlorals && (
        <>
          <Img
            src={staticFile('prowedding/ornaments/invicraft_floral.webp')}
            style={{
              position: 'absolute',
              top: -55,
              left: -65,
              width: 390,
              opacity: darkMode ? floralOpacity * 0.4 : floralOpacity,
              transform: `rotate(${-8 + Math.sin(t * 0.5) * 1.2}deg)`,
              pointerEvents: 'none',
            }}
          />
          <Img
            src={staticFile('prowedding/ornaments/invicraft_floral.webp')}
            style={{
              position: 'absolute',
              top: -45,
              right: -75,
              width: 360,
              opacity: darkMode ? floralOpacity * 0.35 : floralOpacity * 0.9,
              transform: `scaleX(-1) rotate(${-6 + Math.cos(t * 0.45) * 1.2}deg)`,
              pointerEvents: 'none',
            }}
          />
          <Img
            src={staticFile('prowedding/ornaments/invicraft_floral.webp')}
            style={{
              position: 'absolute',
              bottom: -75,
              left: -70,
              width: 350,
              opacity: darkMode ? floralOpacity * 0.32 : floralOpacity * 0.65,
              transform: `scaleY(-1) rotate(${4 + Math.sin(t * 0.4) * 1.0}deg)`,
              pointerEvents: 'none',
            }}
          />
        </>
      )}

      {/* Rising sunlit champagne motes */}
      <svg
        width={1080}
        height={1920}
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: darkMode ? 0.55 : 0.45 }}
      >
        {motes.map((m, idx) => {
          const y = ((m.y0 - t * m.spd) % 1980 + 1980) % 1980 - 30;
          const x = m.x + Math.sin(t * 0.6 + m.ph) * 26;
          const op = 0.25 + 0.45 * Math.sin(t * 1.4 + m.ph) ** 2;
          return (
            <circle
              key={idx}
              cx={x}
              cy={y}
              r={m.r}
              fill={darkMode ? PW_COLORS.goldLight : PW_COLORS.goldMid}
              opacity={op}
            />
          );
        })}
      </svg>

      {/* Delicate 35mm organic paper/film grain */}
      <svg
        width="100%"
        height="100%"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: darkMode ? 0.045 : 0.032,
          mixBlendMode: darkMode ? 'overlay' : 'multiply',
          pointerEvents: 'none',
        }}
      >
        <filter id={`pw-grain-${grainSeed}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="2" seed={grainSeed + 9} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#pw-grain-${grainSeed})`} />
      </svg>
    </AbsoluteFill>
  );
};

/**
 * Masked Editorial Typography Reveal — crisp line-mask slide (never stiff opacity-only!)
 */
export const MaskedText: React.FC<{
  children: React.ReactNode;
  delay?: number;
  style?: React.CSSProperties;
  containerStyle?: React.CSSProperties;
}> = ({ children, delay = 0, style, containerStyle }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = springProgress(frame, fps, delay, 'editorial');
  const y = (1 - p) * 108;
  const opacity = easedRange(frame, delay, delay + 10, 0, 1, CURVES.quartOut);

  return (
    <div style={{ overflow: 'hidden', paddingBottom: 6, ...containerStyle }}>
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

/**
 * Luxury Champagne-Gold Smartphone Mockup displaying REAL captured screens
 * Supports continuous subtle parallax dolly, tap ripple rings, and crisp bezel reflections.
 */
export const CouturePhone: React.FC<{
  src: string;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
  tapFrame?: number;
  tapX?: string;
  tapY?: string;
  imgPanY?: number;
  label?: string;
  topSafePad?: number;
  topBg?: string;
}> = ({
  src,
  width = 470,
  height = 995,
  style,
  tapFrame,
  tapX = '50%',
  tapY = '68%',
  imgPanY = 0,
  label,
  topSafePad = 0,
  topBg = '#FAF7F2',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tapActive = tapFrame !== undefined && frame >= tapFrame && frame <= tapFrame + 24;
  const tapProgress = tapActive && tapFrame !== undefined
    ? interpolate(frame, [tapFrame, tapFrame + 22], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: CURVES.expoOut })
    : 0;

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        borderRadius: 56,
        padding: 13,
        background: `linear-gradient(145deg, #D9C396 0%, #9E7E3D 38%, #E9D9B0 72%, #7D6229 100%)`,
        boxShadow:
          '0 34px 72px rgba(30, 27, 24, 0.22), 0 12px 28px rgba(110, 86, 24, 0.14), inset 0 1px 2px rgba(255,255,255,0.65)',
        ...style,
      }}
    >
      {/* Inner obsidian bezel */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          borderRadius: 45,
          backgroundColor: '#171513',
          padding: 6,
          overflow: 'hidden',
        }}
      >
        {/* Dynamic island pill */}
        <div
          style={{
            position: 'absolute',
            top: 16,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 108,
            height: 24,
            borderRadius: 20,
            backgroundColor: '#12100E',
            zIndex: 10,
          }}
        />

        {/* Real screen viewport */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            borderRadius: 40,
            overflow: 'hidden',
            backgroundColor: topBg,
            paddingTop: topSafePad,
          }}
        >
          <Img
            src={staticFile(src)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'top center',
              transform: `translate3d(0, ${imgPanY}px, 0) scale(1.01)`,
            }}
          />

          {/* Subtle glass diagonal sheen */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(122deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0) 36%, rgba(255,255,255,0) 100%)',
              pointerEvents: 'none',
            }}
          />

          {/* Animated touch tap ripple */}
          {tapActive && (
            <div
              style={{
                position: 'absolute',
                left: tapX,
                top: tapY,
                transform: 'translate(-50%, -50%)',
                pointerEvents: 'none',
                zIndex: 15,
              }}
            >
              <div
                style={{
                  width: 34 + tapProgress * 92,
                  height: 34 + tapProgress * 92,
                  borderRadius: 999,
                  border: `4px solid ${PW_COLORS.goldGlow}`,
                  backgroundColor: `rgba(191, 158, 78, ${(1 - tapProgress) * 0.35})`,
                  opacity: 1 - tapProgress,
                }}
              />
            </div>
          )}
        </div>
      </div>

      {/* Optional couture caption tag beneath phone */}
      {label && (
        <div
          style={{
            position: 'absolute',
            bottom: -48,
            left: '50%',
            transform: 'translateX(-50%)',
            whiteSpace: 'nowrap',
            padding: '8px 22px',
            borderRadius: 999,
            backgroundColor: 'rgba(255, 253, 249, 0.94)',
            border: `1px solid ${PW_COLORS.linenBorder}`,
            boxShadow: '0 8px 20px rgba(30,27,24,0.08)',
            fontFamily: STUDIO_FONTS.sans,
            fontSize: 22,
            fontWeight: 600,
            color: PW_COLORS.espresso,
            letterSpacing: '0.02em',
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
};

/**
 * Tactile Editorial Feature Pill
 */
export const FeatureBadge: React.FC<{
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  delay?: number;
  dark?: boolean;
  style?: React.CSSProperties;
}> = ({ icon, title, subtitle, delay = 0, dark = false, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = springProgress(frame, fps, delay, 'snappy');
  const y = (1 - p) * 28;
  const opacity = easedRange(frame, delay, delay + 9, 0, 1, CURVES.quartOut);

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 16,
        padding: subtitle ? '16px 26px' : '14px 26px',
        borderRadius: 24,
        backgroundColor: dark ? 'rgba(30, 27, 24, 0.92)' : 'rgba(255, 253, 249, 0.96)',
        border: `1.5px solid ${dark ? 'rgba(191,158,78,0.5)' : PW_COLORS.linenBorder}`,
        boxShadow: dark
          ? '0 18px 42px rgba(0, 0, 0, 0.32)'
          : '0 16px 38px rgba(30, 27, 24, 0.12)',
        transform: `translate3d(0, ${y}px, 0) scale(${0.92 + 0.08 * p})`,
        opacity,
        ...style,
      }}
    >
      <div
        style={{
          width: 46,
          height: 46,
          borderRadius: 14,
          backgroundColor: dark ? 'rgba(191,158,78,0.18)' : '#F4ECDD',
          color: dark ? PW_COLORS.goldLight : PW_COLORS.goldDark,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        {icon}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <span
          style={{
            fontFamily: STUDIO_FONTS.sans,
            fontSize: 25,
            fontWeight: 700,
            color: dark ? PW_COLORS.ivory : PW_COLORS.espresso,
            lineHeight: 1.2,
          }}
        >
          {title}
        </span>
        {subtitle && (
          <span
            style={{
              fontFamily: STUDIO_FONTS.sans,
              fontSize: 19,
              fontWeight: 500,
              color: dark ? PW_COLORS.goldLight : PW_COLORS.taupe,
              lineHeight: 1.25,
            }}
          >
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
};

/**
 * TikTok-Safe Editorial Subtitle Overlay
 * Positioned cleanly above TikTok's bottom UI safe zone (bottom: 245px) and away from right-edge icons.
 */
export const EditorialCaptions: React.FC<{ darkScene?: boolean }> = ({ darkScene = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const active = CAPTIONS.find((c) => sec >= c.startSec && sec <= c.endSec);
  if (!active) return null;

  const localFrame = Math.max(0, Math.round((sec - active.startSec) * fps));
  const enter = springProgress(localFrame, fps, 0, 'snappy');
  const exitDist = Math.max(0, (active.endSec - sec) * fps);
  const exitAlpha = exitDist < 5 ? exitDist / 5 : 1;

  const renderRich = (text: string, hl?: string) => {
    if (!hl || !text.includes(hl)) return text;
    const idx = text.indexOf(hl);
    const before = text.slice(0, idx);
    const after = text.slice(idx + hl.length);
    return (
      <>
        {before}
        <span style={{ color: darkScene ? PW_COLORS.goldLight : '#F7D88B', fontWeight: 700 }}>
          {hl}
        </span>
        {after}
      </>
    );
  };

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 225,
        left: 96,
        right: 96,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 50,
      }}
    >
      <div
        style={{
          padding: '18px 30px',
          borderRadius: 24,
          backgroundColor: darkScene ? 'rgba(255, 253, 249, 0.12)' : 'rgba(30, 27, 24, 0.86)',
          border: `1.5px solid ${darkScene ? 'rgba(232,213,163,0.42)' : 'rgba(191,158,78,0.45)'}`,
          boxShadow: '0 14px 36px rgba(18, 15, 12, 0.24)',
          backdropFilter: 'blur(8px)',
          transform: `translate3d(0, ${(1 - enter) * 18}px, 0) scale(${0.95 + 0.05 * enter})`,
          opacity: enter * exitAlpha,
          textAlign: 'center',
          maxWidth: 860,
        }}
      >
        <span
          style={{
            fontFamily: STUDIO_FONTS.sans,
            fontSize: 32,
            fontWeight: 600,
            lineHeight: 1.32,
            color: '#FFFDF8',
            letterSpacing: '-0.01em',
          }}
        >
          {renderRich(active.text, active.highlight)}
        </span>
      </div>
    </div>
  );
};
