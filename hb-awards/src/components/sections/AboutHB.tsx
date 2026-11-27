import Image from "next/image";
import { ABOUT_HB, EVENT } from "@/data/event";
import { Reveal } from "../ui/Reveal";
import { CharReveal, Scroll3D } from "../motion/Motion";

export function AboutHB() {
  return (
    <section className="section" style={{ overflow: "hidden" }}>
      <div className="site-wrap about-grid">
        <Scroll3D ry={180} rz={-20} y={0} scaleFrom={0.5}>
          <div className="about-seal">
            <div className="about-ring" />
            <div className="about-ring r2" />
            <Image src="/img/hb-logo.webp" alt="HB Estates" width={340} height={340} style={{ width: "62%", height: "auto", position: "relative", filter: "drop-shadow(0 20px 60px rgba(214,160,67,.45))" }} />
          </div>
        </Scroll3D>
        <div>
          <Reveal y={20}><span className="eyebrow">{ABOUT_HB.sub} · Since 2011</span></Reveal>
          <h2 className="h-section"><CharReveal text={ABOUT_HB.title} className="gold-text" /></h2>
          <Reveal delay={0.15}><p className="h-italic" style={{ fontSize: "clamp(20px,2.2vw,28px)", margin: "6px 0 0" }}>{EVENT.organizerTagline}</p></Reveal>
          <Reveal delay={0.2}><p className="lead" style={{ marginTop: 22, maxWidth: "70ch" }}>{ABOUT_HB.body}</p></Reveal>
          <Reveal delay={0.3}>
            <p className="font-display" style={{ marginTop: 30, display: "flex", gap: 14, flexWrap: "wrap", fontSize: 13, letterSpacing: ".3em", color: "var(--gold-2)" }}>
              {ABOUT_HB.motto.map((m, i) => (
                <span key={m} style={{ display: "inline-flex", gap: 14 }}>{i > 0 && <span style={{ color: "var(--dim)" }}>|</span>}{m.toUpperCase()}</span>
              ))}
            </p>
          </Reveal>
        </div>
      </div>
      <style>{`
        .about-grid { display: grid; gap: clamp(40px, 6vw, 90px); align-items: center; }
        .about-seal { position: relative; aspect-ratio: 1; max-width: 440px; margin-inline: auto; display: grid; place-items: center; }
        .about-ring { position: absolute; inset: 0; border-radius: 50%; border: 1px dashed rgba(214,160,67,.35); animation: spin 40s linear infinite; }
        .about-ring.r2 { inset: 9%; border-style: solid; border-color: rgba(214,160,67,.18); animation-direction: reverse; animation-duration: 28s; }
        .about-ring::after { content: ""; position: absolute; top: -5px; left: 50%; width: 10px; height: 10px; border-radius: 50%; background: var(--gold-2); box-shadow: 0 0 20px var(--gold-2); }
        @keyframes spin { to { transform: rotate(360deg); } }
        @media (min-width: 1024px) { .about-grid { grid-template-columns: .8fr 1.2fr; } }
      `}</style>
    </section>
  );
}
