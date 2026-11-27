import Image from "next/image";
import { EVENT, whatsappLink } from "@/data/event";
import { Icon } from "../Icons";
import { Reveal } from "../ui/Reveal";
import { CharReveal, ScrollTilt, Magnetic } from "../motion/Motion";
import { Countdown } from "../ui/Countdown";

export function EventCTA() {
  const rows = [
    { icon: Icon.calendar, label: "Date", value: `${EVENT.dayLabel}, ${EVENT.dateLabel}` },
    { icon: Icon.clock, label: "Time", value: EVENT.timeLabel },
    { icon: Icon.pin, label: "Venue", value: EVENT.venueAddress ? `${EVENT.venue}, ${EVENT.venueAddress}` : `${EVENT.venue} · ${EVENT.city}` },
  ];
  return (
    <section id="contact" className="section" style={{ overflow: "hidden" }}>
      <div className="site-wrap">
        <div style={{ textAlign: "center", marginBottom: "clamp(40px, 5vw, 64px)" }}>
          <h2 className="h-display" style={{ marginTop: 18, fontSize: "clamp(40px, 7vw, 100px)" }}>
            <CharReveal text="Contact" className="gold-text" />
          </h2>
        </div>

        <ScrollTilt className="ticket">
            <div className="ticket-grid">
              <div className="ticket-main">
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <Image src="/img/hb-logo.webp" alt="" width={64} height={64} />
                  <div>
                    <div className="font-brand gold-text" style={{ fontSize: "clamp(20px, 2.4vw, 28px)", fontWeight: 700, lineHeight: 1.1 }}>HB Excellence Awards</div>
                    <div style={{ fontSize: 11, letterSpacing: ".4em", color: "var(--muted)" }}>EDITION 1</div>
                  </div>
                </div>
                <div style={{ display: "grid", gap: 16, marginTop: 30 }}>
                  {rows.map((r) => (
                    <div key={r.label} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                      <span style={{ width: 42, height: 42, borderRadius: 12, flexShrink: 0, display: "grid", placeItems: "center", border: "1px solid var(--line-strong)", color: "var(--gold-2)" }}><r.icon size={20} /></span>
                      <div>
                        <div style={{ fontSize: 10.5, letterSpacing: ".3em", color: "var(--muted)", textTransform: "uppercase" }}>{r.label}</div>
                        <div style={{ fontWeight: 600, fontSize: 16 }}>{r.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: 30 }}><Countdown compact /></div>
              </div>

              <div className="ticket-perf ticket-side">
                <Magnetic strength={0.2}>
                  <a className="btn btn-gold" style={{ width: "100%" }} target="_blank" rel="noopener" href={whatsappLink("Hi! HB Excellence Awards – Edition 1")}>
                    <Icon.whatsapp size={18} /> WhatsApp
                  </a>
                </Magnetic>
                <a className="btn btn-ghost" href={`tel:+${EVENT.phoneRaw}`}>
                  <Icon.phone size={18} /> Call
                </a>
                <div style={{ display: "grid", gap: 10, marginTop: 6, fontSize: 14.5 }}>
                  <a href={`tel:+${EVENT.phoneRaw}`} style={{ display: "flex", gap: 10, alignItems: "center" }}><Icon.phone size={18} style={{ color: "var(--gold-2)" }} />{EVENT.phone}</a>
                  <a href={`mailto:${EVENT.email}`} style={{ display: "flex", gap: 10, alignItems: "center", wordBreak: "break-all" }}><Icon.mail size={18} style={{ color: "var(--gold-2)", flexShrink: 0 }} />{EVENT.email}</a>
                </div>
              </div>
            </div>
        </ScrollTilt>
      </div>
      <style>{`
        .ticket-grid { display: grid; }
        .ticket-main { padding: clamp(24px, 4vw, 48px); }
        .ticket-side { padding: clamp(24px, 4vw, 48px); display: grid; gap: 14px; align-content: center; border-top: 2px dashed rgba(214,160,67,.35); }
        .ticket-side::before { left: -18px; top: -18px; }
        .ticket-side::after { right: -18px; top: -18px; }
        @media (min-width: 900px) {
          .ticket-grid { grid-template-columns: 1.3fr 1fr; }
          .ticket-side { border-top: 0; border-left: 2px dashed rgba(214,160,67,.35); }
          .ticket-side::before { left: -18px; top: -18px; }
          .ticket-side::after { left: -18px; right: auto; top: auto; bottom: -18px; }
        }
      `}</style>
    </section>
  );
}
