"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { CELEBRITIES, type Person } from "@/data/event";
import { PersonCard } from "../ui/PersonCard";
import { SectionHead } from "../ui/SectionHead";

/** How many columns the grid currently shows (mirrors the CSS breakpoints). */
function useCols() {
  const [cols, setCols] = useState(2);
  useEffect(() => {
    const on = () => setCols(innerWidth >= 1100 ? 4 : innerWidth >= 700 ? 3 : 2);
    on();
    addEventListener("resize", on);
    return () => removeEventListener("resize", on);
  }, []);
  return cols;
}

/**
 * One celebrity card. As it scrolls up into view it rises from below,
 * straightens out of a slight tilt and settles into its slot.
 * The motion is tied to scroll position (scrubbed), and each column
 * lands a little later than the one before, so a row settles one by one.
 */
function RisingCard({ c, col, cols, priority }: { c: Person; col: number; cols: number; priority: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const landAt = 62 - col * (cols > 2 ? 9 : 12); // % of viewport height where this card finishes settling
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", `start ${landAt}%`] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.35 });

  const lift = cols > 2 ? 260 : 160;
  const y = useTransform(p, [0, 1], [lift + col * 50, 0]);
  const rotate = useTransform(p, [0, 1], [col % 2 ? 7 : -7, 0]);
  const scale = useTransform(p, [0, 1], [0.86, 1]);
  const opacity = useTransform(p, [0, 0.35], [0, 1]);

  return (
    <div ref={ref} className="celeb-cell">
      <motion.div style={reduce ? undefined : { y, rotate, scale, opacity, transformOrigin: "50% 100%" }}>
        <PersonCard name={c.name} role={c.role} img={c.img} sizes="(max-width: 700px) 46vw, (max-width: 1100px) 30vw, 290px" priority={priority}>
          {(c.details || c.credits) && (
            <div className="celeb-extra">
              {c.details?.map((d) => <p key={d}>{d}</p>)}
              {c.credits && (
                <div className="celeb-credits">
                  {c.credits.map((src) => (
                    <div key={src} className="celeb-credit">
                      <Image src={src} alt={`${c.name} – show`} fill sizes="90px" style={{ objectFit: "cover" }} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </PersonCard>
      </motion.div>
    </div>
  );
}

export function Celebrities() {
  const cols = useCols();
  return (
    <section id="celebrities" className="section" style={{ overflow: "hidden" }}>
      <div className="site-wrap">
        <SectionHead title="Celebrity Guests" />
        <div className="celeb-grid">
          {CELEBRITIES.map((c, i) => (
            <RisingCard key={c.name} c={c} col={i % cols} cols={cols} priority={i < 2} />
          ))}
        </div>
      </div>

      <style>{`
        .celeb-grid { --g: clamp(14px, 2.2vw, 32px); display: flex; flex-wrap: wrap; justify-content: center; gap: clamp(40px, 5vw, 72px) var(--g); }
        .celeb-cell { flex: 0 0 calc((100% - var(--g)) / 2); }
        @media (min-width: 700px) { .celeb-cell { flex-basis: calc((100% - 2 * var(--g)) / 3); } }
        @media (min-width: 1100px) { .celeb-cell { flex-basis: calc((100% - 3 * var(--g)) / 4); } }
        .celeb-cell .arch { aspect-ratio: 3 / 4.1; }
        .celeb-extra { margin-top: 12px; display: grid; justify-items: center; gap: 4px; text-align: center; }
        .celeb-extra p { margin: 0; font-size: 12.5px; line-height: 1.5; color: var(--muted); }
        .celeb-credits { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; width: 100%; max-width: 280px; margin-top: 8px; }
        .celeb-credit { position: relative; aspect-ratio: 3 / 2; border-radius: 8px; overflow: hidden; border: 1px solid var(--line-strong); }
        @media (max-width: 480px) {
          .celeb-cell .nameplate { font-size: 12.5px; padding: 8px 12px; }
          .celeb-cell .person-card > p { font-size: 9.5px !important; letter-spacing: .18em !important; }
          .celeb-extra p { font-size: 11px; }
        }
      `}</style>
    </section>
  );
}
