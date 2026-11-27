import Image from "next/image";
import { REAL_HOMEZ, FEATURED_SPONSORS, BRAND_SPONSORS, LOGO_WALL } from "@/data/event";
import { SectionHead } from "../ui/SectionHead";
import { Reveal } from "../ui/Reveal";
import { ClipReveal, CharReveal, Scroll3D } from "../motion/Motion";
import { Tilt } from "../ui/Tilt";
import { ZoomButton } from "../ui/Lightbox";
import { PersonCard } from "../ui/PersonCard";
import { Icon } from "../Icons";

function RealHomezMark({ size = 1 }: { size?: number }) {
  return (
    <div style={{ display: "inline-grid", justifyItems: "center", transform: `scale(${size})`, transformOrigin: "left center" }} aria-label="Real Homez — We Deliver Your Dreams">
      <svg width="190" height="34" viewBox="0 0 190 34" aria-hidden>
        <path d="M10 32 95 3l85 29" fill="none" stroke="url(#rh)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="88" y="14" width="14" height="12" fill="url(#rh)" />
        <defs><linearGradient id="rh" x1="0" x2="1"><stop offset="0" stopColor="#f3d283" /><stop offset=".5" stopColor="#ffc93c" /><stop offset="1" stopColor="#d6a043" /></linearGradient></defs>
      </svg>
      <span style={{ fontFamily: "var(--font-manrope)", fontWeight: 800, fontSize: 40, lineHeight: 1, color: "#ffc93c", letterSpacing: "-.01em" }}>Real Homez</span>
      <span style={{ fontWeight: 700, fontSize: 14, color: "#ffc93c", marginTop: 4 }}>{REAL_HOMEZ.tagline}</span>
    </div>
  );
}

function LogoPlaque({ name, src, dark }: { name: string; src: string; dark?: boolean }) {
  return (
    <div className="logo-plaque" title={name} style={dark ? { background: "#0b0a0c" } : undefined}>
      {src ? (
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          <Image src={src} alt={name} fill sizes="200px" style={{ objectFit: "contain" }} />
        </div>
      ) : (
        <span style={{ fontWeight: 800, fontSize: 24, color: "#b07a10" }}>Real Homez</span>
      )}
    </div>
  );
}

export function Sponsors() {
  const half = Math.ceil(LOGO_WALL.length / 2);
  return (
    <section id="sponsors" className="section" style={{ overflow: "hidden" }}>
      <div className="site-wrap">
        <SectionHead title="Our Sponsors" />

        {/* ── Real Homez ─────────────────────────────── */}
        <div className="rh-wrap glass gold-border">
          <div className="rh-head">
            <Reveal y={20}><span className="eyebrow">Our Sponsor · {REAL_HOMEZ.company}</span></Reveal>
            <Reveal delay={0.1}><div style={{ marginTop: 22 }}><RealHomezMark /></div></Reveal>
            <h3 style={{ margin: "30px 0 0", lineHeight: 1 }}>
              <span className="h-italic" style={{ display: "block", fontSize: "clamp(28px, 3.4vw, 44px)" }}><CharReveal text={REAL_HOMEZ.headline[0]} /></span>
              <span className="font-display gold-text" style={{ display: "block", fontSize: "clamp(44px, 6vw, 84px)", fontWeight: 700, letterSpacing: "-.01em" }}>{REAL_HOMEZ.headline[1]}</span>
              <span className="font-serif" style={{ display: "block", fontSize: "clamp(22px, 2.6vw, 34px)", color: "var(--ink)", marginTop: 6 }}>{REAL_HOMEZ.headline[2]}</span>
            </h3>
            <div className="rh-people">
              {REAL_HOMEZ.people.map((p, i) => (
                <PersonCard key={p.name} name={p.name} role={p.role} img={p.img} sizes="(max-width: 640px) 44vw, 220px" />
              ))}
            </div>
          </div>

          <div className="rh-projects no-scrollbar">
            {REAL_HOMEZ.projects.map((pr, i) => (
              <Scroll3D key={pr.name} className="rh-proj" rx={60} y={70 + i * 40} scaleFrom={0.88} origin="50% 100%" end={`center ${84 - i * 7}%`}>
                <Tilt className="rh-card" max={7}>
                  <ZoomButton src={pr.img} alt={`Real Homez — ${pr.name}`}>
                    <div className="rh-img">
                      <Image src={pr.img} alt={pr.name} fill sizes="(max-width: 1024px) 80vw, 360px" style={{ objectFit: "cover", objectPosition: pr.pos }} />
                      <span className="rh-zoom"><Icon.arrow size={14} /> View</span>
                    </div>
                  </ZoomButton>
                  <div style={{ padding: "18px 20px 22px" }}>
                    <h4 className="font-display gold-text" style={{ margin: 0, fontSize: 22 }}>{pr.name}</h4>
                    <p style={{ margin: "2px 0 12px", color: "var(--muted)", fontSize: 13, letterSpacing: ".08em" }}>{pr.place}</p>
                    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 6 }}>
                      {pr.points.map((pt) => (
                        <li key={pt} style={{ display: "flex", gap: 8, fontSize: 13.5 }}><Icon.check size={16} style={{ color: "var(--gold-2)", flexShrink: 0, marginTop: 3 }} />{pt}</li>
                      ))}
                    </ul>
                  </div>
                </Tilt>
              </Scroll3D>
            ))}
          </div>
        </div>

        {/* ── Featured sponsors ─────────────────────── */}
        <div className="feat-list">
          {FEATURED_SPONSORS.map((s, i) => (
            <div key={s.key} className={`feat-row ${i % 2 ? "rev" : ""}`}>
              <Scroll3D ry={i % 2 ? -50 : 50} rx={8} y={60} origin={i % 2 ? "100% 50%" : "0% 50%"}>
                <ClipReveal className="feat-poster" from={i % 2 ? "left" : "center"} style={{ aspectRatio: s.key === "royal-tadka" ? "4 / 5" : "5 / 7" }}>
                  <ZoomButton src={s.img} alt={s.name} style={{ position: "absolute", inset: 0 }}>
                    <Image src={s.img} alt={`${s.name} poster`} fill sizes="(max-width: 1024px) 92vw, 520px" style={{ objectFit: "cover" }} />
                    <span className="rh-zoom"><Icon.arrow size={14} /> View</span>
                  </ZoomButton>
                </ClipReveal>
              </Scroll3D>

              <div>
                <Reveal y={20}><span className="eyebrow">Our Sponsor</span></Reveal>
                {"logo" in s && s.logo && (
                  <Reveal delay={0.05}>
                    <div className="logo-plaque" style={{ display: "inline-grid", marginTop: 20, height: 84, minWidth: 0 }}>
                      <Image src={s.logo} alt={`${s.name} logo`} width={260} height={90} style={{ width: "auto", maxHeight: 60 }} />
                    </div>
                  </Reveal>
                )}
                <h3 className="font-display" style={{ margin: "20px 0 0", fontSize: "clamp(32px, 4.4vw, 58px)", lineHeight: 1.04 }}>
                  <CharReveal text={s.name} className="gold-text" stagger={0.022} />
                </h3>
                <Reveal delay={0.15}><p style={{ fontSize: 13, letterSpacing: ".3em", textTransform: "uppercase", color: "var(--gold-2)", margin: "12px 0 0" }}>{s.by}</p></Reveal>
                <Reveal delay={0.2}><p style={{ margin: "16px 0 0", fontWeight: 600, color: "var(--ink)" }}>{s.tagline}</p></Reveal>
                <Reveal delay={0.25}><p style={{ margin: "6px 0 0", color: "var(--muted)" }}>{s.sub}</p></Reveal>

                {"price" in s && s.price && (
                  <Reveal delay={0.3}>
                    <div className="price-tag">
                      <span style={{ fontSize: 11, letterSpacing: ".3em", textTransform: "uppercase", color: "#3b2706" }}>{s.price.label}</span>
                      <span className="font-display" style={{ fontSize: "clamp(32px, 4vw, 46px)", fontWeight: 700, lineHeight: 1 }}>{s.price.value}</span>
                      <span style={{ fontSize: 13, fontWeight: 600 }}>{s.price.unit}</span>
                    </div>
                  </Reveal>
                )}

                <ul style={{ listStyle: "none", padding: 0, margin: "26px 0 0", display: "grid", gap: 10 }}>
                  {s.points.map((pt, k) => (
                    <Reveal key={pt} delay={0.3 + k * 0.05} y={14} blur={false}>
                      <li style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                        <span style={{ flexShrink: 0, marginTop: 2, width: 22, height: 22, borderRadius: 7, display: "grid", placeItems: "center", background: "var(--gold-flat)", color: "#1a1206" }}><Icon.check size={14} /></span>
                        <span style={{ fontSize: 15 }}>{pt}</span>
                      </li>
                    </Reveal>
                  ))}
                </ul>

                {"contact" in s && s.contact && (
                  <Reveal delay={0.45}>
                    <div className="glass" style={{ marginTop: 26, padding: 18, borderRadius: 18, display: "grid", gap: 10, fontSize: 14 }}>
                      <span style={{ display: "flex", gap: 10 }}><Icon.pin size={18} style={{ color: "var(--gold-2)", flexShrink: 0 }} />{s.contact.address}</span>
                      <a href={`tel:+91${s.contact.phone}`} style={{ display: "flex", gap: 10, color: "var(--gold-1)", fontWeight: 700 }}><Icon.phone size={18} style={{ color: "var(--gold-2)" }} />+91 {s.contact.phone}</a>
                    </div>
                  </Reveal>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* ── Brand sponsors ───────────────────────── */}
        <div style={{ marginTop: "clamp(90px, 10vw, 150px)" }}>
          <SectionHead eyebrow="Together for a Brighter Tomorrow" title="Brand Sponsors" />

          <div className="brand-duo">
            {[{ n: "Veeere", s: "/img/logo-veeere.webp" }, { n: "Deepak — Since 1971", s: "/img/logo-deepak-v2.webp" }].map((b, i) => (
              <Scroll3D key={b.n} rx={-75} y={40} origin="50% 0%" end={`center ${72 - i * 8}%`}>
                <Tilt className="brand-big" max={10}>
                  <div style={{ position: "absolute", inset: "8%" }}>
                    <Image src={b.s} alt={b.n} fill sizes="(max-width: 768px) 45vw, 340px" style={{ objectFit: "contain" }} />
                  </div>
                </Tilt>
              </Scroll3D>
            ))}
          </div>

          <div className="brand-grid">
            {BRAND_SPONSORS.map((b, i) => (
              <Scroll3D key={b.name} ry={i === 0 ? 40 : i === 2 ? -40 : 0} rx={i === 1 ? 45 : 0} y={80} origin={i === 0 ? "0% 50%" : i === 2 ? "100% 50%" : "50% 100%"} end={`center ${70 - i * 5}%`}>
                <Tilt className="glass gold-border brand-card" max={6}>
                  <div className="logo-plaque" style={{ position: "relative", height: 84, width: "100%", minWidth: 0, background: b.darkLogo ? "#0b0a0c" : undefined }}>
                    <div style={{ position: "absolute", inset: b.darkLogo ? "6px 20%" : "12px 16px" }}>
                      <Image src={b.logo} alt={`${b.name} logo`} fill sizes="300px" style={{ objectFit: "contain" }} />
                    </div>
                  </div>
                  <div className="brand-person">
                    <Image src={b.img} alt={b.person} fill sizes="(max-width: 768px) 80vw, 340px" style={{ objectFit: "contain", objectPosition: "50% 100%" }} />
                  </div>
                  <div className="nameplate" style={{ marginTop: -24 }}><span className="gold-text">{b.person}</span></div>
                  {b.text && <p style={{ textAlign: "center", margin: "14px 0 0", fontSize: 13.5, color: "var(--muted)" }}>{b.text}</p>}
                  {b.quote && <p style={{ textAlign: "center", margin: "8px 0 0", fontSize: 12, letterSpacing: ".2em", textTransform: "uppercase", color: "var(--gold-2)" }}>{b.quote}</p>}
                  {b.gallery && (
                    <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 14 }}>
                      {b.gallery.map((g) => (
                        <ZoomButton key={g} src={g} alt={`${b.name} collection`} style={{ width: 68 }}>
                          <div style={{ position: "relative", width: 68, height: 84, borderRadius: 10, overflow: "hidden", border: "1px solid var(--line-strong)" }}>
                            <Image src={g} alt="" fill sizes="68px" style={{ objectFit: "cover" }} />
                          </div>
                        </ZoomButton>
                      ))}
                    </div>
                  )}
                </Tilt>
              </Scroll3D>
            ))}
          </div>
        </div>

        {/* ── Logo wall ────────────────────────────── */}
        <Reveal>
          <p className="eyebrow center" style={{ display: "flex", justifyContent: "center", margin: "clamp(80px, 9vw, 130px) 0 28px" }}>Sponsors</p>
        </Reveal>
      </div>
      <div style={{ display: "grid", gap: 16 }}>
        {[LOGO_WALL.slice(0, half), LOGO_WALL.slice(half)].map((row, r) => (
          <div key={r} className={`marquee ${r ? "reverse" : ""}`}>
            {[0, 1].map((k) => (
              <div key={k} className="marquee-track pausable" aria-hidden={k === 1} style={{ ["--dur" as string]: "42s", ["--gap" as string]: "16px" }}>
                {row.map((l) => <LogoPlaque key={l.name} {...l} />)}
                {row.map((l) => <LogoPlaque key={l.name + "b"} {...l} />)}
              </div>
            ))}
          </div>
        ))}
      </div>

      <style>{`
        .rh-wrap { border-radius: 32px; padding: clamp(24px, 4vw, 56px); display: grid; gap: clamp(36px, 5vw, 60px); background: #0f0d10; }
        .rh-people { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 36px; max-width: 480px; }
        .rh-people .person-card p { font-size: 9.5px !important; letter-spacing: .22em !important; }
        .rh-people .nameplate { white-space: nowrap; font-size: clamp(12px, 3.4vw, 17px); padding: 8px 14px; }
        @media (max-width: 640px) { .rh-wrap { padding: 20px 16px; border-radius: 24px; } }
        .rh-projects { display: flex; gap: 14px; overflow-x: auto; scroll-snap-type: x mandatory; padding-bottom: 6px; }
        .rh-proj { flex: 0 0 min(78%, 340px); scroll-snap-align: start; }
        .rh-card { position: relative; height: 100%; border-radius: 22px; overflow: hidden; background: #0d0b0a; border: 1px solid var(--line); }
        .rh-img { position: relative; aspect-ratio: 16 / 11; overflow: hidden; }
        .rh-img img { transition: transform 1.2s var(--ease); }
        .rh-card:hover .rh-img img { transform: scale(1.07); }
        .rh-zoom { position: absolute; right: 12px; bottom: 12px; z-index: 2; display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; border-radius: 999px; font-size: 11px; letter-spacing: .14em; text-transform: uppercase; color: var(--gold-1); background: rgba(6,5,7,.75); border: 1px solid var(--line-strong); }
        @media (min-width: 1024px) {
          .rh-head { display: grid; grid-template-columns: 1.15fr 1fr; column-gap: 48px; align-items: start; }
          .rh-head > :not(.rh-people) { grid-column: 1; }
          .rh-people { grid-column: 2; grid-row: 1 / span 3; margin-top: 0 !important; max-width: none !important; align-self: center; }
          .rh-projects { display: grid; grid-template-columns: repeat(3, 1fr); overflow: visible; margin: 0; padding: 0; }
          .rh-proj { flex: none; }
        }

        .feat-list { display: grid; gap: clamp(90px, 11vw, 160px); margin-top: clamp(90px, 11vw, 160px); }
        .feat-row { display: grid; gap: clamp(32px, 5vw, 80px); align-items: center; }
        .feat-poster { position: relative; border-radius: 26px; max-width: 520px; margin-inline: auto; width: 100%; }
        .price-tag { display: inline-grid; gap: 4px; margin-top: 22px; padding: 16px 24px; border-radius: 18px; color: #1a1206; background: #e0b25a; }
        @media (min-width: 1024px) {
          .feat-row { grid-template-columns: 1fr 1fr; }
          .feat-row.rev > :first-child { order: 2; }
        }

        .brand-duo { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(12px, 2vw, 24px); max-width: 760px; margin: 0 auto clamp(40px, 5vw, 64px); }
        .brand-big { position: relative; height: clamp(150px, 22vw, 240px); border-radius: 26px; overflow: hidden; background: #fff; border: 1px solid var(--line); }
        .brand-grid { display: grid; gap: 20px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 290px), 1fr)); }
        .brand-card { border-radius: 26px; padding: 22px 22px 26px; display: grid; justify-items: center; }
        .brand-person { position: relative; width: 100%; aspect-ratio: 1 / 1; margin-top: 14px; border-radius: 999px 999px 20px 20px; overflow: hidden; background: #121013; }
      `}</style>
    </section>
  );
}
