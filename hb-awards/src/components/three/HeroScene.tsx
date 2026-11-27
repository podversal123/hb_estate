"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, Sparkles, Float } from "@react-three/drei";
import * as THREE from "three";

/* ── materials ─────────────────────────────────────────────── */
function useMaterials() {
  return useMemo(() => {
    const gold = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#e7b65a"),
      metalness: 1,
      roughness: 0.16,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.7,
      side: THREE.DoubleSide,
    });
    const goldSoft = gold.clone();
    goldSoft.roughness = 0.32;
    goldSoft.color = new THREE.Color("#c9953f");
    const onyx = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#0b0a0c"),
      metalness: 0.5,
      roughness: 0.22,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      envMapIntensity: 1.2,
    });
    return { gold, goldSoft, onyx };
  }, []);
}

/* ── geometry ──────────────────────────────────────────────── */
function useTrophyGeometry() {
  return useMemo(() => {
    const p = (x: number, y: number) => new THREE.Vector2(x, y);
    // outer + inner wall so the cup has thickness, revolved around Y
    const profile = [
      p(0.0, 0.0), p(0.5, 0.0), p(0.52, 0.04), p(0.5, 0.09), p(0.36, 0.13), p(0.22, 0.2),
      p(0.14, 0.32), p(0.11, 0.55), p(0.1, 0.72), p(0.2, 0.78), p(0.21, 0.83), p(0.12, 0.88),
      p(0.14, 0.98), p(0.24, 1.06), p(0.46, 1.16), p(0.66, 1.33), p(0.78, 1.56), p(0.84, 1.82),
      p(0.87, 2.04), p(0.93, 2.12), p(0.95, 2.17), p(0.9, 2.18), p(0.82, 2.08), p(0.78, 1.84),
      p(0.72, 1.6), p(0.6, 1.38), p(0.42, 1.24), p(0.0, 1.2),
    ];
    const cup = new THREE.LatheGeometry(profile, 96);
    cup.computeVertexNormals();

    // 5-point star
    const shape = new THREE.Shape();
    const spikes = 5, outer = 0.42, inner = 0.18;
    for (let i = 0; i < spikes * 2; i++) {
      const r = i % 2 === 0 ? outer : inner;
      const a = (i / (spikes * 2)) * Math.PI * 2 + Math.PI / 2;
      const x = Math.cos(a) * r, y = Math.sin(a) * r;
      if (i === 0) shape.moveTo(x, y); else shape.lineTo(x, y);
    }
    shape.closePath();
    const star = new THREE.ExtrudeGeometry(shape, { depth: 0.08, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.05, bevelSegments: 4 });
    star.center();

    const handle = new THREE.TorusGeometry(0.34, 0.045, 20, 64, Math.PI * 1.05);
    return { cup, star, handle };
  }, []);
}

/* ── phone / tablet pose ───────────────────────────────────────
   Works in screen pixels so the trophy lines up with the HTML layout:
   start = centred in the top block above the title,
   end   = centre stage (40% down) and ~45% larger, above the date. */
const TROPHY_H = 4.0;   // world-units height of the model at scale 1 (base → star tip)
const TROPHY_MID = 1.18; // local y of its visual centre
const CAM_Y = 0;         // R3F aims the default camera at the origin, so world y=0 sits mid-screen
const TOP = 92;          // px: navbar height on phones (must match .hero-inner padding in Hero.tsx)
function stackedPose(raw: number, pxH: number, worldH: number) {
  const wpp = worldH / pxH; // world units per CSS pixel
  const block = Math.min(360, Math.max(220, pxH * 0.31));
  const p = Math.min(Math.max(raw / 0.9, 0), 1);
  const e = p * p * (3 - 2 * p);
  const s0 = (block * 0.92 * wpp) / TROPHY_H;
  const s1 = s0 * 1.45;
  const s = s0 + (s1 - s0) * e;
  const cy = TOP + block / 2 + (pxH * 0.33 - (TOP + block / 2)) * e; // centre, px from top
  const y = CAM_Y + (pxH / 2 - cy) * wpp - TROPHY_MID * s - Math.max(raw - 0.9, 0) * 2.4;
  return { y, s, centerY: y + TROPHY_MID * s };
}

