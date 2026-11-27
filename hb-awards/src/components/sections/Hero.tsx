"use client";

import dynamic from "next/dynamic";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { EVENT, whatsappLink } from "@/data/event";
import { Countdown } from "../ui/Countdown";
import { Icon } from "../Icons";
import { Magnetic } from "../motion/Motion";

const HeroScene = dynamic(() => import("../three/HeroScene"), { ssr: false });

const ease = [0.22, 1, 0.36, 1] as const;
const LOADER_DELAY = 0.1; // counted from the moment the intro loader lifts

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  // progress across the whole pinned run (desktop) / hero height (mobile)
  const [desk, setDesk] = useState(false);
  // hero copy animates in only once the loader has lifted
  const [go, setGo] = useState(false);
  useEffect(() => {
    if ((window as unknown as { __introDone?: boolean }).__introDone) { setGo(true); return; }
    const on = () => setGo(true);
    window.addEventListener("intro-done", on);
    return () => window.removeEventListener("intro-done", on);
  }, []);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setDesk(mq.matches);
    on(); mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  // the hero is pinned on every screen size; p runs 0 → 1 across the pinned scroll
  const { scrollYProgress: pinned } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(pinned, { stiffness: 140, damping: 30, mass: 0.3 });

  // On short phones the banner can be taller than the screen: stick it so its
  // bottom (buttons) stays reachable, i.e. top = min(0, screen − banner).
  const sticky = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = sticky.current;
    if (!el) return;
    const fit = () => el.style.setProperty("--hero-top", `${Math.min(0, window.innerHeight - el.offsetHeight)}px`);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    addEventListener("resize", fit);
    return () => { ro.disconnect(); removeEventListener("resize", fit); };
  }, []);

  // title lines peel away at different speeds
  const l1y = useTransform(p, [0, 0.55], ["0%", "-140%"]);
  const l2y = useTransform(p, [0, 0.55], ["0%", "-90%"]);
  const l3y = useTransform(p, [0, 0.55], ["0%", "-50%"]);
  const titleOpacity = useTransform(p, [0, 0.45], [1, 0]);
  const titleBlur = useTransform(p, [0, 0.45], ["blur(0px)", "blur(12px)"]);
  const restOpacity = useTransform(p, [0, 0.25], [1, 0]);
  const restY = useTransform(p, [0, 0.3], [0, 60]);
  // the date takes the stage once the title has gone
  const dateOpacity = useTransform(p, [0.42, 0.62, 0.92, 1], [0, 1, 1, 0]);
  const dateScale = useTransform(p, [0.42, 0.75], [0.82, 1]);
  const dateSpacing = useTransform(p, [0.42, 0.8], desk ? ["0.6em", "0.18em"] : ["0.3em", "0.04em"]);
  const sweepX = useTransform(p, [0.3, 0.7], ["-120%", "120%"]);

  return (
    <section ref={ref} id="top" className="hero-pin">
      <div ref={sticky} className="hero-sticky">
        {/* plain dark stage with a soft warm light behind the trophy */}
        <div className="hero-bg" aria-hidden />

        {/* 3D trophy */}
        <div className="hero-canvas">
          <HeroScene />
        </div>

        {/* light sweep */}
        <motion.div aria-hidden className="hidden lg:block" style={{ position: "absolute", inset: 0, x: sweepX, zIndex: 1, pointerEvents: "none",
          background: "linear-gradient(100deg, transparent 35%, rgba(255,230,170,.10) 50%, transparent 65%)" }} />

        {/* date takes centre stage once the trophy has turned */}
        <motion.div aria-hidden className="hero-date" style={{ opacity: dateOpacity, scale: dateScale }}>
          <motion.div className="font-brand gold-shimmer hero-date-num" style={{ fontWeight: 600, lineHeight: 1, letterSpacing: dateSpacing }}>
            28 · 11 · 2026
          </motion.div>
          <div className="hero-date-sub">DELHI NCR · EDITION 1</div>
        </motion.div>

        <div className="site-wrap hero-inner">
          <motion.div style={{ opacity: restOpacity }}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={go ? { opacity: 1, y: 0 } : undefined} transition={{ delay: LOADER_DELAY, duration: 1, ease }}
              className="eyebrow">HB Estates Presents</motion.div>
          </motion.div>

          <motion.h1 className="h-display hero-title" style={{ margin: "22px 0 0", opacity: titleOpacity, filter: titleBlur }}>
            {(["HB", "Excellence", "Awards"] as const).map((w, i) => (
              <motion.span key={w} style={{ display: "block", y: [l1y, l2y, l3y][i] }}>
                <span style={{ display: "block", overflow: "hidden", paddingBottom: ".04em" }}>
                  <motion.span className="gold-shimmer" style={{ display: "inline-block" }}
                    initial={{ y: "110%", rotate: 3 }} animate={go ? { y: "0%", rotate: 0 } : undefined}
                    transition={{ delay: LOADER_DELAY + 0.1 + i * 0.12, duration: 1.3, ease }}>
                    {w}
                  </motion.span>
                </span>
              </motion.span>
            ))}
          </motion.h1>

          <motion.div style={{ opacity: restOpacity, y: restY }}>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={go ? { opacity: 1, scale: 1 } : undefined} transition={{ delay: LOADER_DELAY + 0.6, duration: 1, ease }}
              className="hero-gap" style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 18, flexWrap: "wrap" }}>
              <span className="font-brand" style={{ padding: "6px 18px", borderRadius: 999, background: "var(--gold-flat)", color: "#1a1206", fontWeight: 700, letterSpacing: ".3em", fontSize: 13 }}>
                EDITION 1
              </span>
              <span className="hero-tag" style={{ fontSize: 13, letterSpacing: ".24em", textTransform: "uppercase", color: "var(--gold-1)" }}>
                {EVENT.tagline[0]} · {EVENT.tagline[1]}
              </span>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={go ? { opacity: 1, y: 0 } : undefined} transition={{ delay: LOADER_DELAY + 0.8, duration: 1, ease }}
              className="hero-gap" style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 24 }}>
              <span className="chip"><Icon.calendar size={16} /> {EVENT.dateLabel}</span>
              <span className="chip"><Icon.pin size={16} /> {EVENT.city}</span>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={go ? { opacity: 1, y: 0 } : undefined} transition={{ delay: LOADER_DELAY + 1, duration: 1, ease }}
              className="hero-gap" style={{ marginTop: 26 }}>
              <Countdown />
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={go ? { opacity: 1, y: 0 } : undefined} transition={{ delay: LOADER_DELAY + 1.15, duration: 1, ease }}
              className="hero-ctas" style={{ display: "flex", gap: 12, marginTop: 28, flexWrap: "wrap" }}>
              <Magnetic>
                <a className="btn btn-gold" href={whatsappLink("Hi! HB Excellence Awards – Edition 1")} target="_blank" rel="noopener">
                  <Icon.whatsapp size={18} /> WhatsApp
                </a>
              </Magnetic>
              <Magnetic>
                <a className="btn btn-ghost" href={`tel:+${EVENT.phoneRaw}`}>
                  <Icon.phone size={16} /> {EVENT.phone}
                </a>
              </Magnetic>
            </motion.div>
          </motion.div>
        </div>

        {/* scroll cue */}
        <motion.div aria-hidden className="hidden lg:block" style={{ position: "absolute", left: "50%", bottom: 26, translate: "-50% 0", opacity: restOpacity }}>
          <motion.div initial={{ opacity: 0 }} animate={go ? { opacity: 1 } : undefined} transition={{ delay: LOADER_DELAY + 1.6 }}
            style={{ display: "grid", justifyItems: "center", gap: 10, color: "var(--muted)", fontSize: 10, letterSpacing: ".4em" }}>
            SCROLL
            <span style={{ width: 1, height: 46, background: "linear-gradient(var(--gold-3), transparent)", animation: "cue 2s var(--ease) infinite", transformOrigin: "top" }} />
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        .hero-pin { position: relative; height: 190svh; }
        .hero-sticky { position: sticky; top: var(--hero-top, 0px); min-height: 100svh; overflow: hidden; isolation: isolate; }
        .hero-bg { position: absolute; inset: 0; z-index: -2;
          background: radial-gradient(55% 60% at 72% 46%, rgba(214,160,67,.14), transparent 70%), #070608; }
        .hero-canvas { position: absolute; top: 0; left: 0; right: 0; height: 100svh; z-index: -1; }
        .hero-inner { position: relative; z-index: 2; display: flex; flex-direction: column; justify-content: center; }
        .hero-title { font-family: var(--font-cinzel), serif; font-size: clamp(40px, min(6.2vw, 10.5vh), 104px); line-height: 1; }
        .hero-date { position: absolute; left: 0; right: 0; top: 62svh; z-index: 2; text-align: center; pointer-events: none; }
        .hero-date-num { font-size: clamp(38px, 9vw, 150px); }
        .hero-date-sub { margin-top: 16px; font-size: 12px; letter-spacing: .5em; color: var(--gold-2); }
        @keyframes cue { 0% { transform: scaleY(0); } 50% { transform: scaleY(1); } 100% { transform: scaleY(1); opacity: 0; } }
        @media (min-width: 1024px) {
          .hero-pin { height: 190vh; }
          .hero-sticky { height: 100vh; }
          .hero-inner { height: 100vh; padding-top: 84px; padding-bottom: 32px; }
          .hero-date { top: auto; bottom: 9vh; }
          .hero-date-sub { font-size: 13px; letter-spacing: .6em; }
        }
        /* phone + tablet: trophy sits in the top block, copy below it */
        @media (max-width: 1023px) {
          .hero-bg { background: radial-gradient(90% 45% at 50% 30%, rgba(214,160,67,.16), transparent 70%), #070608; }
          .hero-gap, .hero-ctas { margin-top: 14px !important; }
          .hero-inner { padding-top: calc(92px + clamp(220px, 31svh, 360px)); padding-bottom: 36px; }
          .hero-title { font-size: clamp(36px, 10.5vw, 72px); }
          .hero-inner .h-display { margin-top: 12px !important; }
        }
        @media (max-width: 480px) {
          .hero-tag { font-size: 11px !important; letter-spacing: .16em !important; }
          .hero-ctas { flex-wrap: nowrap !important; }
          .hero-ctas > * { flex: 1 1 0; min-width: 0; }
          .hero-ctas .btn { width: 100%; padding: 0 14px; font-size: 11.5px; letter-spacing: .08em; }
        }
`}</style>
    </section>
  );
}
