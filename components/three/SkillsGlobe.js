"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Billboard, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

/** Draws a pill-shaped label onto a canvas texture (no DOM overlays / extra React roots). */
function pillTexture(name) {
  const w = 512;
  const h = 96;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const x = c.getContext("2d");
  x.font = "600 40px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
  const tw = Math.min(w - 8, x.measureText(name).width + 56);
  const left = (w - tw) / 2;
  x.beginPath();
  x.roundRect(left, 12, tw, h - 24, (h - 24) / 2);
  x.fillStyle = "rgba(16, 17, 16, 0.78)";
  x.fill();
  x.lineWidth = 3;
  x.strokeStyle = "rgba(198, 243, 107, 0.4)";
  x.stroke();
  x.textAlign = "center";
  x.textBaseline = "middle";
  x.fillStyle = "#e9f0e4";
  x.fillText(name, w / 2, h / 2 + 2);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function Label({ name, pos }) {
  const mat = useRef();
  const holder = useRef();
  const world = useMemo(() => new THREE.Vector3(), []);
  const [tex] = useState(() => pillTexture(name));

  useFrame(() => {
    if (!holder.current || !mat.current) return;
    holder.current.getWorldPosition(world);
    // Fade labels on the far side of the globe.
    const t = THREE.MathUtils.clamp((world.z + 2.2) / 4.4, 0, 1);
    mat.current.opacity = 0.12 + t * 0.88;
  });

  return (
    <group ref={holder} position={pos}>
      <mesh>
        <sphereGeometry args={[0.05, 12, 12]} />
        <meshBasicMaterial color="#c6f36b" />
      </mesh>
      <Billboard>
        <mesh>
          <planeGeometry args={[1.95, 0.37]} />
          <meshBasicMaterial ref={mat} map={tex} transparent toneMapped={false} depthWrite={false} />
        </mesh>
      </Billboard>
    </group>
  );
}

function Globe({ names }) {
  const group = useRef();
  const points = useMemo(
    () =>
      names.map((name, i) => {
        const phi = Math.acos(1 - (2 * (i + 0.5)) / names.length);
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;
        return {
          name,
          pos: new THREE.Vector3(
            Math.cos(theta) * Math.sin(phi),
            Math.cos(phi),
            Math.sin(theta) * Math.sin(phi)
          ).multiplyScalar(2.2),
        };
      }),
    [names]
  );
  useFrame((_, dt) => {
    group.current.rotation.y += dt * 0.15;
  });
  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[2.2, 2]} />
        <meshBasicMaterial color="#c6f36b" wireframe transparent opacity={0.12} />
      </mesh>
      {points.map((p) => (
        <Label key={p.name} name={p.name} pos={p.pos} />
      ))}
    </group>
  );
}

export default function SkillsGlobe({ names, active = true }) {
  return (
    <Canvas camera={{ position: [0, 0, 6.5], fov: 45 }} dpr={[1, 1.5]} frameloop={active ? "always" : "never"} gl={{ alpha: true }}>
      <Globe names={names} />
      <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.6} />
    </Canvas>
  );
}
