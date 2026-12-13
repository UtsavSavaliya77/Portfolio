"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const COUNT = 7000;
export const SHAPE_COUNT = 8;
const MORPH_SECONDS = 2.1;

// Seeded PRNG so geometry generation is deterministic.
function mulberry32(seed) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function rotX(x, y, z, a) {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return [x, y * c - z * s, y * s + z * c];
}

function buildShapes() {
  const rnd = mulberry32(7);
  const shapes = Array.from({ length: SHAPE_COUNT }, () => new Float32Array(COUNT * 3));
  const rand = new Float32Array(COUNT);
  const golden = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < COUNT; i++) {
    rand[i] = rnd();

    // 0 · Sphere (Fibonacci)
    {
      const y = 1 - (i / (COUNT - 1)) * 2;
      const rr = Math.sqrt(1 - y * y);
      const th = golden * i;
      shapes[0].set([Math.cos(th) * rr * 2.1, y * 2.1, Math.sin(th) * rr * 2.1], i * 3);
    }

    // 1 · Torus
    {
      const u = rnd() * Math.PI * 2;
      const v = rnd() * Math.PI * 2;
      const R = 1.55;
      const r = 0.62;
      shapes[1].set(
        [(R + r * Math.cos(v)) * Math.cos(u), r * Math.sin(v) * 1.15, (R + r * Math.cos(v)) * Math.sin(u)],
        i * 3
      );
    }

    // 2 · Cube surface
    {
      const face = Math.floor(rnd() * 6);
      const a = (rnd() - 0.5) * 3.2;
      const b = (rnd() - 0.5) * 3.2;
      const h = 1.6 * (face % 2 === 0 ? 1 : -1);
      const axis = Math.floor(face / 2);
      const c = [0, 0, 0];
      c[axis] = h;
      c[(axis + 1) % 3] = a;
      c[(axis + 2) % 3] = b;
      shapes[2].set(c, i * 3);
    }

    // 3 · Torus knot
    {
      const t = rnd() * Math.PI * 2;
      const kr = 1.1 + 0.45 * Math.cos(3 * t);
      const kx = kr * Math.cos(2 * t);
      const ky = kr * Math.sin(2 * t);
      const kz = 0.55 * Math.sin(3 * t) * 1.6;
      const ang = rnd() * Math.PI * 2;
      const rad = Math.sqrt(rnd()) * 0.22;
      shapes[3].set([kx * 1.35 + Math.cos(ang) * rad, ky * 1.35 + Math.sin(ang) * rad, kz + (rnd() - 0.5) * 0.3], i * 3);
    }

    // 4 · Galaxy (three spiral arms, tilted)
    {
      const arm = Math.floor(rnd() * 3);
      const r = Math.pow(rnd(), 0.65) * 2.7;
      const ang = arm * ((Math.PI * 2) / 3) + r * 1.25 + (rnd() - 0.5) * 0.55 * (0.4 + r * 0.3);
      const y = (rnd() - 0.5) * 0.3 * (1 - r / 3);
      const [x2, y2, z2] = rotX(Math.cos(ang) * r, y, Math.sin(ang) * r, 0.95);
      shapes[4].set([x2, y2, z2], i * 3);
    }

    // 5 · DNA double helix (with rungs)
    {
      const tau = rnd() * 2 - 1;
      const yy = tau * 2.5;
      const ang = tau * Math.PI * 3.2;
      const rad = 1.05;
      if (rnd() < 0.2) {
        // rung between the two strands
        const s = rnd();
        const x1 = Math.cos(ang) * rad;
        const z1 = Math.sin(ang) * rad;
        const x2 = Math.cos(ang + Math.PI) * rad;
        const z2 = Math.sin(ang + Math.PI) * rad;
        shapes[5].set([x1 + (x2 - x1) * s, yy, z1 + (z2 - z1) * s], i * 3);
      } else {
        const strand = rnd() < 0.5 ? 0 : Math.PI;
        const j = 0.09;
        shapes[5].set(
          [Math.cos(ang + strand) * rad + (rnd() - 0.5) * j, yy + (rnd() - 0.5) * j, Math.sin(ang + strand) * rad + (rnd() - 0.5) * j],
          i * 3
        );
      }
    }

    // 6 · Heart
    {
      const t = rnd() * Math.PI * 2;
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
      const edge = rnd() < 0.5;
      const k = edge ? 1 : Math.sqrt(rnd());
      const depth = (rnd() - 0.5) * (edge ? 0.5 : 1.1) * (1.1 - k * 0.5);
      shapes[6].set([hx * 0.135 * k, (hy + 2.5) * 0.135 * k, depth * 1.4], i * 3);
    }

    // 7 · Wave sheet (tilted)
    {
      const x = (rnd() - 0.5) * 5.2;
      const z = (rnd() - 0.5) * 5.2;
      const y = 0.55 * Math.sin(x * 1.5) * Math.cos(z * 1.5) + 0.12 * Math.sin(x * 4 + z * 3);
      const [x2, y2, z2] = rotX(x, y, z, 0.85);
      shapes[7].set([x2, y2, z2], i * 3);
    }
  }
  return { shapes, rand };
}

