import React, { useMemo } from 'react';
import { ThreeCanvas } from '@remotion/three';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import * as THREE from 'three';
import { CURVES, easedRange, springProgress } from '../lib/motion';

/**
 * Procedural Studio-Lit 3D Kinetic Sculpture (Three.js + React Three Fiber)
 * Demonstrates physical PBR lighting (key, warm rim, cool fill), brushed obsidian
 * & burnished bronze-copper materials, and spring-damped cinema camera dolly.
 */
const KineticSculpture: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const t = frame / fps;

  // Entrance scale with weighty studio spring + subtle follow-through
  const intro = springProgress(frame, fps, 6, 'heavy');
  const scale = 0.62 + 0.38 * intro;

  // Continuous sculptural rotation with organic eased acceleration during beat 2
  const beatBoost = easedRange(frame, 48, 86, 0, Math.PI * 0.72, CURVES.quintInOut);
  const rotY = t * 0.52 + beatBoost - 0.55;
  const rotX = Math.sin(t * 0.9) * 0.16 + easedRange(frame, 0, 42, -0.45, 0.12, CURVES.expoOut);
  const floatY = Math.sin(t * 1.6) * 0.08;

  // Procedural orbiting precision rings
  const ringPositions = useMemo(
    () => [
      { radius: 2.05, tube: 0.016, tiltX: 1.15, tiltZ: 0.35, speed: 0.35 },
      { radius: 2.38, tube: 0.01, tiltX: -0.78, tiltZ: 0.82, speed: -0.24 },
    ],
    []
  );

  // Subtle metallic micro-spheres orbiting like optical calibration nodes
  const nodes = useMemo(() => {
    const arr: Array<{ angle: number; r: number; y: number; s: number }> = [];
    for (let i = 0; i < 8; i++) {
      arr.push({
        angle: (i / 8) * Math.PI * 2,
        r: 2.05 + (i % 2) * 0.33,
        y: Math.sin(i * 1.7) * 0.45,
        s: i % 3 === 0 ? 0.065 : 0.038,
      });
    }
    return arr;
  }, []);

  return (
    <group position={[1.15, floatY, 0]} scale={[scale, scale, scale]}>
      {/* Main architectural torus-knot core — deep anodized graphite with physical clearcoat */}
      <mesh rotation={[rotX, rotY, t * 0.12]} castShadow receiveShadow>
        <torusKnotGeometry args={[1.05, 0.31, 220, 40, 2, 3]} />
        <meshPhysicalMaterial
          color="#1d1b1a"
          metalness={0.88}
          roughness={0.22}
          clearcoat={0.85}
          clearcoatRoughness={0.14}
          reflectivity={0.95}
        />
      </mesh>

      {/* Inner glowing burnished-amber core filament */}
      <mesh rotation={[-rotX * 0.7, -rotY * 1.15, 0]}>
        <icosahedronGeometry args={[0.52, 1]} />
        <meshPhysicalMaterial
          color="#e26a32"
          emissive="#c94f1d"
          emissiveIntensity={0.45 + Math.sin(t * 2.5) * 0.12}
          metalness={0.65}
          roughness={0.28}
          wireframe
        />
      </mesh>

      {/* Precision gimbal rings in brushed champagne brass */}
      {ringPositions.map((ring, idx) => (
        <mesh
          key={idx}
          rotation={[ring.tiltX + t * ring.speed * 0.4, t * ring.speed, ring.tiltZ]}
        >
          <torusGeometry args={[ring.radius, ring.tube, 24, 140]} />
          <meshStandardMaterial color="#d8b88c" metalness={0.92} roughness={0.24} />
        </mesh>
      ))}

      {/* Calibration nodes */}
      {nodes.map((n, idx) => {
        const a = n.angle + t * 0.42;
        return (
          <mesh key={idx} position={[Math.cos(a) * n.r, n.y + Math.sin(t + idx) * 0.06, Math.sin(a) * n.r]}>
            <sphereGeometry args={[n.s, 20, 20]} />
            <meshStandardMaterial
              color={idx % 3 === 0 ? '#eb6b34' : '#ece5d8'}
              emissive={idx % 3 === 0 ? '#eb6b34' : '#000000'}
              emissiveIntensity={idx % 3 === 0 ? 0.5 : 0}
              metalness={0.8}
              roughness={0.2}
            />
          </mesh>
        );
      })}
    </group>
  );
};

export const Scene3DStage: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();

  // Gentle dolly-in camera movement across the entire shot with museum-grade breathing room
  const camZ = easedRange(frame, 0, 120, 7.6, 6.25, CURVES.quartOut);
  const camX = easedRange(frame, 0, 120, -0.45, 0.05, CURVES.quintInOut);
  const camY = Math.sin((frame / fps) * 0.7) * 0.12;

  return (
    <ThreeCanvas
      width={width}
      height={height}
      camera={{ position: [camX, camY, camZ], fov: 36, near: 0.1, far: 100 }}
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.18,
      }}
      style={{ position: 'absolute', inset: 0 }}
    >
      {/* Warm-key / cool-fill / burnished-rim 3-point physical studio lighting */}
      <ambientLight intensity={0.28} color="#d8cfc4" />
      <directionalLight position={[5, 6, 5]} intensity={3.4} color="#fff2e2" />
      <directionalLight position={[-6, -2, 3]} intensity={1.55} color="#7ea8be" />
      <pointLight position={[3.2, 2.4, -2.5]} intensity={18} distance={14} color="#f06f35" />
      <pointLight position={[-2.5, 4, 2]} intensity={8} distance={12} color="#f6e7d0" />

      <KineticSculpture frame={frame} fps={fps} />
    </ThreeCanvas>
  );
};
