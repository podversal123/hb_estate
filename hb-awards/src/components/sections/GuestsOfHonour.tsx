"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { GUESTS_OF_HONOUR, HONOREES } from "@/data/event";
import { PersonCard } from "../ui/PersonCard";
import { Reveal } from "../ui/Reveal";
import { SectionHead } from "../ui/SectionHead";
import { Icon } from "../Icons";
import { Tilt } from "../ui/Tilt";
import { Scroll3D } from "../motion/Motion";

function useCols() {
  const [cols, setCols] = useState(2);
  useEffect(() => {
    const on = () => setCols(innerWidth >= 1100 ? 4 : innerWidth >= 768 ? 3 : 2);
    on(); addEventListener("resize", on);
    return () => removeEventListener("resize", on);
  }, []);
  return cols;
}

export function GuestsOfHonour() {
  const grid = useRef<HTMLDivElement>(null);
  const cols = useCols();
  const { scrollYProgress } = useScroll({ target: grid, offset: ["start end", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 25, mass: 0.4 });
  const amp = cols === 2 ? 40 : 90;
  const yUp = useTransform(p, [0, 1], [amp, -amp]);
  const yDown = useTransform(p, [0, 1], [-amp * 0.4, amp * 0.4]);

  return (
    <section id="honour" className="section" style={{ overflow: "hidden" }}>
      <div className="site-wrap">
        <SectionHead title="Guests of Honour" />
        <div ref={grid} className="goh-grid">
          {GUESTS_OF_HONOUR.map((g, i) => (
            <motion.div key={g.name} style={{ y: (i % cols) % 2 ? yUp : yDown }}>
              {/* card swings in on its vertical axis, from the side it sits on */}
              <Scroll3D ry={(i % cols) < cols / 2 ? 55 : -55} y={60} scaleFrom={0.88} origin={(i % cols) < cols / 2 ? "0% 50%" : "100% 50%"}>
                <PersonCard name={g.name} role={g.role} img={g.img} note={g.note} sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 280px" />
              </Scroll3D>
            </motion.div>
          ))}
        </div>

        {/* awardees featured in the brochure */}
        <div className="hon-grid">
          {HONOREES.map((h, i) => (
            <Reveal key={h.name} delay={i * 0.12}>
              <Scroll3D rx={50} y={70} origin="50% 100%">
              <Tilt className="glass gold-border hon-card" max={6}>
                <div className="hon-img">
                  <Image src={h.img} alt={h.name} fill sizes="(max-width: 768px) 70vw, 260px" style={{ objectFit: "contain", objectPosition: "50% 100%" }} />
                </div>
                <div className="hon-text">
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "var(--gold-2)" }}>
                    <Icon.trophy size={20} />
                  </span>
                  <h3 className="font-display gold-text" style={{ margin: "10px 0 10px", fontSize: "clamp(20px, 2.2vw, 28px)", lineHeight: 1.2 }}>{h.award}</h3>
                  <p className="font-display" style={{ margin: 0, fontSize: 20, color: "var(--ink)" }}>{h.name}</p>
                  {h.logo && (
                    <div className="logo-plaque hon-logo" style={{ position: "relative", height: 70, width: 130, marginTop: 18, padding: 8 }}>
                      <div style={{ position: "absolute", inset: 8 }}>
                        <Image src={h.logo} alt={h.org ?? ""} fill sizes="130px" style={{ objectFit: "contain" }} />
                      </div>
                    </div>
                  )}
                </div>
              </Tilt>
              </Scroll3D>
            </Reveal>
          ))}
        </div>
      </div>
      <style>{`
        .goh-grid { --g: clamp(12px, 2vw, 28px); display: flex; flex-wrap: wrap; justify-content: center; gap: clamp(26px, 3vw, 40px) var(--g); padding-block: 40px; }
        .goh-grid > * { flex: 0 0 calc((100% - var(--g)) / 2); }
        @media (min-width: 768px) { .goh-grid > * { flex-basis: calc((100% - 2 * var(--g)) / 3); } }
        @media (min-width: 1100px) { .goh-grid > * { flex-basis: calc((100% - 3 * var(--g)) / 4); } }
        @media (max-width: 480px) { .goh-grid .nameplate { font-size: 12.5px; padding: 8px 12px; } .goh-grid .person-card p { font-size: 9.5px !important; letter-spacing: .2em !important; } }
        .hon-grid { display: grid; gap: 20px; margin-top: clamp(80px, 9vw, 130px); }
        @media (min-width: 900px) { .hon-grid { grid-template-columns: 1fr 1fr; } }
        .hon-card { display: grid; grid-template-columns: 1fr; gap: 8px; padding: 26px 22px 0; border-radius: 26px; overflow: hidden; text-align: center; justify-items: center; }
        .hon-img { position: relative; width: min(240px, 70%); aspect-ratio: 3 / 4; order: 2; }
        .hon-text { order: 1; padding-bottom: 6px; }
        .hon-logo { margin-inline: auto; }
        @media (min-width: 560px) {
          .hon-card { grid-template-columns: minmax(150px, 42%) 1fr; gap: 24px; align-items: end; text-align: left; justify-items: stretch; }
          .hon-img { width: auto; order: 0; }
          .hon-text { order: 0; align-self: center; padding-bottom: 24px; }
          .hon-logo { margin-inline: 0; }
        }
      `}</style>
    </section>
  );
}
