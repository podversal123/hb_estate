"use client";

import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Arch portrait card. On entering view: the arch opens from the bottom,
 * the portrait rises into place, then the nameplate settles.
 * While scrolling, the portrait drifts slightly (parallax).
 */
export function PersonCard({
  name, role, img, note, aspect = "3 / 4", sizes = "(max-width: 640px) 80vw, 320px", children, priority,
}: {
  name: string; role?: string; img: string; note?: string; aspect?: string; sizes?: string; children?: ReactNode; priority?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], [10, -10]);

  return (
    <motion.article
      ref={ref}
      className="person-card"
      style={{ position: "relative" }}
      initial="hide"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
    >
      <motion.div
        className="arch"
        style={{ aspectRatio: aspect }}
        variants={{
          hide: { clipPath: "inset(100% 0% 0% 0% round 999px 999px 26px 26px)" },
          show: { clipPath: "inset(0% 0% 0% 0% round 999px 999px 26px 26px)" },
        }}
        transition={{ duration: 1.1, ease: EASE }}
      >
        <motion.div style={{ position: "absolute", inset: 0, y: drift }}>
          <div className="portrait">
            <motion.div
              style={{ position: "absolute", inset: 0 }}
              variants={{ hide: { y: "18%", scale: 1.08, opacity: 0 }, show: { y: "0%", scale: 1, opacity: 1 } }}
              transition={{ duration: 1.2, delay: 0.15, ease: EASE }}
            >
              <Image src={img} alt={name} fill sizes={sizes} priority={priority} style={{ objectFit: "contain", objectPosition: "50% 100%" }} />
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
      <motion.div
        className="nameplate"
        variants={{ hide: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
        transition={{ duration: 0.8, delay: 0.45, ease: EASE }}
      >
        <span className="gold-text">{name}</span>
      </motion.div>
      {role && (
        <motion.p
          variants={{ hide: { opacity: 0 }, show: { opacity: 1 } }}
          transition={{ duration: 0.8, delay: 0.6 }}
          style={{ textAlign: "center", margin: "12px 0 0", fontSize: 11, letterSpacing: ".3em", textTransform: "uppercase", color: "var(--muted)" }}
        >
          {role}
        </motion.p>
      )}
      {note && (
        <motion.p
          variants={{ hide: { opacity: 0 }, show: { opacity: 1 } }}
          transition={{ duration: 0.8, delay: 0.7 }}
          style={{ textAlign: "center", margin: "6px 0 0", fontSize: 12, letterSpacing: ".2em", textTransform: "uppercase", color: "var(--gold-2)" }}
        >
          {note}
        </motion.p>
      )}
      {children}
    </motion.article>
  );
}
