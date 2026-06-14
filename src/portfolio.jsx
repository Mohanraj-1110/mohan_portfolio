import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Home","About","Skills","Services","Projects","Education","Certificates","Resume","Contact"];

const SKILLS = [
  { category: "Frontend", icon: "ti-layout", items: [
    { name: "React.js", level: 85 }, { name: "HTML / CSS", level: 90 }, { name: "Tailwind CSS", level: 80 }, { name: "JavaScript", level: 82 }
  ]},
  { category: "Backend", icon: "ti-server", items: [
    { name: "Node.js", level: 75 }, { name: "Python", level: 70 }, { name: "REST APIs", level: 80 }, { name: "SQL / MySQL", level: 72 }
  ]},
  { category: "Mobile", icon: "ti-device-mobile", items: [
    { name: "React Native", level: 75 }, { name: "Flutter", level: 65 }, { name: "Android (Java)", level: 60 }, { name: "Firebase", level: 72 }
  ]},
  { category: "Tools", icon: "ti-tools", items: [
    { name: "Git & GitHub", level: 85 }, { name: "VS Code", level: 90 }, { name: "Figma", level: 68 }, { name: "Docker", level: 58 }
  ]},
];

const SERVICES = [
  { icon: "ti-world", title: "Web Development", desc: "Building responsive, high-performance websites and web apps using modern frameworks like React.js — optimized for speed and scalability." },
  { icon: "ti-device-mobile", title: "Mobile App Development", desc: "Crafting cross-platform mobile apps for Android & iOS with React Native and Flutter, delivering smooth native-like experiences." },
  { icon: "ti-code", title: "Software Development", desc: "Developing robust software solutions — from desktop utilities to complex backend systems — tailored to your business needs." },
  { icon: "ti-palette", title: "UI/UX Design", desc: "Designing clean, intuitive interfaces that balance aesthetics and usability, making your users love the product." },
  { icon: "ti-database", title: "Database Design", desc: "Architecting efficient databases with MySQL, PostgreSQL, and MongoDB, ensuring data integrity and fast queries." },
  { icon: "ti-rocket", title: "Tech Consultation", desc: "Helping startups and businesses choose the right tech stack, architecture, and development roadmap for their goals." },
];

const PROJECTS = [
  { tag: "Web", color: "#6366f1", title: "Fuel Agency Dashboard", desc: "A real-time petroleum transaction dashboard with live filtering, data tables, and dark-themed analytics built with React.", stack: ["React", "Tailwind CSS", "Chart.js"] },
  { tag: "Web", color: "#6366f1", title: "ScannEval Platform", desc: "A document scanning and evaluation web platform with OCR support, summary generation, and PDF export.", stack: ["React", "Node.js", "Python"] },
  { tag: "Mobile", color: "#14b8a6", title: "Field Service App", desc: "A mobile-first service tracking app for field technicians with job scheduling, GPS tracking, and report generation.", stack: ["React Native", "Firebase"] },
  { tag: "Software", color: "#f59e0b", title: "Python Quiz Engine", desc: "An interactive daily quiz app for progressive Python learning with a dark themed UI and score tracking.", stack: ["HTML", "CSS", "JavaScript"] },
  { tag: "Web", color: "#6366f1", title: "Legal Document Portal", desc: "Tamil-language legal document transcription and interpretation portal for property deeds and land records.", stack: ["React", "Node.js", "MySQL"] },
  { tag: "Mobile", color: "#14b8a6", title: "Local Services Finder", desc: "A location-aware mobile app to discover local services, classes, and businesses in Tier-2 cities across Tamil Nadu.", stack: ["Flutter", "Firebase", "Google Maps"] },
];

const EDUCATION = [
  { degree: "B.E. Computer Science & Engineering", institution: "Anna University Affiliated College, Tamil Nadu", year: "2019 – 2023", grade: "First Class" },
  { degree: "Higher Secondary (12th)", institution: "Tamil Nadu State Board", year: "2018 – 2019", grade: "Distinction" },
];

const CERTS = [
  { name: "Full Stack Web Development", issuer: "Udemy", year: "2023", icon: "ti-certificate" },
  { name: "React Native — The Practical Guide", issuer: "Udemy", year: "2023", icon: "ti-certificate" },
  { name: "Python for Everybody", issuer: "Coursera / University of Michigan", year: "2024", icon: "ti-certificate" },
  { name: "Google IT Automation with Python", issuer: "Google / Coursera", year: "2024", icon: "ti-certificate" },
  { name: "AWS Cloud Practitioner Essentials", issuer: "Amazon Web Services", year: "2024", icon: "ti-cloud" },
  { name: "Git & GitHub for Developers", issuer: "LinkedIn Learning", year: "2023", icon: "ti-brand-github" },
];

