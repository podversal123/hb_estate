"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "./Icons";
import { scrollToId, getLenis } from "./SmoothScroll";
import { EVENT, whatsappLink } from "@/data/event";

const LINKS = [
  { id: "about", label: "About" },
  { id: "categories", label: "Categories" },
  { id: "celebrities", label: "Celebrities" },
  { id: "honour", label: "Guests" },
  { id: "sponsors", label: "Sponsors" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const l = getLenis();
    if (open) { l?.stop(); document.documentElement.style.overflow = "hidden"; }
    else { l?.start(); document.documentElement.style.overflow = ""; }
  }, [open]);

  const go = (id: string) => { setOpen(false); setTimeout(() => scrollToId(id), open ? 350 : 0); };

  return (
    <>
      <header
        style={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 70, padding: "18px 0" }}
      >
        <nav className="site-wrap" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
          <button onClick={() => go("top")} style={{ display: "flex", alignItems: "center", gap: 12 }} aria-label="HB Estates — back to top">
            <Image src="/img/hb-logo.webp" alt="" width={120} height={120} priority className="nav-logo" style={{ height: "auto" }} />
            <span style={{ lineHeight: 1.05, textAlign: "left" }}>
              <span className="font-brand gold-text nav-name" style={{ display: "block", fontWeight: 700, letterSpacing: ".08em" }}>HB ESTATES</span>
              <span className="nav-sub" style={{ display: "block", color: "var(--muted)" }}>EVENTS | AWARDS | EXCELLENCE</span>
            </span>
          </button>

          <ul className="hidden lg:flex" style={{ gap: 34, listStyle: "none", margin: 0, padding: 0 }}>
            {LINKS.map((l) => (
              <li key={l.id}>
                <button onClick={() => go(l.id)} className="nav-link" style={{ fontSize: 12.5, letterSpacing: ".18em", textTransform: "uppercase", color: "var(--ink)", opacity: 0.82 }}>
                  {l.label}
                </button>
              </li>
            ))}
          </ul>

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <a className="btn btn-gold hidden md:inline-flex" style={{ height: 44, padding: "0 22px", fontSize: 11.5 }}
              href={whatsappLink("Hi! HB Excellence Awards – Edition 1")} target="_blank" rel="noopener">
              WhatsApp
            </a>
            <button className="nav-burger glass" onClick={() => setOpen(true)} aria-label="Open menu"
              style={{ width: 46, height: 46, placeItems: "center", borderRadius: 14, color: "var(--gold-1)" }}>
              <Icon.menu />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 40px) 40px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            style={{ position: "fixed", inset: 0, zIndex: 95, background: "radial-gradient(120% 80% at 100% 0%, #24190c, #060507 60%)", display: "flex", flexDirection: "column" }}
          >
            <div className="site-wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 18 }}>
              <Image src="/img/hb-logo.webp" alt="HB Estates" width={48} height={48} />
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="glass" style={{ width: 46, height: 46, display: "grid", placeItems: "center", borderRadius: 14, color: "var(--gold-1)" }}>
                <Icon.close />
              </button>
            </div>
            <ul className="site-wrap" style={{ listStyle: "none", paddingTop: 0, paddingBottom: 0, marginTop: "auto", marginBottom: "auto", display: "grid", gap: 6 }}>
              {LINKS.map((l, i) => (
                <motion.li key={l.id} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.06, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
                  <button onClick={() => go(l.id)} style={{ display: "flex", alignItems: "baseline", gap: 16, padding: "10px 0", width: "100%", borderBottom: "1px solid var(--line)" }}>
                    <span style={{ fontSize: 12, color: "var(--gold-3)", fontVariantNumeric: "tabular-nums" }}>0{i + 1}</span>
                    <span className="font-display gold-text" style={{ fontSize: "clamp(30px, 9vw, 44px)", fontWeight: 600 }}>{l.label}</span>
                  </button>
                </motion.li>
              ))}
            </ul>
            <div className="site-wrap" style={{ paddingBottom: 32, display: "grid", gap: 12 }}>
              <a className="btn btn-gold" href={whatsappLink("Hi! HB Excellence Awards – Edition 1")} target="_blank" rel="noopener"><Icon.whatsapp size={18} /> WhatsApp</a>
              <a className="btn btn-ghost" href={`tel:+${EVENT.phoneRaw}`}><Icon.phone size={18} /> {EVENT.phone}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
