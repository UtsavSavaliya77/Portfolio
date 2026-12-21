"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const COUNT = 46;
const SPACING = 1.5;
const COLORS = ["#ffb454", "#f59e0b", "#ffc57a", "#4ade80"];

// Deterministic pseudo-random so render stays pure.
const rnd = (i, k) => {
  const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** Scroll-driven fly-through: shapes line a tunnel, the camera travels down it. */
function Tunnel() {
  const group = useRef();
  const data = useMemo(
    () =>
      Array.from({ length: COUNT }, (_, i) => {
        const side = i % 2 === 0 ? 1 : -1;
        return {
          pos: [side * (8.8 + rnd(i, 1) * 4), (rnd(i, 2) - 0.5) * 9, -i * SPACING - 2],
          rot: [rnd(i, 3) * 3, rnd(i, 4) * 3, 0],
          s: 0.35 + rnd(i, 5) * 0.7,
          kind: i % 4,
          speed: 0.12 + rnd(i, 6) * 0.3,
          color: COLORS[i % COLORS.length],
          solid: i % 5 === 0,
        };
      }),
    []
  );

  useFrame((state, dt) => {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const p = Math.min(1, Math.max(0, window.scrollY / max));
    const cam = state.camera;
    const targetZ = 4 - p * (COUNT * SPACING - 8);
    cam.position.z = THREE.MathUtils.lerp(cam.position.z, targetZ, 0.07);
    cam.position.x = THREE.MathUtils.lerp(cam.position.x, state.pointer.x * 0.9 + Math.sin(p * 9) * 0.8, 0.05);
    cam.position.y = THREE.MathUtils.lerp(cam.position.y, state.pointer.y * 0.5 + Math.cos(p * 7) * 0.4, 0.05);
    cam.rotation.z = THREE.MathUtils.lerp(cam.rotation.z, Math.sin(p * 6) * 0.08, 0.05);
    group.current.children.forEach((m, i) => {
      m.rotation.x += dt * data[i].speed;
      m.rotation.y += dt * data[i].speed * 0.7;
    });
  });

  return (
    <group ref={group}>
      {data.map((d, i) => (
        <mesh key={i} position={d.pos} rotation={d.rot} scale={d.s}>
          {d.kind === 0 ? (
            <icosahedronGeometry args={[1, 0]} />
          ) : d.kind === 1 ? (
            <octahedronGeometry args={[1, 0]} />
          ) : d.kind === 2 ? (
            <torusGeometry args={[1, 0.28, 10, 28]} />
          ) : (
            <boxGeometry args={[1.3, 1.3, 1.3]} />
          )}
          {d.solid ? (
            <meshStandardMaterial color={d.color} emissive={d.color} emissiveIntensity={0.5} metalness={0.6} roughness={0.3} />
          ) : (
            <meshBasicMaterial color={d.color} wireframe transparent opacity={0.55} />
          )}
        </mesh>
      ))}
    </group>
  );
}

export default function BackgroundScene() {
  return (
    <Canvas camera={{ position: [0, 0, 4], fov: 60 }} dpr={1} gl={{ alpha: true, antialias: false }}>
      <fog attach="fog" args={["#0f0e0c", 6, 26]} />
      <ambientLight intensity={0.6} />
      <pointLight position={[0, 2, 2]} intensity={25} color="#f59e0b" />
      <Tunnel />
    </Canvas>
  );
}
