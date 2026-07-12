import { useState, useEffect, useRef } from "react";

/* ─── DATA ───────────────────────────────────────────────── */
const NAV = ["About", "Skills", "Experience", "Projects", "Contact"];

const SKILLS = [
  { cat: "Testing", items: ["Manual Testing", "Functional Testing", "Regression Testing", "Integration Testing", "API Testing", "Ad-hoc Testing", "Usability Testing", "Mobile Testing", "Cross-Platform Testing"] },
  { cat: "Tools", items: ["Jira", "Postman", "MySQL", "MS Excel", "Selenium (Basic)", "DevTools"] },
  { cat: "Languages", items: ["Java", "SQL"] },
  { cat: "Methodologies", items: ["SDLC", "STLC", "Agile (Scrum)"] },
  { cat: "Domains", items: ["Gaming Applications", "Ed-Tech Platforms", "Payment Systems"] },
];

const EXPERIENCE = [
  {
    company: "Capital QA Private Limited",
    role: "Software Test Engineer",
    period: "Dec 2025 – Present",
    domain: "Ed-Tech",
    points: [
      "Validated admin and student modules — widgets, pages, dynamic URLs, course creation, offers, and syllabus.",
      "Executed end-to-end test scenarios covering complete student workflows.",
      "Performed API validation using Bearer tokens and Chrome DevTools.",
      "Ensured accuracy of student data across UI and API layers.",
      "Collaborated with Agile Scrum teams and applied Selenium basics.",
    ],
  },
  {
    company: "Fabzen Technologies Pvt Ltd",
    role: "Software Test Engineer",
    period: "Jan 2024 – Nov 2025",
    domain: "Gaming",
    points: [
      "Performed end-to-end testing of web and mobile gaming applications.",
      "Designed and executed functional, regression, and integration test cases.",
      "Conducted API testing using Postman for real-time game APIs.",
      "Worked in Agile Scrum environment with sprint-based releases.",
    ],
  },
];

const PROJECTS = [
  { name: "Ed-Tech Platform Testing", tag: "Ed-Tech", desc: "Full lifecycle testing, API validation using Bearer tokens, and UI/API data accuracy checks across student and admin modules.", highlights: ["API Validation", "End-to-End", "Bearer Tokens"] },
  { name: "Empire Game", tag: "Gaming", desc: "Functional, performance, and API testing for a real-money gaming app. Reported 40+ high-impact defects improving game stability significantly.", highlights: ["40+ Defects", "Performance Testing", "API Testing"] },
  { name: "Cloudzenia", tag: "Cloud / SaaS", desc: "UI/UX and cross-browser compatibility testing with 100+ test cases covering multiple browsers and device configurations.", highlights: ["100+ Test Cases", "Cross-Browser", "UI/UX"] },
  { name: "PayIt", tag: "Fintech", desc: "Testing for payment transactions and wallet validations, ensuring financial data accuracy and flow integrity across scenarios.", highlights: ["Transactions", "Wallet Testing", "Data Accuracy"] },
];

const STATS = [
  { num: "2.3+", label: "Years Experience" },
  { num: "40+", label: "Defects Reported" },
  { num: "100+", label: "Test Cases Written" },
  { num: "4", label: "Domains Covered" },
];

/* ─── HOOKS ──────────────────────────────────────────────── */
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function useScroll() {
  const [y, setY] = useState(0);
  useEffect(() => {
    const h = () => setY(window.scrollY);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);
  return y;
}

function useTypewriter(words, speed = 80, pause = 1800) {
  const [text, setText] = useState("");
  const [wIdx, setWIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const word = words[wIdx % words.length];
    const timeout = setTimeout(() => {
      if (!deleting) {
        setText(word.slice(0, text.length + 1));
        if (text.length + 1 === word.length) setTimeout(() => setDeleting(true), pause);
      } else {
        setText(word.slice(0, text.length - 1));
        if (text.length === 0) { setDeleting(false); setWIdx(i => i + 1); }
      }
    }, deleting ? speed / 2 : speed);
    return () => clearTimeout(timeout);
  }, [text, deleting, wIdx, words, speed, pause]);
  return text;
}

