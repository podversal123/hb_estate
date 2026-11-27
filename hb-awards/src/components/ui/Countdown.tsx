"use client";

import { useEffect, useState } from "react";
import { EVENT } from "@/data/event";

type Parts = { d: number; h: number; m: number; s: number };

function diff(target: number): Parts {
  const ms = Math.max(0, target - Date.now());
  return {
    d: Math.floor(ms / 86_400_000),
    h: Math.floor(ms / 3_600_000) % 24,
    m: Math.floor(ms / 60_000) % 60,
    s: Math.floor(ms / 1000) % 60,
  };
}

export function Countdown({ compact = false }: { compact?: boolean }) {
  const [t, setT] = useState<Parts | null>(null);

  useEffect(() => {
    const target = new Date(EVENT.dateISO).getTime();
    const tick = () => setT(diff(target));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const cells: [string, number | undefined][] = [
    ["Days", t?.d], ["Hours", t?.h], ["Minutes", t?.m], ["Seconds", t?.s],
  ];

  return (
    <div style={{ display: "flex", gap: compact ? 8 : 12 }} aria-label="Countdown to the event" role="timer">
      {cells.map(([label, v]) => (
        <div
          key={label}
          className="glass gold-border"
          style={{
            width: compact ? 68 : "clamp(64px, 17vw, 92px)",
            padding: compact ? "10px 0 8px" : "14px 0 10px",
            textAlign: "center",
            borderRadius: 16,
          }}
        >
          <div className="font-brand gold-text" style={{ fontSize: compact ? 24 : "clamp(26px, 5vw, 38px)", fontWeight: 600, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>
            {v === undefined ? "--" : String(v).padStart(2, "0")}
          </div>
          <div style={{ fontSize: compact ? 8.5 : 10, letterSpacing: compact ? ".12em" : ".22em", textTransform: "uppercase", color: "var(--muted)", marginTop: 6 }}>{label}</div>
        </div>
      ))}
    </div>
  );
}
