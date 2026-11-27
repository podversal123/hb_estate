import Image from "next/image";
import { SHOW_DIRECTOR, EVENT } from "@/data/event";
import { Icon } from "../Icons";
import { Reveal } from "../ui/Reveal";
import { ClipReveal, CharReveal, Parallax, Scroll3D } from "../motion/Motion";

const ICONS = ["star", "stage", "handshake", "trophy"] as const;

export function ShowDirector() {
  return (
    <section className="section" style={{ overflow: "hidden" }}>
      <div className="site-wrap sd-grid">
        <Parallax speed={40}>
          <Scroll3D ry={38} rx={6} y={40} origin="0% 50%">
          <ClipReveal className="sd-frame" from="bottom">
            {/* crop the brochure poster to the portrait side — full head kept in frame */}
            <div style={{ position: "absolute", top: 0, bottom: 0, right: "-4%", left: "-114%" }}>
              <Image src={SHOW_DIRECTOR.img} alt={`${SHOW_DIRECTOR.name}, ${SHOW_DIRECTOR.role}`} fill sizes="(max-width: 1024px) 180vw, 1000px" style={{ objectFit: "cover", objectPosition: "50% 14%" }} />
            </div>
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(7,6,8,.75), transparent 26%), linear-gradient(180deg, transparent 60%, rgba(7,6,8,.85))" }} />
            <div style={{ position: "absolute", left: 24, right: 24, bottom: 22 }}>
              <span className="chip" style={{ background: "rgba(7,6,8,.75)" }}>HB Associates · {SHOW_DIRECTOR.role}</span>
            </div>
          </ClipReveal>
          </Scroll3D>
        </Parallax>

        <div>
          <Reveal y={20}><span className="eyebrow">{EVENT.pillars.join("  |  ")}</span></Reveal>
          <p style={{ margin: "26px 0 0", fontSize: 14, letterSpacing: ".4em", color: "var(--ink)" }}>SHOW DIRECTOR</p>
          <h2 className="h-section" style={{ fontSize: "clamp(48px, 7vw, 104px)", lineHeight: 0.98, marginTop: 10 }}>
            <CharReveal text="Champa" className="gold-text" /><br />
            <CharReveal text="Bisht" className="gold-text" delay={0.2} />
          </h2>
          <Reveal delay={0.2}>
            <p className="font-display" style={{ margin: "20px 0 36px", letterSpacing: ".3em", fontSize: 13, color: "var(--gold-2)" }}>{SHOW_DIRECTOR.motto.toUpperCase()}</p>
          </Reveal>
          <div className="sd-points">
            {SHOW_DIRECTOR.points.map((p, i) => {
              const I = Icon[ICONS[i]];
              return (
                <Reveal key={p.title} delay={0.1 * i}>
                  <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                    <span style={{ flexShrink: 0, width: 46, height: 46, borderRadius: 14, display: "grid", placeItems: "center", border: "1px solid var(--line-strong)", color: "var(--gold-2)" }}><I size={22} /></span>
                    <div>
                      <h3 className="font-display" style={{ margin: 0, fontSize: 16, letterSpacing: ".06em" }}>{p.title}</h3>
                      <p style={{ margin: "4px 0 0", color: "var(--muted)", fontSize: 14 }}>{p.text}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <Reveal delay={0.4}>
            <p className="font-display" style={{ marginTop: 40, fontSize: "clamp(15px, 1.4vw, 18px)", letterSpacing: ".14em", color: "var(--gold-1)", borderLeft: "2px solid var(--gold-3)", paddingLeft: 18 }}>
              {SHOW_DIRECTOR.quote.toUpperCase()}
            </p>
          </Reveal>
        </div>
      </div>
      <style>{`
        .sd-grid { display: grid; gap: clamp(40px, 6vw, 90px); align-items: center; }
        .sd-frame { position: relative; aspect-ratio: 3 / 4.1; border-radius: 28px; }
        .sd-points { display: grid; gap: 22px; }
        @media (min-width: 640px) { .sd-points { grid-template-columns: 1fr 1fr; } }
        @media (min-width: 1024px) { .sd-grid { grid-template-columns: .9fr 1.1fr; } }
      `}</style>
    </section>
  );
}
