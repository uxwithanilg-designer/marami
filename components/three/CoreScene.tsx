"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

type CoreProps = { animate: boolean; pulse: number };

/** Soft round glow used behind the core (drawn once into a canvas texture). */
function useGlowTexture() {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d")!;
    const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, "rgba(0,184,212,0.55)");
    grad.addColorStop(0.45, "rgba(0,184,212,0.14)");
    grad.addColorStop(1, "rgba(0,184,212,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }, []);
  useEffect(() => () => tex.dispose(), [tex]);
  return tex;
}

function Core({ animate, pulse }: CoreProps) {
  const spin = useRef<THREE.Group>(null);
  const gem = useRef<THREE.Mesh>(null);
  const shell = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Group>(null);
  const ringB = useRef<THREE.Group>(null);
  const halo = useRef<THREE.Sprite>(null);
  const wave = useRef<THREE.Mesh>(null);
  const kick = useRef(0);
  const seen = useRef(pulse);
  const glow = useGlowTexture();

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const d = Math.min(dt, 0.05);
    if (seen.current !== pulse) {
      seen.current = pulse;
      kick.current = 1;
    }
    kick.current = Math.max(0, kick.current - d * 1.4);
    const k = kick.current;

    if (spin.current && animate) {
      spin.current.rotation.y += d * 0.32;
      spin.current.rotation.x = Math.sin(t * 0.35) * 0.18;
    }
    if (gem.current) gem.current.scale.setScalar(1 + k * 0.12);
    if (shell.current) shell.current.rotation.y -= animate ? d * 0.18 : 0;
    if (ringA.current && animate) ringA.current.rotation.z += d * 0.9;
    if (ringB.current && animate) ringB.current.rotation.z -= d * 0.55;
    if (halo.current) halo.current.scale.setScalar(4.2 + k * 1.2 + Math.sin(t * 1.4) * 0.12);
    if (wave.current) {
      const p = 1 - k;
      wave.current.scale.setScalar(1 + p * 1.6);
      (wave.current.material as THREE.MeshBasicMaterial).opacity = k * 0.5;
    }
  });

  return (
    <>
      <sprite ref={halo} scale={4.2}>
        <spriteMaterial map={glow} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>

      <group ref={spin}>
        {/* faceted core */}
        <mesh ref={gem}>
          <icosahedronGeometry args={[0.9, 0]} />
          <meshStandardMaterial
            color="#0aa7c2"
            emissive="#075b6a"
            emissiveIntensity={0.55}
            metalness={0.35}
            roughness={0.28}
            flatShading
          />
        </mesh>
        {/* wire shell */}
        <mesh ref={shell}>
          <icosahedronGeometry args={[1.32, 1]} />
          <meshBasicMaterial color="#8ee6f3" wireframe transparent opacity={0.26} />
        </mesh>
      </group>

      {/* pulse wave on every new event */}
      <mesh ref={wave} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[1.25, 0.012, 8, 120]} />
        <meshBasicMaterial color="#8ee6f3" transparent opacity={0} depthWrite={false} />
      </mesh>

      {/* orbit rings with a travelling node each */}
      <group rotation={[1.15, 0.15, 0.35]}>
        <group ref={ringA}>
          <mesh>
            <torusGeometry args={[1.85, 0.007, 8, 180]} />
            <meshBasicMaterial color="#8ee6f3" transparent opacity={0.38} />
          </mesh>
          <mesh position={[1.85, 0, 0]}>
            <sphereGeometry args={[0.065, 16, 16]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        </group>
      </group>
      <group rotation={[1.45, -0.55, -0.4]}>
        <group ref={ringB}>
          <mesh>
            <torusGeometry args={[2.1, 0.006, 8, 200]} />
            <meshBasicMaterial color="#8ee6f3" transparent opacity={0.22} />
          </mesh>
          <mesh position={[0, 2.1, 0]}>
            <sphereGeometry args={[0.05, 16, 16]} />
            <meshBasicMaterial color="#c2f2f9" />
          </mesh>
        </group>
      </group>

      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 4, 5]} intensity={2.4} />
      <pointLight position={[-3, -2, 2.5]} color="#00b8d4" intensity={9} distance={12} />
    </>
  );
}

export default function CoreScene({
  animate,
  active,
  pulse,
  onReady,
}: {
  animate: boolean;
  active: boolean;
  pulse: number;
  onReady?: () => void;
}) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7.4], fov: 35 }}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      frameloop={!animate ? "demand" : active ? "always" : "never"}
      onCreated={() => onReady?.()}
      style={{ pointerEvents: "none" }}
    >
      <Core animate={animate} pulse={pulse} />
    </Canvas>
  );
}
