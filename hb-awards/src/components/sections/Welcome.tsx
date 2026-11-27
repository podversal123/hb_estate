"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, animate, motion } from "framer-motion";
import { WELCOME, EVENT } from "@/data/event";
import { Reveal } from "../ui/Reveal";
import { CharReveal, ScrollWords } from "../motion/Motion";

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 2.2, ease: [0.22, 1, 0.36, 1], onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{v}{suffix}</span>;
}

export function Welcome() {
  return (
    <section id="about" className="section" style={{ overflow: "hidden" }}>
      <div className="site-wrap">
        <Reveal y={20}><span className="eyebrow">{EVENT.pillars.join("  |  ")}</span></Reveal>
        <h2 className="h-section" style={{ fontSize: "clamp(48px, 9vw, 140px)", lineHeight: 0.95, marginTop: 22 }}>
          <CharReveal text={WELCOME.title} className="gold-text" />
        </h2>
        <Reveal delay={0.3}>
          <p className="h-italic" style={{ fontSize: "clamp(24px, 3.2vw, 44px)", margin: "8px 0 0" }}>{WELCOME.subtitle}</p>
        </Reveal>

        {/* statement — lights up word by word as you scroll */}
        <ScrollWords
          text={WELCOME.body[0]}
          className="font-display"
          style={{ fontSize: "clamp(26px, 4.4vw, 64px)", lineHeight: 1.18, fontWeight: 500, margin: "clamp(56px, 8vw, 120px) 0 0", maxWidth: "22ch" }}
        />

        <div className="welcome-grid">
          <div>
            {WELCOME.body.slice(1).map((p, i) => (
              <Reveal key={i} delay={0.1 + i * 0.1}><p className="lead" style={{ marginTop: 0, marginBottom: 18 }}>{p}</p></Reveal>
            ))}
            <Reveal delay={0.3}>
              <p className="font-display" style={{ marginTop: 26, fontSize: 14, letterSpacing: ".28em", color: "var(--gold-2)" }}>{EVENT.motto.toUpperCase()}</p>
            </Reveal>
          </div>

          <div className="stats-row">
            {WELCOME.stats.map((s, i) => (
              <motion.div key={s.label} className="stat"
                initial="hide" whileInView="show" viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.9, delay: i * 0.12, ease: [0.22, 1, 0.36, 1], staggerChildren: 0.1, delayChildren: 0.2 + i * 0.12 }}
                variants={{ hide: { rotateX: -80, opacity: 0 }, show: { rotateX: 0, opacity: 1 } }}
                style={{ transformPerspective: 900, transformOrigin: "50% 0%" }}>
                <motion.span className="stat-line" variants={{ hide: { scaleX: 0 }, show: { scaleX: 1 } }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }} />
                <span style={{ display: "block", overflow: "hidden" }}>
                  <motion.span className="font-brand gold-text stat-value" variants={{ hide: { y: "105%" }, show: { y: "0%" } }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    style={{ fontSize: "value" in s ? "clamp(48px, 5.4vw, 80px)" : "clamp(24px, 2.4vw, 34px)" }}>
                    {"value" in s ? <Counter to={s.value} suffix={s.suffix} /> : s.text}
                  </motion.span>
                </span>
                <motion.span className="stat-label" variants={{ hide: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }} transition={{ duration: 0.8 }}>{s.label}</motion.span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        .welcome-grid { display: grid; gap: clamp(40px, 6vw, 96px); align-items: center; margin-top: clamp(56px, 7vw, 110px); }
        .stats-row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: clamp(20px, 3vw, 40px); row-gap: 36px; }
        .stat { position: relative; padding-top: 22px; display: flex; flex-direction: column; justify-content: flex-end; min-height: 150px; }
        .stat-line { position: absolute; left: 0; right: 0; top: 0; height: 1px; background: var(--line-strong); transform-origin: 0 50%; }
        .stat-value { display: inline-block; font-weight: 600; line-height: 1.05; font-variant-numeric: tabular-nums; }
        .stat-label { display: block; margin-top: 12px; font-size: 12px; letter-spacing: .2em; text-transform: uppercase; color: var(--muted); line-height: 1.5; }
        @media (min-width: 1024px) { .welcome-grid { grid-template-columns: 1fr 1.1fr; } }
      `}</style>
    </section>
  );
}
