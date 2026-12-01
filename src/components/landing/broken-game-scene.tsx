"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { Group, Mesh } from "three";

// ---------------------------------------------------------------------------
// The Broken Game — a tiny interactive 3D demo for section 2.
// Click the coin -> the mini wau flies to it -> score stays 0 (bug!).
// After "fix", the same click scores 1. All driven by props from the page.
// ---------------------------------------------------------------------------

const BRAND = {
  navy: "#191936",
  lavender: "#A78BFA",
  orange: "#FFB86B",
};

type DemoPhase = "ready" | "collecting" | "bug-shown" | "fixed" | "scored";

function MiniWau({ phase }: { phase: DemoPhase }) {
  const group = useRef<Group>(null);
  const target = useRef(new THREE.Vector3(0, 0.2, 0));

  useFrame(({ clock }, delta) => {
    if (!group.current) return;
    const t = clock.getElapsedTime();
    // Fly toward the coin while collecting; hover home otherwise.
    target.current.set(
      phase === "collecting" ? 1.15 : 0,
      phase === "collecting" ? 0.45 : 0.2 + Math.sin(t * 1.2) * 0.08,
      0
    );
    group.current.position.lerp(target.current, delta * 3.5);
    group.current.rotation.z = Math.sin(t * 1.5) * 0.1;
    group.current.rotation.y = phase === "collecting" ? -0.3 : 0;
  });

  return (
    <group ref={group} scale={0.85}>
      <mesh>
        <coneGeometry args={[0.02, 0.02, 3]} />
        <meshBasicMaterial visible={false} />
      </mesh>
      <group>
        {/* Sail: diamond */}
        <mesh>
          <shapeGeometry
            args={useMemo(() => {
              const s = new THREE.Shape();
              s.moveTo(0, 0.55);
              s.lineTo(0.42, 0.12);
              s.lineTo(0, -0.6);
              s.lineTo(-0.42, 0.12);
              s.closePath();
              return [s];
            }, [])}
          />
          <meshStandardMaterial color={BRAND.lavender} side={THREE.DoubleSide} roughness={0.5} />
        </mesh>
        {/* Orange crest */}
        <mesh position={[0, 0.28, 0.01]}>
          <shapeGeometry
            args={useMemo(() => {
              const s = new THREE.Shape();
              s.moveTo(-0.22, 0.34);
              s.quadraticCurveTo(0, 0.62, 0.22, 0.34);
              s.quadraticCurveTo(0, 0.48, -0.22, 0.34);
              return [s];
            }, [])}
          />
          <meshStandardMaterial color={BRAND.orange} side={THREE.DoubleSide} roughness={0.45} />
        </mesh>
        {/* Face */}
        <mesh position={[-0.06, 0.16, 0.02]}>
          <circleGeometry args={[0.022, 8]} />
          <meshStandardMaterial color={BRAND.navy} />
        </mesh>
        <mesh position={[0.06, 0.16, 0.02]}>
          <circleGeometry args={[0.022, 8]} />
          <meshStandardMaterial color={BRAND.navy} />
        </mesh>
        {/* Tail */}
        {Array.from({ length: 4 }).map((_, i) => (
          <mesh key={i} position={[0, -0.62 - i * 0.12, 0]}>
            <boxGeometry args={[0.2 - i * 0.02, 0.07, 0.01]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? BRAND.orange : "#F1ECFF"}
              side={THREE.DoubleSide}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function DemoCoin({
  collected,
  onClick,
}: {
  collected: boolean;
  onClick: () => void;
}) {
  const mesh = useRef<Mesh>(null);
  useFrame(({ clock }) => {
    if (mesh.current) {
      mesh.current.rotation.y = clock.getElapsedTime() * 2;
    }
  });
  return (
    <group position={[1.45, 0.5, 0]} onClick={onClick}>
      {/* Generous invisible hit area for easy tapping */}
      <mesh onClick={onClick}>
        <sphereGeometry args={[0.55, 8, 8]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      <mesh ref={mesh} visible={!collected}>
        <cylinderGeometry args={[0.22, 0.22, 0.06, 20]} />
        <meshStandardMaterial
          color={BRAND.orange}
          metalness={0.6}
          roughness={0.25}
          emissive="#7a4f18"
          emissiveIntensity={0.2}
        />
      </mesh>
      {!collected && (
        <mesh>
          <sphereGeometry args={[0.3, 10, 10]} />
          <meshBasicMaterial color={BRAND.orange} transparent opacity={0.18} />
        </mesh>
      )}
    </group>
  );
}

export type { DemoPhase };

export default function BrokenGameScene({
  phase,
  onCoinClick,
}: {
  phase: DemoPhase;
  onCoinClick: () => void;
}) {
  const coinCollected = phase === "collecting" || phase === "bug-shown" || phase === "scored";
  return (
    <Canvas
      camera={{ position: [0, 0.2, 4.2], fov: 40 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.95} />
      <directionalLight position={[3, 5, 3]} intensity={1.1} />
      <MiniWau phase={phase} />
      <DemoCoin collected={coinCollected} onClick={onCoinClick} />
    </Canvas>
  );
}