const VERT = /* glsl */ `
  attribute vec3 aTo; attribute float aRand;
  uniform float uMix; uniform float uTime; uniform float uSize; uniform float uPixel;
  varying float vGlow; varying float vRand;
  void main() {
    // Each particle leaves and arrives at a slightly different time.
    float t = clamp((uMix - aRand * 0.35) / 0.65, 0.0, 1.0);
    t = t * t * (3.0 - 2.0 * t);
    vec3 p = mix(position, aTo, t);
    float arc = sin(t * 3.14159265);
    float ang = arc * (aRand - 0.5) * 4.0;
    float c = cos(ang); float s = sin(ang);
    p.xz = mat2(c, -s, s, c) * p.xz;
    vec3 dir = normalize(p + 0.0001);
    p += dir * arc * (0.4 + aRand * 1.2);
    p += dir * sin(uTime * 1.2 + aRand * 6.2831) * 0.045;
    vGlow = arc; vRand = aRand;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPixel * (1.0 + arc * 0.9) * (7.0 / -mv.z);
  }
`;

const FRAG = /* glsl */ `
  uniform vec3 uColA; uniform vec3 uColB;
  varying float vGlow; varying float vRand;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.0, d);
    vec3 col = mix(uColA, uColB, vRand);
    col = mix(col, vec3(1.0, 1.0, 0.82), vGlow * 0.85);
    gl_FragColor = vec4(col, a * (0.6 + vGlow * 0.4));
  }
`;

/** Particle system built outside React so GPU state can be mutated freely. */
function createSystem() {
  const { shapes, rand } = buildShapes();
  const from = new Float32Array(shapes[0]);
  const to = new Float32Array(shapes[0]);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(from, 3));
  geometry.setAttribute("aTo", new THREE.BufferAttribute(to, 3));
  geometry.setAttribute("aRand", new THREE.BufferAttribute(rand, 1));

  const material = new THREE.ShaderMaterial({
    vertexShader: VERT,
    fragmentShader: FRAG,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uMix: { value: 1 },
      uTime: { value: 0 },
      uSize: { value: 2.6 },
      uPixel: { value: 1 },
      uColA: { value: new THREE.Color("#c6f36b") },
      uColB: { value: new THREE.Color("#4ade80") },
    },
  });

  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;

  const state = { yaw: 0, vel: 0, down: false, shape: 0 };

  // Bake the current (partly morphed) positions into `from`, then aim at a new shape.
  const retarget = (idx) => {
    const mix = material.uniforms.uMix.value;
    for (let i = 0; i < COUNT; i++) {
      let t = Math.min(1, Math.max(0, (mix - rand[i] * 0.35) / 0.65));
      t = t * t * (3 - 2 * t);
      for (let k = 0; k < 3; k++) {
        const j = i * 3 + k;
        from[j] = from[j] + (to[j] - from[j]) * t;
      }
    }
    to.set(shapes[idx]);
    geometry.attributes.position.needsUpdate = true;
    geometry.attributes.aTo.needsUpdate = true;
    material.uniforms.uMix.value = 0;
  };

  const update = (frame, dt, shape) => {
    const u = material.uniforms;
    u.uTime.value = frame.clock.elapsedTime;
    u.uPixel.value = frame.viewport.dpr;

    if (shape !== state.shape) {
      state.shape = shape;
      retarget(shape);
    }
    u.uMix.value = Math.min(1, u.uMix.value + dt / MORPH_SECONDS);

    // Idle spin + drag inertia.
    state.yaw += dt * 0.12 + state.vel;
    state.vel *= 0.94;
    points.rotation.y = state.yaw;
    points.rotation.x = Math.sin(frame.clock.elapsedTime * 0.25) * 0.18;
  };

  return { points, geometry, material, state, update };
}

function Field({ shape, onNext }) {
  const { gl } = useThree();
  const [sys] = useState(createSystem);
  const props = useRef({ shape });

  useEffect(() => {
    props.current = { shape };
  }, [shape]);

  useEffect(() => {
    const el = gl.domElement;
    const s = sys.state;
    let sx = 0;
    let sy = 0;
    let lx = 0;
    const down = (e) => {
      s.down = true;
      sx = lx = e.clientX;
      sy = e.clientY;
    };
    const move = (e) => {
      if (!s.down) return;
      s.vel += (e.clientX - lx) * 0.0016;
      lx = e.clientX;
    };
    const up = (e) => {
      if (!s.down) return;
      s.down = false;
      if (Math.hypot(e.clientX - sx, e.clientY - sy) < 6) onNext();
    };
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      sys.geometry.dispose();
      sys.material.dispose();
    };
  }, [gl, sys, onNext]);

  useFrame((frame, dt) => {
    sys.update(frame, Math.min(dt, 0.05), props.current.shape);
  });

  return <primitive object={sys.points} />;
}

export default function ParticleScene({ shape, onNext, running = true }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 7.2], fov: 45 }}
      dpr={[1, 2]}
      frameloop={running ? "always" : "never"}
      gl={{ antialias: false, alpha: true }}
    >
      <Field shape={shape} onNext={onNext} />
    </Canvas>
  );
}
