"use client";

import { useEffect, useState } from "react";
import { EVENT, whatsappLink } from "@/data/event";
import { Icon } from "./Icons";

/** Sticky bottom booking bar on phones, appears after the hero. */
export function MobileBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div className="mobile-bar" style={{
      position: "fixed", left: 12, right: 12, bottom: "calc(12px + env(safe-area-inset-bottom))", zIndex: 60,
      gap: 8, padding: 8, borderRadius: 999,
      background: "rgba(12,10,14,.82)", border: "1px solid var(--line-strong)",
      backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)",
      transform: show ? "translateY(0)" : "translateY(140%)", transition: "transform .6s var(--ease)",
    }}>
      <a href={`tel:+${EVENT.phoneRaw}`} aria-label="Call" className="btn btn-ghost" style={{ height: 48, width: 48, padding: 0, flexShrink: 0 }}><Icon.phone size={18} /></a>
      <a href={whatsappLink("Hi! HB Excellence Awards – Edition 1")} target="_blank" rel="noopener" className="btn btn-gold" style={{ height: 48, flex: 1 }}>
        <Icon.whatsapp size={18} /> WhatsApp
      </a>
    </div>
  );
}
