import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { CharReveal } from "../motion/Motion";

export function SectionHead({ eyebrow, title, italic, lead, align = "center" }: {
  eyebrow?: string; title: string; italic?: string; lead?: ReactNode; align?: "center" | "left";
}) {
  return (
    <div className="section-head" style={align === "left" ? { textAlign: "left", justifyItems: "start" } : undefined}>
      {eyebrow && (
        <Reveal y={20}>
          <span className={`eyebrow ${align === "center" ? "center" : ""}`}>{eyebrow}</span>
        </Reveal>
      )}
      <h2 className="h-section">
        <CharReveal text={title} className="gold-text" />
      </h2>
      {italic && (
        <Reveal delay={0.35} y={16}>
          <p className="h-italic" style={{ fontSize: "clamp(20px,2.4vw,30px)", margin: "6px 0 0" }}>{italic}</p>
        </Reveal>
      )}
      {lead && (
        <Reveal delay={0.45} y={16}>
          <p className="lead">{lead}</p>
        </Reveal>
      )}
    </div>
  );
}
