"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import { CATEGORIES } from "@/data/event";
import { Icon } from "../Icons";
import { Reveal } from "../ui/Reveal";
import { CharReveal } from "../motion/Motion";

const EASE = [0.22, 1, 0.36, 1] as const;

function Fifty() {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, 50, { duration: 2, ease: EASE, onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView]);
  return <span ref={ref}>{v}+</span>;
}

export function Categories() {
  return (
    <section id="categories" className="section">
      <div className="site-wrap cat-wrap">
        {/* left: title block stays in view while the list scrolls (desktop) */}
        <div className="cat-side">
          <Reveal y={20}><span className="eyebrow">Honoring Excellence Across Industries</span></Reveal>
          <h2 className="h-section"><CharReveal text="Award Categories" className="gold-text" /></h2>
          <div className="font-brand gold-text cat-big"><Fifty /></div>
        </div>

        {/* right: the full list from the brochure */}
        <ol className="cat-list">
          {CATEGORIES.map((c, i) => (
            <motion.li
              key={c}
              className="cat-row"
              initial="hide"
              whileInView="show"
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.8, ease: EASE }}
              variants={{ hide: { rotateX: -88, opacity: 0 }, show: { rotateX: 0, opacity: 1 } }}
              style={{ transformPerspective: 900, transformOrigin: "50% 0%" }}
            >
              <motion.span className="cat-line" variants={{ hide: { scaleX: 0 }, show: { scaleX: 1 } }} transition={{ duration: 1, ease: EASE }} />
              <motion.span className="cat-n" variants={{ hide: { opacity: 0 }, show: { opacity: 1 } }} transition={{ duration: 0.6, delay: 0.1 }}>
                {String(i + 1).padStart(2, "0")}
              </motion.span>
              <span className="cat-mask">
                <motion.span className="cat-name" variants={{ hide: { y: "110%" }, show: { y: "0%" } }} transition={{ duration: 0.8, delay: 0.05, ease: EASE }}>
                  {c}
                </motion.span>
              </span>
              <Icon.trophy size={18} className="cat-ico" />
            </motion.li>
          ))}
          <motion.li className="cat-row cat-more" initial="hide" whileInView="show" viewport={{ once: true }}>
            <motion.span className="cat-line" variants={{ hide: { scaleX: 0 }, show: { scaleX: 1 } }} transition={{ duration: 1, ease: EASE }} />
            <span className="cat-n" />
            <span className="cat-mask">
              <motion.span className="cat-name" variants={{ hide: { y: "110%" }, show: { y: "0%" } }} transition={{ duration: 0.8, ease: EASE }}>
                and many more...
              </motion.span>
            </span>
          </motion.li>
        </ol>
      </div>
      <style>{`
        .cat-wrap { display: grid; gap: clamp(40px, 6vw, 90px); align-items: start; }
        .cat-side .h-section { margin-top: 18px; }
        .cat-big { font-size: clamp(96px, 13vw, 200px); font-weight: 600; line-height: .9; margin-top: clamp(20px, 3vw, 40px); font-variant-numeric: tabular-nums; }
        .cat-caption { margin: 10px 0 0; font-size: 12px; letter-spacing: .3em; text-transform: uppercase; color: var(--muted); }
        .cat-list { list-style: none; margin: 0; padding: 0; }
        .cat-row { position: relative; display: grid; grid-template-columns: 40px 1fr 24px; align-items: center; gap: 16px; padding: 18px 4px; cursor: default; }
        .cat-line { position: absolute; left: 0; right: 0; bottom: 0; height: 1px; background: var(--line); transform-origin: 0 50%; }
        .cat-n { font-size: 12px; font-weight: 700; letter-spacing: .12em; color: var(--gold-3); font-variant-numeric: tabular-nums; }
        .cat-mask { display: block; overflow: hidden; padding-bottom: .06em; }
        .cat-name { display: inline-block; font-family: var(--font-cormorant), serif; font-weight: 600; font-size: clamp(22px, 2.2vw, 30px); line-height: 1.2; color: var(--ink); transition: color .35s, transform .5s var(--ease); }
        .cat-more .cat-name { font-style: italic; color: var(--gold-2); }
        .cat-ico { color: var(--gold-3); opacity: 0; transform: translateX(-8px); transition: opacity .35s, transform .5s var(--ease); }
        .cat-row:hover .cat-name { color: var(--gold-1); transform: translateX(10px); }
        .cat-row:hover .cat-ico { opacity: 1; transform: none; }
        @media (min-width: 1024px) {
          .cat-wrap { grid-template-columns: 0.85fr 1.15fr; }
          .cat-side { position: sticky; top: 110px; }
        }
        @media (max-width: 480px) { .cat-row { grid-template-columns: 30px 1fr 0; gap: 10px; padding: 15px 2px; } .cat-ico { display: none; } }
      `}</style>
    </section>
  );
}
