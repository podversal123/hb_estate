"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode, type CSSProperties } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "../Icons";
import { getLenis } from "../SmoothScroll";

type Item = { src: string; alt: string };
const Ctx = createContext<(i: Item) => void>(() => {});
export const useLightbox = () => useContext(Ctx);

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [item, setItem] = useState<Item | null>(null);
  const open = useCallback((i: Item) => setItem(i), []);

  useEffect(() => {
    if (!item) return;
    getLenis()?.stop();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setItem(null);
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); getLenis()?.start(); };
  }, [item]);

  return (
    <Ctx.Provider value={open}>
      {children}
      <AnimatePresence>
        {item && (
          <motion.div
            role="dialog" aria-modal aria-label={item.alt}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setItem(null)}
            style={{ position: "fixed", inset: 0, zIndex: 98, background: "rgba(4,3,5,.92)", backdropFilter: "blur(10px)", display: "grid", placeItems: "center", padding: 16 }}
          >
            <motion.div
              initial={{ scale: 0.9, y: 30, rotateX: 12 }} animate={{ scale: 1, y: 0, rotateX: 0 }} exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              style={{ position: "relative", width: "min(92vw, 720px)", height: "min(86svh, 1020px)" }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={item.src} alt={item.alt} fill sizes="92vw" style={{ objectFit: "contain" }} />
            </motion.div>
            <button aria-label="Close" onClick={() => setItem(null)} className="glass"
              style={{ position: "fixed", top: 18, right: 18, width: 48, height: 48, borderRadius: 14, display: "grid", placeItems: "center", color: "var(--gold-1)" }}>
              <Icon.close />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}

export function ZoomButton({ src, alt, children, className, style }: { src: string; alt: string; children: ReactNode; className?: string; style?: CSSProperties }) {
  const open = useLightbox();
  return (
    <button type="button" className={className} style={{ display: "block", width: "100%", textAlign: "inherit", cursor: "zoom-in", ...style }} onClick={() => open({ src, alt })} aria-label={`View ${alt}`} data-cursor="View">
      {children}
    </button>
  );
}