/* ─── COMPONENTS ─────────────────────────────────────────── */
function SectionLabel({ children }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 56 }}>
      <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: "#4DA8FF", letterSpacing: "0.2em", textTransform: "uppercase" }}>{children}</span>
      <div style={{ flex: 1, height: 1, background: "linear-gradient(90deg,#1E3A5F,transparent)" }} />
    </div>
  );
}

function FadeUp({ children, delay = 0, style = {} }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(36px)",
      transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      ...style
    }}>
      {children}
    </div>
  );
}

function FadeLeft({ children, delay = 0 }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateX(0)" : "translateX(-36px)",
      transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
    }}>
      {children}
    </div>
  );
}

/* ─── MAIN ───────────────────────────────────────────────── */
export default function Portfolio() {
  const scrollY = useScroll();
  const typed = useTypewriter(["Software Test Engineer", "QA Specialist", "API Testing Expert", "Bug Hunter"]);
  const [activeNav, setActiveNav] = useState("About");
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredProject, setHoveredProject] = useState(null);

  const scrollProgress = Math.min(scrollY / (document.documentElement?.scrollHeight - window.innerHeight || 1), 1);

  useEffect(() => {
    const sections = NAV.map(n => document.getElementById(n.toLowerCase()));
    const onScroll = () => {
      sections.forEach((s, i) => {
        if (s && s.getBoundingClientRect().top < 120) setActiveNav(NAV[i]);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  /* ── Inline styles (CSS vars via style tags would need a workaround; we inline) ── */
  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;600&family=Space+Mono:wght@400;700&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body { background: #04080F; color: #CBD5E1; font-family: 'DM Sans', sans-serif; overflow-x: hidden; }
    ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: #04080F; } ::-webkit-scrollbar-thumb { background: #1E3A5F; border-radius: 2px; }
    ::selection { background: #1A56DB33; color: #fff; }
    a { color: inherit; text-decoration: none; }
    @keyframes float { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-20px) rotate(3deg)} }
    @keyframes pulse-ring { 0%{transform:scale(0.8);opacity:1} 100%{transform:scale(2);opacity:0} }
    @keyframes scan { 0%{transform:translateY(-100%)} 100%{transform:translateY(100vh)} }
    @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
    @keyframes shimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }
    @keyframes grid-move { 0%{background-position:0 0} 100%{background-position:60px 60px} }
  `;

  return (
    <>
      <style>{css}</style>

      {/* SCAN LINE */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 9999, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, right: 0, height: 2, background: "linear-gradient(90deg,transparent,rgba(77,168,255,0.06),transparent)", animation: "scan 8s linear infinite" }} />
      </div>

      {/* SCROLL PROGRESS */}
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, height: 2, zIndex: 1000, background: "#0A1628" }}>
        <div style={{ height: "100%", width: `${scrollProgress * 100}%`, background: "linear-gradient(90deg,#1A56DB,#4DA8FF)", transition: "width 0.1s linear" }} />
      </div>

      {/* ANIMATED GRID BG */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
        backgroundImage: "linear-gradient(rgba(30,58,95,0.15) 1px,transparent 1px),linear-gradient(90deg,rgba(30,58,95,0.15) 1px,transparent 1px)",
        backgroundSize: "60px 60px", animation: "grid-move 20s linear infinite"
      }} />

      {/* GLOW BLOBS */}
      <div style={{ position: "fixed", top: "20%", left: "-10%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle,rgba(26,86,219,0.08) 0%,transparent 70%)", pointerEvents: "none", zIndex: 0 }} />
      <div style={{ position: "fixed", bottom: "10%", right: "-10%", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle,rgba(77,168,255,0.05) 0%,transparent 70%)", pointerEvents: "none", zIndex: 0 }} />

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 2, left: 0, right: 0, zIndex: 500,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 clamp(20px,5vw,60px)", height: 68,
        background: scrollY > 40 ? "rgba(4,8,15,0.92)" : "transparent",
        backdropFilter: scrollY > 40 ? "blur(20px)" : "none",
        borderBottom: scrollY > 40 ? "1px solid rgba(30,58,95,0.5)" : "1px solid transparent",
        transition: "all 0.4s ease",
      }}>
        <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 26, letterSpacing: 3, color: "#4DA8FF" }}>
          RB<span style={{ color: "#1A56DB" }}>.</span>
        </div>

        {/* Desktop nav */}
        <div style={{ display: "flex", gap: 36, alignItems: "center" }} className="desktop-nav">
          {NAV.map(n => (
            <button key={n} onClick={() => scrollTo(n)}
              style={{
                background: "none", border: "none", cursor: "pointer",
                fontFamily: "'Space Mono', monospace", fontSize: 11,
                letterSpacing: "0.12em", textTransform: "uppercase",
                color: activeNav === n ? "#4DA8FF" : "#64748B",
                transition: "color 0.2s",
                borderBottom: activeNav === n ? "1px solid #4DA8FF" : "1px solid transparent",
                paddingBottom: 2,
              }}>
              {n}
            </button>
          ))}
          <a href="mailto:buddarthirahul@gmail.com"
            style={{
              fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: "0.1em",
              textTransform: "uppercase", padding: "8px 18px",
              border: "1px solid #1A56DB", color: "#4DA8FF", borderRadius: 2,
              transition: "all 0.2s",
            }}
            onMouseEnter={e => { e.target.style.background = "#1A56DB"; e.target.style.color = "#fff"; }}
            onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.color = "#4DA8FF"; }}>
            Hire Me
          </a>
        </div>

        {/* Hamburger */}
        <button onClick={() => setMenuOpen(o => !o)} style={{ background: "none", border: "none", cursor: "pointer", display: "none", flexDirection: "column", gap: 5, padding: 6 }} id="hamburger">
          {[0, 1, 2].map(i => (
            <span key={i} style={{ width: 22, height: 1.5, background: "#4DA8FF", display: "block", transition: "all 0.3s", transform: menuOpen ? (i === 0 ? "translateY(6.5px) rotate(45deg)" : i === 2 ? "translateY(-6.5px) rotate(-45deg)" : "scaleX(0)") : "none" }} />
          ))}
        </button>
      </nav>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div style={{ position: "fixed", inset: 0, zIndex: 400, background: "rgba(4,8,15,0.97)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 32 }}>
          {NAV.map(n => (
            <button key={n} onClick={() => scrollTo(n)} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Bebas Neue', cursive", fontSize: 48, letterSpacing: 4, color: activeNav === n ? "#4DA8FF" : "#1E3A5F" }}>
              {n}
            </button>
          ))}
        </div>
      )}

      <div style={{ position: "relative", zIndex: 1 }}>

        {/* ══ HERO ══════════════════════════════════════════════ */}
        <section id="about" style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "120px clamp(20px,7vw,80px) 80px" }}>
          <div style={{ maxWidth: 900, width: "100%" }}>

            <div style={{ display: "inline-flex", alignItems: "center", gap: 10, border: "1px solid #1E3A5F", background: "rgba(26,86,219,0.08)", padding: "6px 16px", borderRadius: 2, marginBottom: 32, fontFamily: "'Space Mono',monospace", fontSize: 11, color: "#4DA8FF", letterSpacing: "0.14em", textTransform: "uppercase" }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#4DA8FF", animation: "blink 1.4s infinite" }} />
              Open to Opportunities
            </div>

            <h1 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "clamp(56px,10vw,120px)", lineHeight: 0.95, letterSpacing: 2, color: "#fff", marginBottom: 24 }}>
              Rahul<br />
              <span style={{ WebkitTextStroke: "1px #1A56DB", color: "transparent" }}>Buddarthi</span>
            </h1>

            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28, height: 40 }}>
              <div style={{ width: 3, height: 32, background: "linear-gradient(180deg,#1A56DB,#4DA8FF)", borderRadius: 2 }} />
              <span style={{ fontFamily: "'Space Mono',monospace", fontSize: "clamp(14px,2.5vw,20px)", color: "#4DA8FF", letterSpacing: 1 }}>
                {typed}<span style={{ animation: "blink 0.8s infinite" }}>|</span>
              </span>
            </div>

            <p style={{ fontSize: 15, color: "#64748B", maxWidth: 520, lineHeight: 1.9, marginBottom: 48 }}>
              2.3 years of experience in manual, web, mobile & API testing across Gaming and Ed-Tech domains. I break software so users don't have to.
            </p>

            <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 64 }}>
              <button onClick={() => scrollTo("Projects")}
                style={{ padding: "14px 32px", background: "linear-gradient(135deg,#1A56DB,#0E3A9A)", border: "none", color: "#fff", fontFamily: "'Space Mono',monospace", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", borderRadius: 2, transition: "all 0.25s" }}
                onMouseEnter={e => e.target.style.transform = "translateY(-2px)"}
                onMouseLeave={e => e.target.style.transform = "translateY(0)"}>
                View Projects →
              </button>
              <a href="mailto:buddarthirahul@gmail.com"
                style={{ padding: "14px 32px", background: "transparent", border: "1px solid #1E3A5F", color: "#CBD5E1", fontFamily: "'Space Mono',monospace", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", borderRadius: 2, display: "inline-block", transition: "border-color 0.2s" }}
                onMouseEnter={e => e.target.style.borderColor = "#4DA8FF"}
                onMouseLeave={e => e.target.style.borderColor = "#1E3A5F"}>
                Get In Touch
              </a>
            </div>

            {/* Stats */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(120px,1fr))", gap: 2, maxWidth: 600 }}>
              {STATS.map((s, i) => (
                <div key={i} style={{ background: "rgba(10,22,40,0.8)", border: "1px solid #0F2240", padding: "20px 16px", transition: "border-color 0.3s" }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = "#1A56DB"}
                  onMouseLeave={e => e.currentTarget.style.borderColor = "#0F2240"}>
                  <div style={{ fontFamily: "'Bebas Neue',cursive", fontSize: 36, color: "#4DA8FF", lineHeight: 1, marginBottom: 4 }}>{s.num}</div>
                  <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 10, color: "#374151", textTransform: "uppercase", letterSpacing: "0.1em" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Floating badge */}
          <div style={{ position: "absolute", right: "clamp(20px,8vw,120px)", top: "50%", transform: "translateY(-50%)", animation: "float 6s ease-in-out infinite", display: "none" }} id="hero-badge">
            <div style={{ width: 160, height: 160, borderRadius: "50%", border: "1px solid #1E3A5F", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "rgba(10,22,40,0.9)", backdropFilter: "blur(10px)" }}>
              <div style={{ fontFamily: "'Bebas Neue',cursive", fontSize: 48, color: "#4DA8FF", lineHeight: 1 }}>QA</div>
              <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, color: "#374151", letterSpacing: "0.15em" }}>ENGINEER</div>
            </div>
          </div>
        </section>

        {/* MARQUEE */}
        <div style={{ borderTop: "1px solid #0F2240", borderBottom: "1px solid #0F2240", background: "rgba(10,22,40,0.6)", overflow: "hidden", padding: "12px 0" }}>
          <div style={{ display: "flex", animation: "marquee 22s linear infinite", whiteSpace: "nowrap" }}>
            {[...Array(3)].map((_, r) => (
              ["Manual Testing", "API Testing", "Jira", "Postman", "Selenium", "Agile Scrum", "MySQL", "Regression Testing", "Mobile Testing", "Defect Management"].map((t, i) => (
                <span key={`${r}-${i}`} style={{ display: "inline-flex", alignItems: "center", gap: 16, padding: "0 32px", fontFamily: "'Space Mono',monospace", fontSize: 11, color: "#1E3A5F", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                  <span style={{ width: 4, height: 4, borderRadius: "50%", background: "#1A56DB", flexShrink: 0 }} />
                  {t}
                </span>
              ))
            ))}
          </div>
          <style>{`@keyframes marquee{0%{transform:translateX(0)}100%{transform:translateX(-33.33%)}}`}</style>
        </div>

        {/* ══ SKILLS ═══════════════════════════════════════════ */}
        <section id="skills" style={{ padding: "100px clamp(20px,7vw,80px)" }}>
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <FadeUp><SectionLabel>02 — Technical Skills</SectionLabel></FadeUp>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 2 }}>
              {SKILLS.map((g, i) => (
                <FadeUp key={g.cat} delay={i * 80}>
                  <div style={{ background: "rgba(10,22,40,0.7)", border: "1px solid #0F2240", padding: "28px 24px", height: "100%", transition: "border-color 0.3s, transform 0.3s" }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "#1A56DB"; e.currentTarget.style.transform = "translateY(-4px)"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "#0F2240"; e.currentTarget.style.transform = "translateY(0)"; }}>
                    <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 10, color: "#1A56DB", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 16 }}>{g.cat}</div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {g.items.map(item => (
                        <span key={item} style={{ background: "rgba(26,86,219,0.08)", border: "1px solid #0F2240", padding: "4px 12px", fontSize: 12, color: "#94A3B8", borderRadius: 2, transition: "all 0.2s" }}
                          onMouseEnter={e => { e.target.style.borderColor = "#4DA8FF"; e.target.style.color = "#4DA8FF"; }}
                          onMouseLeave={e => { e.target.style.borderColor = "#0F2240"; e.target.style.color = "#94A3B8"; }}>
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* ══ EXPERIENCE ════════════════════════════════════════ */}
        <section id="experience" style={{ padding: "100px clamp(20px,7vw,80px)", background: "rgba(8,16,32,0.6)", borderTop: "1px solid #0F2240", borderBottom: "1px solid #0F2240" }}>
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <FadeUp><SectionLabel>03 — Work Experience</SectionLabel></FadeUp>
            <div style={{ position: "relative" }}>
              <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 1, background: "linear-gradient(180deg,#1A56DB,#0F2240)" }} />
              {EXPERIENCE.map((exp, i) => (
                <FadeLeft key={i} delay={i * 120}>
                  <div style={{ paddingLeft: 36, paddingBottom: 56, position: "relative" }}>
                    {/* Dot */}
                    <div style={{ position: "absolute", left: -5, top: 6, width: 11, height: 11, borderRadius: "50%", background: "#1A56DB", border: "2px solid #04080F", boxShadow: "0 0 0 4px rgba(26,86,219,0.15)" }} />
                    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 8, marginBottom: 8 }}>
                      <div>
                        <div style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 600, fontSize: 18, color: "#E2E8F0", marginBottom: 2 }}>{exp.role}</div>
                        <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 12, color: "#1A56DB" }}>{exp.company}</div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, color: "#374151", marginBottom: 4 }}>{exp.period}</div>
                        <span style={{ fontFamily: "'Space Mono',monospace", fontSize: 10, color: "#4DA8FF", border: "1px solid #1E3A5F", padding: "2px 10px", borderRadius: 2 }}>{exp.domain}</span>
                      </div>
                    </div>
                    <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 8, marginTop: 16 }}>
                      {exp.points.map((p, j) => (
                        <li key={j} style={{ display: "flex", gap: 12, fontSize: 13.5, color: "#64748B", lineHeight: 1.7 }}>
                          <span style={{ color: "#1A56DB", flexShrink: 0, marginTop: 3 }}>▸</span>
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </FadeLeft>
              ))}
            </div>
          </div>
        </section>

        {/* ══ PROJECTS ══════════════════════════════════════════ */}
        <section id="projects" style={{ padding: "100px clamp(20px,7vw,80px)" }}>
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <FadeUp><SectionLabel>04 — Projects</SectionLabel></FadeUp>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 2 }}>
              {PROJECTS.map((p, i) => (
                <FadeUp key={p.name} delay={i * 80}>
                  <div
                    style={{ background: "rgba(10,22,40,0.8)", border: "1px solid #0F2240", padding: "36px 32px", height: "100%", position: "relative", overflow: "hidden", cursor: "default", transition: "border-color 0.3s, transform 0.35s" }}
                    onMouseEnter={e => { setHoveredProject(i); e.currentTarget.style.borderColor = "#1A56DB"; e.currentTarget.style.transform = "translateY(-6px)"; }}
                    onMouseLeave={e => { setHoveredProject(null); e.currentTarget.style.borderColor = "#0F2240"; e.currentTarget.style.transform = "translateY(0)"; }}>

                    {/* Top bar */}
                    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg,#1A56DB,#4DA8FF)", transform: hoveredProject === i ? "scaleX(1)" : "scaleX(0)", transformOrigin: "left", transition: "transform 0.4s ease" }} />

                    <div style={{ fontFamily: "'Bebas Neue',cursive", fontSize: 56, color: "#0F2240", lineHeight: 1, marginBottom: 16, transition: "color 0.3s", ...(hoveredProject === i ? { color: "#0A1628" } : {}) }}>0{i + 1}</div>
                    <div style={{ display: "inline-block", fontFamily: "'Space Mono',monospace", fontSize: 10, color: "#4DA8FF", border: "1px solid #1E3A5F", padding: "3px 10px", marginBottom: 12, borderRadius: 2 }}>{p.tag}</div>
                    <div style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 600, fontSize: 18, color: "#E2E8F0", marginBottom: 12 }}>{p.name}</div>
                    <p style={{ fontSize: 13, color: "#4B5563", lineHeight: 1.8, marginBottom: 20 }}>{p.desc}</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {p.highlights.map(h => (
                        <span key={h} style={{ fontSize: 11, color: "#1A56DB", border: "1px solid rgba(26,86,219,0.2)", background: "rgba(26,86,219,0.05)", padding: "3px 10px", borderRadius: 2 }}>{h}</span>
                      ))}
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* ══ EDUCATION & CERTS ════════════════════════════════ */}
        <section style={{ padding: "100px clamp(20px,7vw,80px)", background: "rgba(8,16,32,0.6)", borderTop: "1px solid #0F2240" }}>
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <FadeUp><SectionLabel>05 — Education & Certifications</SectionLabel></FadeUp>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 2 }}>

              {/* Education */}
              <FadeUp delay={0}>
                <div style={{ height:200, background: "rgba(10,22,40,0.8)", border: "1px solid #0F2240", padding: "32px 28px", transition: "border-color 0.3s" }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = "#1A56DB"}
                  onMouseLeave={e => e.currentTarget.style.borderColor = "#0F2240"}>
                  <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 10, color: "#1A56DB", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 20 }}>Education</div>
                  <div style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 600, fontSize: 17, color: "#E2E8F0", marginBottom: 8 }}>B.Tech — Computer Science Engineering</div>
                  <div style={{ fontSize: 13, color: "#4B5563", marginBottom: 6 }}>JNTUH</div>
                  <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, color: "#374151" }}>2019 – 2023</div>
                </div>
              </FadeUp>

              {/* Certs */}
              <FadeUp delay={100}>
                <div style={{ height:200, background: "rgba(10,22,40,0.8)", border: "1px solid #0F2240", padding: "32px 28px", transition: "border-color 0.3s" }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = "#1A56DB"}
                  onMouseLeave={e => e.currentTarget.style.borderColor = "#0F2240"}>
                  <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 10, color: "#1A56DB", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 20 }}>Certifications</div>
                  {[["SDET Training", "QSpiders, BTM"], ["Java Full Stack Development", "Palle Technologies"]].map(([name, issuer]) => (
                    <div key={name} style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 16 }}>
                      <span style={{ color: "#1A56DB", marginTop: 2, flexShrink: 0 }}>✦</span>
                      <div>
                        <div style={{ fontSize: 14, color: "#E2E8F0", marginBottom: 2 }}>{name}</div>
                        <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, color: "#374151" }}>{issuer}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </FadeUp>
            </div>
          </div>
        </section>

        {/* ══ CONTACT ═══════════════════════════════════════════ */}
        <section id="contact" style={{ padding: "100px clamp(20px,7vw,80px)", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle,rgba(26,86,219,0.06) 0%,transparent 65%)", pointerEvents: "none" }} />
          <div style={{ maxWidth: 700, margin: "0 auto", position: "relative" }}>
            <FadeUp>
              <SectionLabel>06 — Contact</SectionLabel>
              <h2 style={{ fontFamily: "'Bebas Neue',cursive", fontSize: "clamp(48px,7vw,80px)", lineHeight: 1.0, color: "#fff", marginBottom: 16 }}>
                Let's Work<br /><span style={{ WebkitTextStroke: "1px #1A56DB", color: "transparent" }}>Together.</span>
              </h2>
              <p style={{ fontSize: 14, color: "#4B5563", marginBottom: 48, lineHeight: 1.8 }}>Open to Software Test Engineer roles in Bengaluru. I'll respond within 24 hours.</p>

              <div style={{ display: "flex", flexDirection: "column", gap: 2, marginBottom: 40 }}>
                {[
                  { label: "Email", val: "buddarthirahul@gmail.com", href: "mailto:buddarthirahul@gmail.com" },
                  { label: "Phone", val: "+91 7337438092", href: "tel:+917337438092" },
                  { label: "LinkedIn", val: "rahul-buddarthi-a65a6826b", href: "https://linkedin.com/in/rahul-buddarthi-a65a6826b" },
                ].map(({ label, val, href }) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer"
                    style={{ background: "rgba(10,22,40,0.8)", border: "1px solid #0F2240", padding: "18px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", color: "#94A3B8", fontSize: 13, transition: "all 0.25s", borderRadius: 2 }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "#1A56DB"; e.currentTarget.style.color = "#4DA8FF"; e.currentTarget.style.transform = "translateX(6px)"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "#0F2240"; e.currentTarget.style.color = "#94A3B8"; e.currentTarget.style.transform = "translateX(0)"; }}>
                    <div>
                      <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 10, color: "#374151", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 2 }}>{label}</div>
                      {val}
                    </div>
                    <span>→</span>
                  </a>
                ))}
              </div>

              <a href="mailto:buddarthirahul@gmail.com"
                style={{ display: "inline-block", padding: "16px 40px", background: "linear-gradient(135deg,#1A56DB,#0E3A9A)", color: "#fff", fontFamily: "'Space Mono',monospace", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: 2, transition: "transform 0.2s, box-shadow 0.2s" }}
                onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 8px 30px rgba(26,86,219,0.3)"; }}
                onMouseLeave={e => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "none"; }}>
                Send a Message
              </a>
            </FadeUp>
          </div>
        </section>

        {/* FOOTER */}
        <footer style={{ padding: "24px clamp(20px,5vw,60px)", borderTop: "1px solid #0F2240", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
          <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, color: "#1E3A5F" }}>© 2025 Rahul Buddarthi. All rights reserved.</div>
          <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, color: "#1E3A5F" }}>Software Test Engineer · Bengaluru</div>
        </footer>

      </div>

      {/* Responsive styles */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          #hamburger { display: flex !important; }
          #hero-badge { display: none !important; }
        }
        @media (min-width: 769px) {
          #hamburger { display: none !important; }
        }
      `}</style>
    </>
  );
}
