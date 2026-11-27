"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { getLenis } from "./SmoothScroll";

export function Loader() {
  const [done, setDone] = useState(false);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    // Wait for the 3D trophy to actually render so the banner is never empty.
    // Safety net: give up waiting after 9s and show the page anyway.
    const w = window as unknown as { __heroReady?: boolean };
    let ready = !!w.__heroReady;
    const onReady = () => { ready = true; };
    window.addEventListener("hero-ready", onReady);
    const started = performance.now();
    let p = 0;
    const id = setInterval(() => {
      const waited = performance.now() - started;
      const cap = ready || waited > 9000 ? 100 : 90;
      p = Math.min(cap, p + Math.random() * 12 + 4);
      setPct(Math.floor(p));
      if (p >= 100) {
        clearInterval(id);
        setTimeout(() => setDone(true), 350);
      }
    }, 120);
    document.documentElement.style.overflow = "hidden";
    getLenis()?.stop();
    return () => { clearInterval(id); window.removeEventListener("hero-ready", onReady); };
  }, []);

  useEffect(() => {
    if (done) {
      document.documentElement.style.overflow = "";
      getLenis()?.start();
      (window as unknown as { __introDone?: boolean }).__introDone = true;
      window.dispatchEvent(new Event("intro-done"));
    }
  }, [done]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
          style={{
            position: "fixed", inset: 0, zIndex: 100, background: "radial-gradient(circle at 50% 45%, #1a130a 0%, #060507 60%)",
            display: "grid", placeItems: "center",
          }}
        >
          <div style={{ display: "grid", justifyItems: "center", gap: 26 }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.7, rotateY: -90 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              style={{ filter: "drop-shadow(0 0 40px rgba(214,160,67,.45))" }}
            >
              <Image src="/img/hb-logo.webp" alt="HB Estates" width={150} height={150} priority />
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.9 }}
              className="eyebrow center" style={{ letterSpacing: ".5em" }}>
              Excellence Awards
            </motion.div>
            <div style={{ width: 200, height: 1, background: "rgba(214,160,67,.2)", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", inset: 0, transformOrigin: "0 50%", transform: `scaleX(${pct / 100})`, background: "linear-gradient(90deg,#a3701f,#fff1c1)", transition: "transform .2s" }} />
            </div>
            <div className="font-brand gold-text" style={{ fontSize: 14, letterSpacing: ".3em", fontVariantNumeric: "tabular-nums" }}>{pct}%</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
