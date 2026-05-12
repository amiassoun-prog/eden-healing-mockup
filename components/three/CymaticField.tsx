'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { useMemo, useRef, Suspense } from 'react';
import * as THREE from 'three';

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uAmplitude;

  varying vec2 vUv;
  varying float vHeight;
  varying vec3 vNormal;

  // Multiple sine waves create cymatic interference patterns
  float cymatic(vec2 p, float t) {
    float r = length(p);
    float angle = atan(p.y, p.x);

    // Concentric ripples
    float wave1 = sin(r * 8.0 - t * 1.5) * 0.5;
    float wave2 = sin(r * 14.0 - t * 1.0) * 0.3;
    float wave3 = sin(r * 22.0 - t * 0.7) * 0.15;

    // Angular nodes (creates flower-like cymatic patterns)
    float angular = cos(angle * 6.0 + t * 0.3) * 0.2;

    // Envelope to soften edges
    float envelope = 1.0 - smoothstep(0.0, 1.0, r);

    return (wave1 + wave2 + wave3 + angular * envelope) * envelope;
  }

  void main() {
    vUv = uv;
    vec3 pos = position;

    vec2 centered = uv - 0.5;
    centered *= 2.0;

    float displacement = cymatic(centered, uTime) * uAmplitude;
    pos.z += displacement;

    vHeight = displacement;

    // Approximate normal from neighbors for lighting
    float eps = 0.01;
    float h_dx = cymatic(centered + vec2(eps, 0.0), uTime) * uAmplitude;
    float h_dy = cymatic(centered + vec2(0.0, eps), uTime) * uAmplitude;
    vec3 tx = vec3(eps, 0.0, h_dx - displacement);
    vec3 ty = vec3(0.0, eps, h_dy - displacement);
    vNormal = normalize(cross(tx, ty));

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;

  varying vec2 vUv;
  varying float vHeight;
  varying vec3 vNormal;

  void main() {
    // Radial distance from center
    vec2 centered = vUv - 0.5;
    float r = length(centered) * 2.0;

    // Height-based color: deep at troughs, glowing at peaks
    float peakIntensity = smoothstep(-0.1, 0.4, vHeight);
    vec3 baseColor = mix(uColorA, uColorB, peakIntensity);

    // Highlight ridges (steepest gradient)
    float ridge = pow(1.0 - abs(vNormal.z), 3.0);
    baseColor = mix(baseColor, uColorC, ridge * 0.6);

    // Radial fade — soft outer edges
    float radialFade = 1.0 - smoothstep(0.7, 1.0, r);

    // Subtle pulse
    float pulse = sin(uTime * 0.4) * 0.5 + 0.5;
    baseColor += pulse * 0.04 * uColorC;

    float alpha = radialFade * 0.9;
    gl_FragColor = vec4(baseColor, alpha);
  }
`;

function Field() {
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uAmplitude: { value: 0.18 },
      uColorA: { value: new THREE.Color('#1F1B17') },
      uColorB: { value: new THREE.Color('#A66238') },
      uColorC: { value: new THREE.Color('#F0A66E') },
    }),
    []
  );

  useFrame((_, delta) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value += delta;
    }
  });

  return (
    <mesh rotation={[-Math.PI / 2.4, 0, 0]} position={[0, -0.3, 0]}>
      <planeGeometry args={[5.2, 5.2, 220, 220]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}

function Ring({ radius, opacity, speed }: { radius: number; opacity: number; speed: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.z = clock.elapsedTime * speed;
    }
  });
  return (
    <mesh ref={ref} rotation={[-Math.PI / 2.4, 0, 0]}>
      <ringGeometry args={[radius, radius + 0.005, 128]} />
      <meshBasicMaterial color="#D9844F" transparent opacity={opacity} side={THREE.DoubleSide} />
    </mesh>
  );
}

export function CymaticField() {
  return (
    <Canvas
      camera={{ position: [0, 1.2, 3.2], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      dpr={[1, 2]}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.4} />
        <Field />
        <Ring radius={1.8} opacity={0.18} speed={0.05} />
        <Ring radius={2.1} opacity={0.1} speed={-0.03} />
        <Ring radius={2.4} opacity={0.06} speed={0.02} />
      </Suspense>
    </Canvas>
  );
}
