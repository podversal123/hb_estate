import Image from "next/image";
import { BITWEAVERS } from "@/data/event";
import { Reveal } from "../ui/Reveal";
import { CharReveal, ScrollTilt } from "../motion/Motion";
import { Tilt } from "../ui/Tilt";
import { Icon } from "../Icons";

export function Partner() {
  return (
    <section className="section" style={{ overflow: "hidden" }}>
      <div className="site-wrap">
        <ScrollTilt>
        <div className="bw glass gold-border">
          <div>
            <Reveal y={20}><span className="eyebrow">Our Digital Marketing Partner</span></Reveal>
            <Reveal delay={0.1}>
              <div style={{ display: "inline-grid", placeItems: "center", marginTop: 24, padding: "14px 22px", borderRadius: 18, background: "#0b0a0c", border: "1px solid var(--line-strong)" }}>
                <Image src={BITWEAVERS.logo} alt={BITWEAVERS.name} width={180} height={70} style={{ height: 52, width: "auto" }} />
              </div>
            </Reveal>
            <h2 className="h-section" style={{ fontSize: "clamp(30px, 4vw, 52px)" }}>
              <CharReveal text={BITWEAVERS.name} className="gold-text" />
            </h2>
            <Reveal delay={0.15}><p className="h-italic" style={{ fontSize: "clamp(20px, 2.2vw, 28px)", margin: "6px 0 0" }}>{BITWEAVERS.tagline}</p></Reveal>
            <Reveal delay={0.2}><p className="lead" style={{ marginTop: 18 }}>{BITWEAVERS.about}</p></Reveal>
            <Reveal delay={0.25}>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 18 }}>
                {BITWEAVERS.pillars.map((p) => <span key={p} className="chip">{p}</span>)}
              </div>
            </Reveal>
            <Reveal delay={0.3}>
              <div style={{ display: "grid", gap: 10, marginTop: 28, fontSize: 14.5 }}>
                {BITWEAVERS.phones.map((ph) => (
                  <a key={ph} href={`tel:${ph.replace(/\s/g, "")}`} style={{ display: "flex", gap: 10, alignItems: "center" }}><Icon.phone size={18} style={{ color: "var(--gold-2)" }} />{ph}</a>
                ))}
                <a href={`mailto:${BITWEAVERS.email}`} style={{ display: "flex", gap: 10, alignItems: "center" }}><Icon.mail size={18} style={{ color: "var(--gold-2)" }} />{BITWEAVERS.email}</a>
                <a href={`https://${BITWEAVERS.site}`} target="_blank" rel="noopener" style={{ display: "flex", gap: 10, alignItems: "center", color: "var(--gold-1)", fontWeight: 700 }}><Icon.globeLink size={18} style={{ color: "var(--gold-2)" }} />{BITWEAVERS.site}</a>
              </div>
            </Reveal>
          </div>

          <div style={{ display: "grid", gap: 22 }}>
            <div className="bw-impact">
              {BITWEAVERS.impact.map((m, i) => (
                <Reveal key={m.label} delay={i * 0.08}>
                  <Tilt className="glass" style={{ padding: "22px 18px", borderRadius: 20, textAlign: "center", height: "100%" }}>
                    <div className="font-display gold-text" style={{ fontSize: "clamp(30px, 3.4vw, 44px)", fontWeight: 700, lineHeight: 1 }}>{m.value}</div>
                    <div style={{ marginTop: 8, fontSize: 11, letterSpacing: ".2em", textTransform: "uppercase", color: "var(--muted)" }}>{m.label}</div>
                  </Tilt>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.2}>
              <div>
                <p style={{ fontSize: 11, letterSpacing: ".35em", color: "var(--gold-2)", margin: "6px 0 12px" }}>OUR SERVICES</p>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {BITWEAVERS.services.map((s) => (
                    <li key={s} style={{ padding: "8px 14px", borderRadius: 999, border: "1px solid var(--line)", fontSize: 13, background: "rgba(214,160,67,.04)" }}>{s}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
        </ScrollTilt>
      </div>
      <style>{`
        .bw { border-radius: 32px; padding: clamp(24px, 4vw, 56px); display: grid; gap: clamp(36px, 5vw, 64px); align-items: center; background: #0f0d10; }
        .bw-impact { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        @media (min-width: 1024px) { .bw { grid-template-columns: 1.05fr 1fr; } }
      `}</style>
    </section>
  );
}
