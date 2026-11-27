"use client";

import {
  motion, useScroll, useTransform, useSpring, useVelocity, useAnimationFrame, useMotionValue,
  type MotionValue,
} from "framer-motion";
import { useRef, type ReactNode, type CSSProperties } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

/* ── Headline: letters rise out of a mask, one after another ── */
export function CharReveal({ text, className, delay = 0, stagger = 0.03 }: {
  text: string; className?: string; delay?: number; stagger?: number;
}) {
  const words = text.split(" ");
  let n = 0;
  // The trigger sits on the visible wrapper: the letters themselves start
  // clipped inside their masks, so they can never report "in view" on their own.
  return (
    <motion.span aria-label={text} style={{ display: "inline" }} initial="hide" whileInView="show" viewport={{ once: true, margin: "0px 0px -8% 0px" }}>
      {words.map((w, wi) => (
        <span key={wi} aria-hidden style={{ display: "inline-block", whiteSpace: "nowrap", overflow: "hidden", verticalAlign: "top", paddingBottom: "0.06em", marginBottom: "-0.06em" }}>
          {w.split("").map((c) => {
            const i = n++;
            return (
              <motion.span
                key={i}
                className={className}
                style={{ display: "inline-block" }}
                variants={{ hide: { y: "110%" }, show: { y: "0%" } }}
                transition={{ duration: 0.9, delay: delay + i * stagger, ease: EASE }}
              >
                {c}
              </motion.span>
            );
          })}
          {wi < words.length - 1 && <span style={{ display: "inline-block" }}>&nbsp;</span>}
        </span>
      ))}
    </motion.span>
  );
}

/* ── Statement: words light up gold as you scroll through ───── */
function Word({ children, range, progress }: { children: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const color = useTransform(progress, range, ["#efe7d6", "#f0cb75"]);
  const y = useTransform(progress, range, [8, 0]);
  return (
    <motion.span style={{ opacity, color, y, display: "inline-block", marginRight: "0.26em" }}>{children}</motion.span>
  );
}
export function ScrollWords({ text, className, style }: { text: string; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className} style={style} aria-label={text}>
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>
      ))}
    </p>
  );
}

/* ── Parallax wrapper ───────────────────────────────────────── */
export function Parallax({ children, speed = 80, className, style }: { children: ReactNode; speed?: number; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed]);
  return <motion.div ref={ref} className={className} style={{ ...style, y }}>{children}</motion.div>;
}

/* ── Curtain image reveal: clip opens + image settles ───────── */
export function ClipReveal({ children, className, style, from = "bottom" }: { children: ReactNode; className?: string; style?: CSSProperties; from?: "bottom" | "left" | "center" }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 95%", "start 35%"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const clip = useTransform(p, [0, 1],
    from === "left" ? ["inset(0% 100% 0% 0% round 28px)", "inset(0% 0% 0% 0% round 28px)"]
      : from === "center" ? ["inset(30% 30% 30% 30% round 200px)", "inset(0% 0% 0% 0% round 28px)"]
      : ["inset(100% 0% 0% 0% round 28px)", "inset(0% 0% 0% 0% round 28px)"]);
  const scale = useTransform(p, [0, 1], [1.35, 1]);
  return (
    <motion.div ref={ref} className={className} style={{ ...style, clipPath: clip, WebkitClipPath: clip, overflow: "hidden" }}>
      <motion.div style={{ scale, width: "100%", height: "100%", position: "relative" }}>{children}</motion.div>
    </motion.div>
  );
}

/* ── Marquee that speeds up / reverses with scroll velocity ─── */
function wrap(min: number, max: number, v: number) {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
}
export function VelocityMarquee({ children, baseVelocity = 3, className }: { children: ReactNode; baseVelocity?: number; className?: string }) {
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useVelocity(scrollY);
  const smooth = useSpring(vel, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [-1500, 0, 1500], [-5, 0, 5], { clamp: false });
  const skew = useTransform(smooth, [-2500, 0, 2500], [8, 0, -8]);
  const dir = useRef(1);
  const xp = useTransform(x, (v) => `${wrap(-25, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    let move = dir.current * baseVelocity * (delta / 1000);
    const f = factor.get();
    if (f < 0) dir.current = -1; else if (f > 0) dir.current = 1;
    move += dir.current * move * Math.abs(f);
    x.set(x.get() + move);
  });

  return (
    <div className={className} style={{ overflow: "hidden", whiteSpace: "nowrap", display: "flex" }}>
      <motion.div style={{ x: xp, skewX: skew, display: "flex", flexWrap: "nowrap" }}>
        {[0, 1, 2, 3].map((k) => <span key={k} aria-hidden={k > 0} style={{ display: "flex", flexShrink: 0 }}>{children}</span>)}
      </motion.div>
    </div>
  );
}

/* ── Magnetic hover (mouse only) ────────────────────────────── */
export function Magnetic({ children, strength = 0.35 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useSpring(0, { stiffness: 200, damping: 15, mass: 0.3 });
  const y = useSpring(0, { stiffness: 200, damping: 15, mass: 0.3 });
  return (
    <motion.span
      ref={ref}
      style={{ x, y, display: "inline-flex" }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </motion.span>
  );
}

/* ── Tilts up from the floor into place as it scrolls in ─────── */
export function ScrollTilt({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center 60%"] });
  const p = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.4 });
  const rotateX = useTransform(p, [0, 1], [38, 0]);
  const scale = useTransform(p, [0, 1], [0.86, 1]);
  const opacity = useTransform(p, [0, 0.5], [0, 1]);
  return (
    <div ref={ref} style={{ perspective: 1400 }}>
      <motion.div className={className} style={{ ...style, rotateX, scale, opacity, transformOrigin: "50% 100%" }}>{children}</motion.div>
    </div>
  );
}

/* ── 3D scroll entrance ──────────────────────────────────────
   The element swings in from a 3D angle and straightens out as it
   scrolls into place. Tied to scroll position (scrubbed + springed). */
export function Scroll3D({
  children, className, style, rx = 0, ry = 0, rz = 0, y = 80, scaleFrom = 0.9, origin = "50% 50%", end = "center 62%",
}: {
  children: ReactNode; className?: string; style?: CSSProperties;
  rx?: number; ry?: number; rz?: number; y?: number; scaleFrom?: number; origin?: string; end?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", end as "center center"] });
  const p = useSpring(scrollYProgress, { stiffness: 110, damping: 24, mass: 0.35 });
  const rotateX = useTransform(p, [0, 1], [rx, 0]);
  const rotateY = useTransform(p, [0, 1], [ry, 0]);
  const rotateZ = useTransform(p, [0, 1], [rz, 0]);
  const ty = useTransform(p, [0, 1], [y, 0]);
  const scale = useTransform(p, [0, 1], [scaleFrom, 1]);
  const opacity = useTransform(p, [0, 0.3], [0, 1]);
  return (
    <div ref={ref} className={className} style={{ ...style, perspective: 1200 }}>
      <motion.div style={{ rotateX, rotateY, rotateZ, y: ty, scale, opacity, transformOrigin: origin, height: "100%" }}>{children}</motion.div>
    </div>
  );
}