/* ── trophy ────────────────────────────────────────────────── */
function Trophy({ stacked }: { stacked: boolean }) {
  const group = useRef<THREE.Group>(null);
  const starRef = useRef<THREE.Mesh>(null);
  const ring = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  const { gold, goldSoft, onyx } = useMaterials();
  const { cup, star, handle } = useTrophyGeometry();
  const { viewport } = useThree();

  // desktop: trophy sits on the right of the banner; phone/tablet: centred in its own block
  const wide = !stacked;
  const x = wide ? Math.min(viewport.width * 0.24, 3.1) : 0;
  const scale = 0.74;
  const y = -0.35;

  const outer = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const raw = window.scrollY / window.innerHeight;
    // desktop: hero is pinned for ~0.9 screens — trophy glides to centre stage and grows
    const p = Math.min(Math.max(raw / 0.9, 0), 1);
    const ease = p * p * (3 - 2 * p);
    if (outer.current) {
      const sp = wide ? null : stackedPose(raw, state.size.height, state.viewport.height);
      const tx = wide ? THREE.MathUtils.lerp(x, 0, ease) : 0;
      const ts = sp ? sp.s : scale * (1 - ease * 0.2);
      const ty = sp ? sp.y : y + ease * 1.25 - Math.max(raw - 0.9, 0) * 2.2;
      outer.current.position.x = THREE.MathUtils.damp(outer.current.position.x, tx, 3.2, delta);
      outer.current.position.y = THREE.MathUtils.damp(outer.current.position.y, ty, 3.2, delta);
      const sc = THREE.MathUtils.damp(outer.current.scale.x, ts, 3.2, delta);
      outer.current.scale.setScalar(sc);
    }
    if (group.current) {
      const spin = ease * Math.PI * 2; // one full turn across the pin
      const targetRotY = t * 0.3 + spin + (wide ? state.pointer.x * 0.3 : 0);
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, targetRotY, 2.6, delta);
      group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, wide ? -state.pointer.y * 0.1 : 0, 2.6, delta);
    }
    if (starRef.current) starRef.current.rotation.y = t * 1.2;
    if (ring.current) { ring.current.rotation.z = t * 0.25; ring.current.rotation.x = Math.PI / 2 + Math.sin(t * 0.4) * 0.12; }
    if (ring2.current) { ring2.current.rotation.z = -t * 0.18; ring2.current.rotation.y = Math.sin(t * 0.3) * 0.25; }
  });

  return (
    <group ref={outer} position={[x, y - 0.6, 0]} scale={0.001}>
      <group ref={group}>
        <Float speed={1.2} rotationIntensity={0.1} floatIntensity={0.25}>
          {/* plinth */}
          <mesh material={onyx} position={[0, -0.32, 0]}>
            <cylinderGeometry args={[0.72, 0.82, 0.5, 64]} />
          </mesh>
          <mesh material={gold} position={[0, -0.06, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.72, 0.025, 16, 96]} />
          </mesh>
          <mesh material={gold} position={[0, -0.58, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.82, 0.025, 16, 96]} />
          </mesh>
          <mesh material={onyx} position={[0, -0.72, 0]}>
            <cylinderGeometry args={[0.95, 1.0, 0.24, 64]} />
          </mesh>
          {/* plaque */}
          <mesh material={goldSoft} position={[0, -0.32, 0.79]} rotation={[-0.2, 0, 0]}>
            <boxGeometry args={[0.6, 0.18, 0.02]} />
          </mesh>

          {/* cup */}
          <mesh geometry={cup} material={gold} />
          <mesh geometry={handle} material={gold} position={[-0.8, 1.62, 0]} rotation={[0, 0, Math.PI / 2 + 0.05]} />
          <mesh geometry={handle} material={gold} position={[0.8, 1.62, 0]} rotation={[0, 0, -Math.PI / 2 - 0.05]} />

          {/* star crown */}
          <mesh geometry={star} material={gold} position={[0, 2.78, 0]} ref={starRef} />
          <mesh material={gold} position={[0, 2.32, 0]}>
            <cylinderGeometry args={[0.03, 0.05, 0.34, 16]} />
          </mesh>
        </Float>
      </group>

      {/* orbit rings */}
      <mesh ref={ring} position={[0, 1.15, 0]} material={goldSoft}>
        <torusGeometry args={[2.05, 0.008, 8, 200]} />
      </mesh>
      <mesh ref={ring2} position={[0, 1.15, 0]} rotation={[Math.PI / 2.4, 0, 0]} material={goldSoft}>
        <torusGeometry args={[2.45, 0.005, 8, 200]} />
      </mesh>
    </group>
  );
}

