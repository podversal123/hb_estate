import Image from "next/image";
import { EVENT, BITWEAVERS, whatsappLink } from "@/data/event";
import { Icon } from "../Icons";
import { Reveal } from "../ui/Reveal";

export function Footer() {
  return (
    <footer style={{ position: "relative", borderTop: "1px solid var(--line)", paddingTop: 0, paddingBottom: 110 }}>
      <Reveal y={30}>
        <div className="foot-art">
          <Image src="/img/footer-india-gate.webp" alt="India Gate, Delhi" width={465} height={252} sizes="(max-width: 640px) 100vw, 640px" style={{ width: "100%", height: "auto" }} />
        </div>
      </Reveal>
      <div className="site-wrap foot-grid">
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <Image src="/img/hb-logo.webp" alt="HB Estates" width={68} height={68} />
            <div>
              <div className="font-brand gold-text" style={{ fontSize: 22, fontWeight: 700 }}>HB Estates</div>
              <div style={{ fontSize: 12, color: "var(--muted)", letterSpacing: ".2em" }}>{EVENT.pillars.join(" · ").toUpperCase()}</div>
            </div>
          </div>
          <p style={{ color: "var(--muted)", maxWidth: 380, marginTop: 18, fontSize: 14 }}>
            {EVENT.name} · {EVENT.edition} — {EVENT.dateLabel}, {EVENT.city}. {EVENT.tagline.join(", ")}.
          </p>
        </div>
        <div style={{ display: "grid", gap: 10, fontSize: 14.5, alignContent: "start" }}>
          <p style={{ margin: 0, fontSize: 11, letterSpacing: ".35em", color: "var(--gold-2)" }}>CONTACT</p>
          <a href={`tel:+${EVENT.phoneRaw}`} style={{ display: "flex", gap: 10 }}><Icon.phone size={18} style={{ color: "var(--gold-2)" }} />{EVENT.phone}</a>
          <a href={whatsappLink("Hi HB Estates!")} target="_blank" rel="noopener" style={{ display: "flex", gap: 10 }}><Icon.whatsapp size={18} style={{ color: "var(--gold-2)" }} />WhatsApp</a>
          <a href={`mailto:${EVENT.email}`} style={{ display: "flex", gap: 10, wordBreak: "break-all" }}><Icon.mail size={18} style={{ color: "var(--gold-2)", flexShrink: 0 }} />{EVENT.email}</a>
        </div>
        <div style={{ display: "grid", gap: 10, fontSize: 14, alignContent: "start" }}>
          <p style={{ margin: 0, fontSize: 11, letterSpacing: ".35em", color: "var(--gold-2)" }}>DIGITAL MARKETING PARTNER</p>
          <a href={`https://${BITWEAVERS.site}`} target="_blank" rel="noopener" style={{ display: "inline-grid", placeItems: "center", width: "max-content", padding: "10px 16px", borderRadius: 14, background: "#0b0a0c", border: "1px solid var(--line-strong)" }}>
            <Image src={BITWEAVERS.logo} alt={BITWEAVERS.name} width={130} height={50} style={{ height: 38, width: "auto" }} />
          </a>
          <span style={{ color: "var(--muted)" }}>{BITWEAVERS.tagline}</span>
        </div>
      </div>
      <div className="site-wrap" style={{ marginTop: 50, paddingTop: 22, borderTop: "1px solid var(--line)", display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap", fontSize: 12.5, color: "var(--dim)" }}>
        <span>© 2026 HB Estates. All rights reserved.</span>
        <span>{EVENT.motto}</span>
      </div>
      <style>{`
        .foot-grid { display: grid; gap: 40px; }
        .foot-art { width: min(100%, 640px); margin: 0 auto 50px; --fx: linear-gradient(90deg, transparent 0%, #000 22%, #000 78%, transparent 100%); --fy: linear-gradient(180deg, transparent 0%, #000 18%, #000 80%, transparent 100%);
          -webkit-mask-image: var(--fx), var(--fy); -webkit-mask-composite: source-in; mask-image: var(--fx), var(--fy); mask-composite: intersect; }
        @media (min-width: 900px) { .foot-grid { grid-template-columns: 1.4fr 1fr 1fr; } }
        @media (min-width: 1024px) { footer { padding-bottom: 60px !important; } }
      `}</style>
    </footer>
  );
}
