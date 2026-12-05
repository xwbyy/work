import { Easing, interpolate, spring } from 'remotion';
import { noise2D } from '@remotion/noise';

/**
 * ANTI-KAKU MOTION PHYSICS LIBRARY
 * Curated studio curves & spring dynamics inspired by Apple Design,
 * Emil Kowalski, Disney's 12 Principles, and film motion graphics.
 * Never use linear fades or default CSS ease.
 */

export const SPRINGS = {
  /** Crisp UI lock-in, micro-interactions, kinetic typography stamps */
  snappy: { damping: 18, stiffness: 240, mass: 0.75 },
  /** Editorial luxury motion — weighty, smooth settle, zero cheap bounce */
  editorial: { damping: 24, stiffness: 120, mass: 1.1 },
  /** Heavy cinema title or 3D monolith landing with physical momentum */
  heavy: { damping: 28, stiffness: 90, mass: 1.6 },
  /** Expressive elastic overshoot for playful product callouts */
  elastic: { damping: 11, stiffness: 190, mass: 0.9 },
  /** Silk camera dolly & sweeping transitions */
  silk: { damping: 32, stiffness: 65, mass: 1.3 },
} as const;

export const CURVES = {
  /** Exponential deceleration — fast confident launch, long luxurious settle */
  expoOut: Easing.bezier(0.16, 1, 0.3, 1),
  /** Quartic out — Emil Kowalski signature UI entrance */
  quartOut: Easing.bezier(0.25, 1, 0.5, 1),
  /** Quintic in-out — cinematic match cuts, wipes, camera push-ins */
  quintInOut: Easing.bezier(0.83, 0, 0.17, 1),
  /** Subtle anticipation pull-back before forward launch */
  anticipate: Easing.bezier(0.36, -0.22, 0.22, 1),
  /** Crisp exit acceleration (exits should feel faster than entrances) */
  swiftIn: Easing.bezier(0.55, 0, 1, 0.45),
} as const;

export function springProgress(
  frame: number,
  fps: number,
  delayFrames = 0,
  preset: keyof typeof SPRINGS = 'editorial',
  durationInFrames?: number
): number {
  return spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: SPRINGS[preset],
    durationInFrames,
  });
}

export function easedRange(
  frame: number,
  startFrame: number,
  endFrame: number,
  from: number,
  to: number,
  curve: (t: number) => number = CURVES.expoOut
): number {
  return interpolate(frame, [startFrame, endFrame], [from, to], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: curve,
  });
}

/**
 * Organic handheld / tripod micro-drift so frames NEVER feel dead or frozen.
 * Deterministic via seeded 2D simplex noise.
 */
export function cameraBreath(
  frame: number,
  fps: number,
  amplitudePx = 4,
  speed = 0.28,
  seed = 'cam'
): { x: number; y: number; rotDeg: number } {
  const t = (frame / fps) * speed;
  return {
    x: noise2D(`${seed}-x`, t, 0.13) * amplitudePx,
    y: noise2D(`${seed}-y`, 0.47, t) * amplitudePx * 0.7,
    rotDeg: noise2D(`${seed}-r`, t * 0.6, 1.9) * (amplitudePx * 0.045),
  };
}

/**
 * Non-uniform rhythmic stagger — avoids robotic evenly-spaced cascading.
 */
export function rhythmicStagger(index: number, baseFrames = 5): number {
  return Math.round(index * baseFrames + Math.pow(index, 1.25) * 1.4);
}
