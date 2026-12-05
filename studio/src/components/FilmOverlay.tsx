import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';

interface FilmOverlayProps {
  grainOpacity?: number;
  vignetteStrength?: number;
  warmHalation?: boolean;
}

/**
 * Organic 35mm cinema finishing layer:
 * - Animated deterministic SVG fractal grain (updates every 2 frames like 12-15fps film texture)
 * - Soft optical lens vignette
 * - Subtle warm edge halation (breaks sterile digital vector look)
 */
export const FilmOverlay: React.FC<FilmOverlayProps> = ({
  grainOpacity = 0.055,
  vignetteStrength = 0.46,
  warmHalation = true,
}) => {
  const frame = useCurrentFrame();
  const grainSeed = Math.floor(frame / 2) % 240;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {/* Subtle warm optical atmosphere */}
      {warmHalation && (
        <AbsoluteFill
          style={{
            background:
              'radial-gradient(ellipse 68% 58% at 72% 38%, rgba(235, 118, 62, 0.08) 0%, rgba(235, 118, 62, 0) 68%)',
            mixBlendMode: 'screen',
          }}
        />
      )}

      {/* Cinema lens vignette */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 84% 80% at 50% 50%, rgba(0,0,0,0) 56%, rgba(8,7,6,${vignetteStrength}) 100%)`,
        }}
      />

      {/* Deterministic animated 35mm film grain */}
      <svg
        width="100%"
        height="100%"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: grainOpacity,
          mixBlendMode: 'overlay',
        }}
      >
        <filter id={`film-grain-${grainSeed}`}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.78"
            numOctaves="3"
            seed={grainSeed + 17}
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#film-grain-${grainSeed})`} />
      </svg>
    </AbsoluteFill>
  );
};
