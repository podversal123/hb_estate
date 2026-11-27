"use client";

import { motion } from "framer-motion";
import { WHY_JOIN, EVENT } from "@/data/event";
import { Icon } from "../Icons";
import { SectionHead } from "../ui/SectionHead";

const EASE = [0.22, 1, 0.36, 1] as const;

export function WhyJoin() {
  return (
    <section className="section">
      <div className="site-wrap">
        <SectionHead eyebrow={`${EVENT.name} · ${EVENT.edition}`} title="Why Join Us?" />
        <ul className="why-list">
          {WHY_JOIN.map((w, i) => {
            const I = Icon[w.icon];
            return (
              <motion.li
                key={w.title}
                className="why-row"
                initial="hide"
                whileInView="show"
                viewport={{ once: true, margin: "0px 0px -12% 0px" }}
                transition={{ duration: 0.9, delay: (i % 2) * 0.12, ease: EASE, staggerChildren: 0.08, delayChildren: 0.25 + (i % 2) * 0.12 }}
                variants={{ hide: { rotateX: -88, opacity: 0 }, show: { rotateX: 0, opacity: 1 } }}
                style={{ transformPerspective: 900, transformOrigin: "50% 0%" }}
              >
                {/* hairline draws across */}
                <motion.span className="why-line" variants={{ hide: { scaleX: 0 }, show: { scaleX: 1 } }} transition={{ duration: 1.2, ease: EASE }} />
                <motion.span className="why-num" variants={{ hide: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }} transition={{ duration: 0.8, ease: EASE }}>
                  {String(i + 1).padStart(2, "0")}
                </motion.span>
                <motion.span className="why-icon" variants={{ hide: { scale: 0.4, opacity: 0, rotate: -40 }, show: { scale: 1, opacity: 1, rotate: 0 } }} transition={{ duration: 0.9, ease: EASE }}>
                  <I size={24} />
                </motion.span>
                <span className="why-mask">
                  <motion.span className="font-display why-title" variants={{ hide: { y: "110%" }, show: { y: "0%" } }} transition={{ duration: 0.9, ease: EASE }}>
                    {w.title}
                  </motion.span>
                </span>
              </motion.li>
            );
          })}
        </ul>
      </div>
      <style>{`
        .why-list { list-style: none; margin: 0; padding: 0; display: grid; column-gap: clamp(32px, 5vw, 80px); }
        @media (min-width: 900px) { .why-list { grid-template-columns: 1fr 1fr; } }
        .why-row { position: relative; display: grid; grid-template-columns: 34px 58px 1fr; align-items: center; gap: 18px; padding: clamp(22px, 2.6vw, 32px) 4px; }
        .why-line { position: absolute; left: 0; right: 0; bottom: 0; height: 1px; background: var(--line-strong); transform-origin: 0 50%; }
        .why-num { font-size: 12px; font-weight: 700; letter-spacing: .14em; color: var(--gold-3); font-variant-numeric: tabular-nums; }
        .why-icon { width: 58px; height: 58px; border-radius: 50%; display: grid; place-items: center; border: 1px solid var(--line-strong); color: var(--gold-2); transition: background .5s var(--ease), color .5s var(--ease); }
        .why-mask { display: block; overflow: hidden; padding-bottom: .08em; transition: transform .6s var(--ease); }
        .why-title { display: inline-block; font-size: clamp(18px, 1.9vw, 24px); font-weight: 600; letter-spacing: .02em; line-height: 1.25; color: var(--ink); transition: color .4s; }
        .why-row:hover .why-icon { background: var(--gold-2); color: #1a1206; }
        .why-row:hover .why-title { color: var(--gold-1); }
        .why-row:hover .why-mask { transform: translateX(6px); }
        @media (max-width: 480px) { .why-row { grid-template-columns: 26px 48px 1fr; gap: 12px; } .why-icon { width: 48px; height: 48px; } }
      `}</style>
    </section>
  );
}
