'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, OrbitControls } from '@react-three/drei';
import { useMemo, useRef, Suspense, useState } from 'react';
import * as THREE from 'three';
import { useAudio } from '@/components/audio/AudioEngine';

function BowlMesh({ onRing }: { onRing: () => void }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const [hovered, setHovered] = useState(false);
  const ringIntensity = useRef(0);

  // Lathe profile for a tibetan singing bowl
  const geometry = useMemo(() => {
    const profile: THREE.Vector2[] = [];
    // Bowl outer profile from bottom to lip
    profile.push(new THREE.Vector2(0.0, -0.85));
    profile.push(new THREE.Vector2(0.35, -0.85));
    profile.push(new THREE.Vector2(0.7, -0.75));
    profile.push(new THREE.Vector2(0.95, -0.55));
    profile.push(new THREE.Vector2(1.08, -0.3));
    profile.push(new THREE.Vector2(1.12, 0.0));
    profile.push(new THREE.Vector2(1.08, 0.3));
    profile.push(new THREE.Vector2(1.0, 0.5));
    profile.push(new THREE.Vector2(0.92, 0.6));
    // Lip
    profile.push(new THREE.Vector2(0.97, 0.62));
    profile.push(new THREE.Vector2(0.99, 0.6));
    // Interior
    profile.push(new THREE.Vector2(0.92, 0.55));
    profile.push(new THREE.Vector2(0.85, 0.4));
    profile.push(new THREE.Vector2(0.8, 0.0));
    profile.push(new THREE.Vector2(0.65, -0.5));
    profile.push(new THREE.Vector2(0.3, -0.7));
    profile.push(new THREE.Vector2(0.0, -0.7));

    return new THREE.LatheGeometry(profile, 96);
  }, []);

  useFrame(({ clock }, delta) => {
    if (meshRef.current) {
      // Subtle auto-rotation when not interacting
      meshRef.current.rotation.y += delta * 0.12;
    }
    if (matRef.current) {
      // Emissive pulse when ringing
      ringIntensity.current *= 0.94;
      matRef.current.emissiveIntensity = 0.05 + ringIntensity.current * 1.5;
    }
  });

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      onClick={() => {
        ringIntensity.current = 1.0;
        onRing();
      }}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      scale={hovered ? 1.04 : 1}
    >
      <meshPhysicalMaterial
        ref={matRef}
        color="#8C6034"
        metalness={1.0}
        roughness={0.28}
        clearcoat={0.6}
        clearcoatRoughness={0.15}
        emissive="#F0A66E"
        emissiveIntensity={0.05}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

function ParticleRing() {
  const ref = useRef<THREE.Points>(null);
  const count = 220;

  const { positions, baseAngles } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const baseAngles = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const radius = 1.6 + Math.random() * 0.4;
      const y = (Math.random() - 0.5) * 0.6;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
      baseAngles[i] = angle;
    }
    return { positions, baseAngles };
  }, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const positionAttr = ref.current.geometry.attributes.position as THREE.BufferAttribute;
    const arr = positionAttr.array as Float32Array;
    const t = clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      const angle = baseAngles[i] + t * 0.15;
      const radius = 1.6 + Math.sin(t * 0.5 + i * 0.3) * 0.3;
      arr[i * 3] = Math.cos(angle) * radius;
      arr[i * 3 + 2] = Math.sin(angle) * radius;
      arr[i * 3 + 1] += Math.sin(t * 2 + i) * 0.001;
    }
    positionAttr.needsUpdate = true;
    ref.current.rotation.y = t * 0.05;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#F0A66E"
        size={0.025}
        transparent
        opacity={0.85}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function ScenicLights() {
  return (
    <>
      <ambientLight intensity={0.15} />
      <pointLight position={[3, 4, 3]} intensity={1.0} color="#F0A66E" />
      <pointLight position={[-3, 2, -2]} intensity={0.4} color="#A66238" />
      <directionalLight position={[0, 5, 5]} intensity={0.6} color="#FFFFFF" />
    </>
  );
}

export function SingingBowl() {
  const audio = useAudio();

  const onRing = () => {
    audio?.playBell(440);
  };

  return (
    <Canvas
      camera={{ position: [0, 0.8, 4.5], fov: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      dpr={[1, 2]}
    >
      <Suspense fallback={null}>
        <ScenicLights />
        <Environment preset="warehouse" background={false} />
        <BowlMesh onRing={onRing} />
        <ParticleRing />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI * 0.25}
          maxPolarAngle={Math.PI * 0.55}
          autoRotate={false}
          rotateSpeed={0.6}
        />
      </Suspense>
    </Canvas>
  );
}