const tagColor = { Web: "#6366f1", Mobile: "#14b8a6", Software: "#f59e0b" };

export default function Portfolio() {
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [formSent, setFormSent] = useState(false);
  const [filter, setFilter] = useState("All");
  const [typed, setTyped] = useState("");
  const [typeIdx, setTypeIdx] = useState(0);
  const roles = ["Web Developer", "Mobile App Developer", "Software Engineer", "UI/UX Enthusiast"];
  const roleRef = useRef(0);
  const charRef = useRef(0);
  const deletingRef = useRef(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const role = roles[roleRef.current];
      if (!deletingRef.current) {
        if (charRef.current < role.length) {
          charRef.current++;
          setTyped(role.slice(0, charRef.current));
        } else {
          setTimeout(() => { deletingRef.current = true; }, 1500);
        }
      } else {
        if (charRef.current > 0) {
          charRef.current--;
          setTyped(role.slice(0, charRef.current));
        } else {
          deletingRef.current = false;
          roleRef.current = (roleRef.current + 1) % roles.length;
        }
      }
    }, 80);
    return () => clearInterval(timer);
  }, []);

  const scrollTo = (id) => {
    setActive(id);
    setMenuOpen(false);
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSent(true);
    setTimeout(() => setFormSent(false), 4000);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const filteredProjects = filter === "All" ? PROJECTS : PROJECTS.filter(p => p.tag === filter);

  return (
    <div style={{ background: "#0a0a0f", color: "#e2e8f0", fontFamily: "'Inter', 'Segoe UI', sans-serif", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: #0a0a0f; } ::-webkit-scrollbar-thumb { background: #6366f1; border-radius: 3px; }
        a { color: inherit; text-decoration: none; }
        .nav-link { color: #94a3b8; font-size: 14px; font-weight: 500; cursor: pointer; transition: color 0.2s; padding: 6px 0; }
        .nav-link:hover, .nav-link.active { color: #a5b4fc; }
        .nav-link.active { border-bottom: 2px solid #6366f1; }
        .skill-bar-fill { transition: width 1.2s cubic-bezier(0.4,0,0.2,1); }
        .card-hover { transition: transform 0.25s, border-color 0.25s; }
        .card-hover:hover { transform: translateY(-4px); border-color: #6366f1 !important; }
        .btn-primary { background: linear-gradient(135deg, #6366f1, #8b5cf6); color: #fff; border: none; padding: 12px 28px; border-radius: 8px; font-size: 15px; font-weight: 600; cursor: pointer; transition: opacity 0.2s, transform 0.1s; display: inline-flex; align-items: center; gap: 8px; }
        .btn-primary:hover { opacity: 0.9; transform: translateY(-1px); }
        .btn-outline { background: transparent; color: #a5b4fc; border: 1.5px solid #6366f1; padding: 11px 26px; border-radius: 8px; font-size: 15px; font-weight: 600; cursor: pointer; transition: background 0.2s, transform 0.1s; display: inline-flex; align-items: center; gap: 8px; }
        .btn-outline:hover { background: rgba(99,102,241,0.12); transform: translateY(-1px); }
        .section-label { color: #6366f1; font-size: 13px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 8px; }
        .section-title { font-size: 36px; font-weight: 800; color: #f1f5f9; line-height: 1.2; margin-bottom: 16px; }
        .section-desc { color: #94a3b8; font-size: 16px; line-height: 1.7; max-width: 540px; }
        .glow { box-shadow: 0 0 60px rgba(99,102,241,0.15); }
        .tag-pill { font-size: 12px; font-weight: 600; padding: 4px 10px; border-radius: 20px; }
        .mobile-menu { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(10,10,15,0.98); z-index: 99; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 32px; }
        .input-field { width: 100%; background: #0f0f1a; border: 1.5px solid #1e1e3a; border-radius: 8px; padding: 12px 16px; color: #e2e8f0; font-size: 15px; outline: none; transition: border-color 0.2s; font-family: inherit; }
        .input-field:focus { border-color: #6366f1; }
        .progress-ring { position: relative; display: inline-flex; align-items: center; justify-content: center; }
        @media (max-width: 768px) { .section-title { font-size: 26px; } .hero-name { font-size: 42px !important; } }
      `}</style>

      {/* NAV */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: "rgba(10,10,15,0.92)", backdropFilter: "blur(16px)", borderBottom: "1px solid #1e1e3a", padding: "0 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontSize: 22, fontWeight: 800, background: "linear-gradient(135deg,#6366f1,#a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Mohanraj
          </div>
          <div style={{ display: "flex", gap: 28, alignItems: "center" }} className="desktop-nav">
            {NAV_LINKS.map(l => (
              <span key={l} className={`nav-link${active === l ? " active" : ""}`} onClick={() => scrollTo(l)}>{l}</span>
            ))}
          </div>
          <button onClick={() => setMenuOpen(!menuOpen)} style={{ background: "none", border: "none", color: "#a5b4fc", cursor: "pointer", fontSize: 24, display: "none" }} className="hamburger">
            <i className={`ti ${menuOpen ? "ti-x" : "ti-menu-2"}`}></i>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="mobile-menu">
          <div onClick={() => setMenuOpen(false)} style={{ position: "absolute", top: 20, right: 24, fontSize: 28, color: "#a5b4fc", cursor: "pointer" }}>
            <i className="ti ti-x"></i>
          </div>
          {NAV_LINKS.map(l => (
            <span key={l} style={{ fontSize: 22, fontWeight: 600, color: active === l ? "#a5b4fc" : "#94a3b8", cursor: "pointer" }} onClick={() => scrollTo(l)}>{l}</span>
          ))}
        </div>
      )}

      {/* HERO */}
      <section id="home" style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "80px 24px 60px", background: "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(99,102,241,0.18) 0%, transparent 70%)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", width: "100%", display: "grid", gridTemplateColumns: "1fr auto", gap: 48, alignItems: "center" }}>
          <div>
            <div style={{ display: "inline-block", background: "rgba(99,102,241,0.12)", border: "1px solid rgba(99,102,241,0.3)", borderRadius: 20, padding: "6px 16px", marginBottom: 24 }}>
              <span style={{ fontSize: 13, color: "#a5b4fc", fontWeight: 500 }}>👋 Available for freelance & full-time</span>
            </div>
            <h1 className="hero-name" style={{ fontSize: 64, fontWeight: 800, color: "#f1f5f9", lineHeight: 1.1, marginBottom: 16 }}>
              Hi, I'm <span style={{ background: "linear-gradient(135deg,#6366f1,#a78bfa,#38bdf8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Mohanraj</span>
            </h1>
            <div style={{ fontSize: 26, fontWeight: 600, color: "#94a3b8", marginBottom: 24, height: 36 }}>
              <span style={{ color: "#a5b4fc" }}>{typed}</span>
              <span style={{ animation: "blink 1s step-end infinite", color: "#6366f1" }}>|</span>
            </div>
            <p style={{ color: "#64748b", fontSize: 17, lineHeight: 1.8, maxWidth: 520, marginBottom: 36 }}>
              I craft scalable web apps, elegant mobile experiences, and powerful software solutions — based in Karur, Tamil Nadu. Passionate about clean code and user-centric design.
            </p>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <button className="btn-primary" onClick={() => scrollTo("Projects")}>
                <i className="ti ti-folder" aria-hidden="true"></i> View My Work
              </button>
              <button className="btn-outline" onClick={() => scrollTo("Contact")}>
                <i className="ti ti-mail" aria-hidden="true"></i> Hire Me
              </button>
            </div>
            <div style={{ display: "flex", gap: 20, marginTop: 40 }}>
              {[["ti-brand-github","#6366f1"],["ti-brand-linkedin","#0ea5e9"],["ti-mail","#10b981"]].map(([icon, col]) => (
                <div key={icon} style={{ width: 40, height: 40, borderRadius: 10, border: `1.5px solid ${col}30`, display: "flex", alignItems: "center", justifyContent: "center", color: col, fontSize: 18, cursor: "pointer", transition: "background 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.background = `${col}18`}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                  <i className={`ti ${icon}`}></i>
                </div>
              ))}
            </div>
          </div>
          <div style={{ position: "relative" }}>
            <div style={{ width: 280, height: 280, borderRadius: "50%", background: "linear-gradient(135deg,#6366f1,#8b5cf6,#38bdf8)", padding: 4, boxShadow: "0 0 80px rgba(99,102,241,0.35)" }}>
              <div style={{ width: "100%", height: "100%", borderRadius: "50%", background: "#12121e", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 80 }}>
                <i className="ti ti-user" style={{ color: "#6366f1" }}></i>
              </div>
            </div>
            {[["3+ yrs", "Experience", "-top:20px", "-right:-20px"], ["12+", "Projects", "-bottom:30px", "-left:-20px"]].map(([val, label, top, left]) => (
              <div key={label} style={{ position: "absolute", [top.startsWith("-top") ? "top" : "bottom"]: top.replace("-top:","").replace("-bottom:",""), [left.startsWith("-right") ? "right" : "left"]: left.replace("-right:","").replace("-left:",""), background: "#12121e", border: "1px solid #1e1e3a", borderRadius: 12, padding: "10px 16px", textAlign: "center" }}>
                <div style={{ fontSize: 20, fontWeight: 800, color: "#6366f1" }}>{val}</div>
                <div style={{ fontSize: 11, color: "#64748b" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ padding: "100px 24px", background: "#0d0d18" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
          <div>
            <div className="section-label">Who I Am</div>
            <h2 className="section-title">Passionate Developer from Tamil Nadu</h2>
            <p style={{ color: "#94a3b8", lineHeight: 1.8, marginBottom: 16 }}>
              I'm Mohanraj — a developer based in the Karur / Trichy region with a deep love for turning ideas into products that people actually use. Whether it's a sleek web dashboard, a mobile app, or a backend system, I bring curiosity and craftsmanship to every project.
            </p>
            <p style={{ color: "#64748b", lineHeight: 1.8, marginBottom: 32 }}>
              I have hands-on experience with legal document automation, petroleum industry tools, and multilingual (Tamil) digital services — solving real-world problems with practical technology.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 32 }}>
              {[["Name","Mohanraj"],["Location","Karur, Tamil Nadu"],["Languages","Tamil, English"],["Availability","Open to Work"]].map(([k,v]) => (
                <div key={k}>
                  <span style={{ color: "#64748b", fontSize: 13 }}>{k}</span>
                  <div style={{ color: "#e2e8f0", fontWeight: 600, fontSize: 15 }}>{v}</div>
                </div>
              ))}
            </div>
            <button className="btn-primary" onClick={() => scrollTo("Resume")}>
              <i className="ti ti-download" aria-hidden="true"></i> Download Resume
            </button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {[["50+","Happy Clients","ti-users","#6366f1"],["12+","Projects Done","ti-folder","#14b8a6"],["3+","Years Exp.","ti-clock","#f59e0b"],["99%","Client Satis.","ti-heart","#f43f5e"]].map(([num, label, icon, col]) => (
              <div key={label} className="card-hover" style={{ background: "#12121e", border: "1px solid #1e1e3a", borderRadius: 16, padding: 24, textAlign: "center" }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: `${col}18`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px" }}>
                  <i className={`ti ${icon}`} style={{ fontSize: 24, color: col }} aria-hidden="true"></i>
                </div>
                <div style={{ fontSize: 28, fontWeight: 800, color: "#f1f5f9" }}>{num}</div>
                <div style={{ fontSize: 13, color: "#64748b" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" style={{ padding: "100px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="section-label">What I Know</div>
            <h2 className="section-title">Technical Skills</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24 }}>
            {SKILLS.map(({ category, icon, items }) => (
              <div key={category} className="card-hover" style={{ background: "#0d0d18", border: "1px solid #1e1e3a", borderRadius: 16, padding: 28 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(99,102,241,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <i className={`ti ${icon}`} style={{ fontSize: 20, color: "#6366f1" }} aria-hidden="true"></i>
                  </div>
                  <span style={{ fontWeight: 700, color: "#f1f5f9", fontSize: 16 }}>{category}</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  {items.map(({ name, level }) => (
                    <div key={name}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                        <span style={{ fontSize: 14, color: "#cbd5e1" }}>{name}</span>
                        <span style={{ fontSize: 13, color: "#6366f1", fontWeight: 600 }}>{level}%</span>
                      </div>
                      <div style={{ height: 6, background: "#1e1e3a", borderRadius: 3 }}>
                        <div className="skill-bar-fill" style={{ height: "100%", width: `${level}%`, background: "linear-gradient(90deg,#6366f1,#a78bfa)", borderRadius: 3 }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" style={{ padding: "100px 24px", background: "#0d0d18" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="section-label">What I Offer</div>
            <h2 className="section-title">Services</h2>
            <p className="section-desc" style={{ margin: "0 auto" }}>From concept to deployment — I deliver end-to-end solutions that work.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
            {SERVICES.map(({ icon, title, desc }, i) => (
              <div key={title} className="card-hover" style={{ background: "#12121e", border: "1px solid #1e1e3a", borderRadius: 16, padding: 28 }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: "rgba(99,102,241,0.12)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18 }}>
                  <i className={`ti ${icon}`} style={{ fontSize: 26, color: "#6366f1" }} aria-hidden="true"></i>
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: "#f1f5f9", marginBottom: 10 }}>{title}</h3>
                <p style={{ color: "#64748b", fontSize: 14, lineHeight: 1.7 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={{ padding: "100px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <div className="section-label">My Work</div>
            <h2 className="section-title">Featured Projects</h2>
          </div>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", marginBottom: 48, flexWrap: "wrap" }}>
            {["All","Web","Mobile","Software"].map(f => (
              <button key={f} onClick={() => setFilter(f)} style={{ padding: "8px 20px", borderRadius: 8, border: `1.5px solid ${filter === f ? "#6366f1" : "#1e1e3a"}`, background: filter === f ? "rgba(99,102,241,0.12)" : "transparent", color: filter === f ? "#a5b4fc" : "#64748b", fontWeight: 600, fontSize: 14, cursor: "pointer", transition: "all 0.2s" }}>
                {f}
              </button>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
            {filteredProjects.map(({ tag, color, title, desc, stack }) => (
              <div key={title} className="card-hover" style={{ background: "#0d0d18", border: "1px solid #1e1e3a", borderRadius: 16, padding: 28 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                  <span className="tag-pill" style={{ background: `${color}18`, color: color }}>{tag}</span>
                  <div style={{ display: "flex", gap: 10 }}>
                    <i className="ti ti-external-link" style={{ color: "#64748b", fontSize: 18, cursor: "pointer" }} aria-hidden="true"></i>
                    <i className="ti ti-brand-github" style={{ color: "#64748b", fontSize: 18, cursor: "pointer" }} aria-hidden="true"></i>
                  </div>
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: "#f1f5f9", marginBottom: 10 }}>{title}</h3>
                <p style={{ color: "#64748b", fontSize: 14, lineHeight: 1.7, marginBottom: 20 }}>{desc}</p>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {stack.map(s => (
                    <span key={s} style={{ fontSize: 12, background: "#1e1e3a", color: "#94a3b8", padding: "4px 10px", borderRadius: 6 }}>{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" style={{ padding: "100px 24px", background: "#0d0d18" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="section-label">My Background</div>
            <h2 className="section-title">Education</h2>
          </div>
          <div style={{ position: "relative", paddingLeft: 32 }}>
            <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 2, background: "linear-gradient(180deg,#6366f1,#1e1e3a)" }}></div>
            {EDUCATION.map(({ degree, institution, year, grade }, i) => (
              <div key={i} style={{ position: "relative", marginBottom: 40 }}>
                <div style={{ position: "absolute", left: -37, top: 0, width: 12, height: 12, borderRadius: "50%", background: "#6366f1", border: "3px solid #0d0d18", boxShadow: "0 0 0 3px #6366f130" }}></div>
                <div style={{ background: "#12121e", border: "1px solid #1e1e3a", borderRadius: 14, padding: 24 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8, marginBottom: 8 }}>
                    <h3 style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 17 }}>{degree}</h3>
                    <span style={{ fontSize: 13, color: "#6366f1", fontWeight: 600 }}>{year}</span>
                  </div>
                  <p style={{ color: "#94a3b8", fontSize: 14, marginBottom: 8 }}>{institution}</p>
                  <span style={{ fontSize: 12, background: "rgba(16,185,129,0.12)", color: "#10b981", padding: "3px 10px", borderRadius: 20, fontWeight: 600 }}>{grade}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATES */}
      <section id="certificates" style={{ padding: "100px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="section-label">Credentials</div>
            <h2 className="section-title">Certificates</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
            {CERTS.map(({ name, issuer, year, icon }) => (
              <div key={name} className="card-hover" style={{ background: "#0d0d18", border: "1px solid #1e1e3a", borderRadius: 14, padding: 22, display: "flex", gap: 16, alignItems: "flex-start" }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(99,102,241,0.12)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <i className={`ti ${icon}`} style={{ fontSize: 22, color: "#a78bfa" }} aria-hidden="true"></i>
                </div>
                <div>
                  <h3 style={{ fontSize: 15, fontWeight: 700, color: "#f1f5f9", marginBottom: 4, lineHeight: 1.4 }}>{name}</h3>
                  <p style={{ fontSize: 13, color: "#64748b" }}>{issuer}</p>
                  <span style={{ fontSize: 12, color: "#6366f1", fontWeight: 600 }}>{year}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESUME */}
      <section id="resume" style={{ padding: "100px 24px", background: "#0d0d18" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
          <div className="section-label">Download</div>
          <h2 className="section-title">My Resume</h2>
          <p style={{ color: "#94a3b8", marginBottom: 40, lineHeight: 1.8 }}>
            My resume covers my full experience — skills, projects, education, and certifications — in a clean, professional format ready for employers and clients.
          </p>
          <div style={{ background: "#12121e", border: "1px solid #1e1e3a", borderRadius: 20, padding: "48px 40px", marginBottom: 40 }}>
            <div style={{ width: 80, height: 80, borderRadius: 20, background: "rgba(99,102,241,0.12)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
              <i className="ti ti-file-text" style={{ fontSize: 40, color: "#6366f1" }} aria-hidden="true"></i>
            </div>
            <h3 style={{ color: "#f1f5f9", fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Mohanraj — Full Stack Developer</h3>
            <p style={{ color: "#64748b", marginBottom: 32 }}>PDF • Updated June 2026</p>
            <button className="btn-primary" style={{ margin: "0 auto" }}>
              <i className="ti ti-download" aria-hidden="true"></i> Download PDF Resume
            </button>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "100px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="section-label">Let's Talk</div>
            <h2 className="section-title">Contact Me</h2>
            <p className="section-desc" style={{ margin: "0 auto" }}>Have a project in mind or want to work together? Send me a message and I'll get back to you within 24 hours.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 48, alignItems: "start" }}>
            <div>
              {[["ti-map-pin","Location","Karur, Tamil Nadu, India"],["ti-mail","Email","mohanraj@example.com"],["ti-phone","Phone","+91 98765 43210"],["ti-clock","Working Hours","Mon – Sat, 9am – 7pm IST"]].map(([icon, label, val]) => (
                <div key={label} style={{ display: "flex", gap: 16, alignItems: "flex-start", marginBottom: 28 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(99,102,241,0.12)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <i className={`ti ${icon}`} style={{ fontSize: 20, color: "#6366f1" }} aria-hidden="true"></i>
                  </div>
                  <div>
                    <div style={{ fontSize: 12, color: "#64748b", marginBottom: 2 }}>{label}</div>
                    <div style={{ color: "#e2e8f0", fontWeight: 500 }}>{val}</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ background: "#0d0d18", border: "1px solid #1e1e3a", borderRadius: 20, padding: 36 }}>
              {formSent ? (
                <div style={{ textAlign: "center", padding: "40px 0" }}>
                  <i className="ti ti-circle-check" style={{ fontSize: 56, color: "#10b981" }}></i>
                  <h3 style={{ color: "#f1f5f9", marginTop: 16, marginBottom: 8 }}>Message Sent!</h3>
                  <p style={{ color: "#64748b" }}>I'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    <input className="input-field" placeholder="Your Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
                    <input className="input-field" type="email" placeholder="Email Address" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required />
                  </div>
                  <input className="input-field" placeholder="Subject" value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})} required />
                  <textarea className="input-field" rows={5} placeholder="Your message..." value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} required style={{ resize: "vertical" }}></textarea>
                  <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                    <i className="ti ti-send" aria-hidden="true"></i> Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#0a0a0f", borderTop: "1px solid #1e1e3a", padding: "32px 24px", textAlign: "center" }}>
        <div style={{ fontSize: 22, fontWeight: 800, background: "linear-gradient(135deg,#6366f1,#a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: 12 }}>Mohanraj</div>
        <p style={{ color: "#64748b", fontSize: 14, marginBottom: 20 }}>Web · Mobile · Software Developer — Karur, Tamil Nadu</p>
        <div style={{ display: "flex", gap: 24, justifyContent: "center", marginBottom: 24 }}>
          {NAV_LINKS.map(l => <span key={l} style={{ fontSize: 13, color: "#64748b", cursor: "pointer" }} onClick={() => scrollTo(l)}>{l}</span>)}
        </div>
        <p style={{ color: "#374151", fontSize: 13 }}>© 2026 Mohanraj. Built with React & Tailwind CSS · All rights reserved.</p>
      </footer>
    </div>
  );
}