/* ── soft halo behind trophy ───────────────────────────────── */
function Halo({ stacked }: { stacked: boolean }) {
  const { viewport } = useThree();
  const wide = !stacked;
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const g = c.getContext("2d")!;
    const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    grd.addColorStop(0, "rgba(255,214,140,0.55)");
    grd.addColorStop(0.35, "rgba(214,160,67,0.18)");
    grd.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = grd;
    g.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(c);
  }, []);
  const x = wide ? Math.min(viewport.width * 0.24, 3.1) : 0;
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    if (!ref.current) return;
    const raw = window.scrollY / window.innerHeight;
    if (!wide) {
      const sp = stackedPose(raw, state.size.height, state.viewport.height);
      ref.current.position.y = THREE.MathUtils.damp(ref.current.position.y, sp.centerY, 3.2, delta);
      return;
    }
    const p = Math.min(Math.max(raw / 0.9, 0), 1);
    ref.current.position.x = THREE.MathUtils.damp(ref.current.position.x, THREE.MathUtils.lerp(x, 0, p * p * (3 - 2 * p)), 5, delta);
  });
  return (
    <mesh ref={ref} position={[x, wide ? 0.9 : 0, -2]}>
      <planeGeometry args={[wide ? 9 : 7, wide ? 9 : 7]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
    </mesh>
  );
}

/** Tells the page loader the trophy has rendered a few real frames. */
function ReadySignal() {
  const frames = useRef(0);
  useFrame(() => {
    frames.current += 1;
    if (frames.current === 3) {
      (window as unknown as { __heroReady?: boolean }).__heroReady = true;
      window.dispatchEvent(new Event("hero-ready"));
    }
  });
  return null;
}

function Rig({ stacked }: { stacked: boolean }) {
  useFrame((state, delta) => {
    if (stacked) return;
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, state.pointer.x * 0.35, 1.6, delta);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, 0.6 + state.pointer.y * 0.2, 1.6, delta);
    state.camera.lookAt(0, 0.6, 0);
  });
  return null;
}

export default function HeroScene() {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [mobile, setMobile] = useState(false);
  const [stacked, setStacked] = useState(false);

  useEffect(() => {
    setMobile(window.matchMedia("(max-width: 767px)").matches);
    const mq = window.matchMedia("(max-width: 1023px)");
    const on = () => setStacked(mq.matches);
    on(); mq.addEventListener("change", on);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    if (wrap.current) io.observe(wrap.current);
    return () => { io.disconnect(); mq.removeEventListener("change", on); };
  }, []);

  return (
    <div ref={wrap} style={{ position: "absolute", inset: 0 }}>
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={mobile ? [1, 1.5] : [1, 2]}
        camera={{ position: [0, 0.6, 7.2], fov: 35 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.15} />
        <spotLight position={[3, 8, 4]} angle={0.35} penumbra={1} intensity={60} color="#ffe3a8" />
        <pointLight position={[-4, 2, -2]} intensity={18} color="#d6a043" />
        <Environment resolution={256} frames={1}>
          <Lightformer form="rect" intensity={5} color="#fff1cf" position={[0, 5, -6]} scale={[12, 2, 1]} />
          <Lightformer form="rect" intensity={2.5} color="#ffd48a" position={[-6, 1, -1]} rotation-y={Math.PI / 2} scale={[20, 1.2, 1]} />
          <Lightformer form="rect" intensity={2.5} color="#ffd48a" position={[6, 1, -1]} rotation-y={-Math.PI / 2} scale={[20, 1.2, 1]} />
          <Lightformer form="ring" intensity={4} color="#fff" position={[0, 1, 6]} scale={3} />
          <Lightformer form="rect" intensity={1.2} color="#ffb84d" position={[0, -4, 0]} rotation-x={-Math.PI / 2} scale={[10, 10, 1]} />
        </Environment>

        <Halo stacked={stacked} />
        <Trophy stacked={stacked} />
        <Sparkles count={mobile ? 40 : 140} scale={[12, 7, 6]} size={mobile ? 2.2 : 3} speed={0.3} opacity={0.85} color="#f5c96a" />
        {!mobile && <Sparkles count={40} scale={[14, 8, 4]} size={7} speed={0.12} opacity={0.3} color="#ffdf9e" />}
        <Rig stacked={stacked} />
        <ReadySignal />
      </Canvas>
    </div>
  );
}
