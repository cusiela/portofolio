import { useState, useEffect, useRef } from "react";

/* ═══════════════════════════════════════════════════════════
   DATA — Edit these sections to customize your portfolio:

   📁 Folder Structure:
   portfolio/
   ├── data/
   │   ├── profile.js       ← nama, bio, skills, socials
   │   ├── projects.js      ← daftar proyek (tambah di sini!)
   │   └── translations.js  ← terjemahan UI
   ├── assets/
   │   └── covers/          ← gambar cover proyek
   ├── components/          ← komponen React
   └── styles/              ← file CSS

   Untuk menambah proyek baru, edit array PROJECTS di bawah.
   ═══════════════════════════════════════════════════════════ */

const PROFILE = {
  name: "Dionikxon",
  tagline: {
    en: "Data Analyst · AI Explorer · Problem Solver",
    id: "Analis Data · Penjelajah AI · Pemecah Masalah",
  },
  bio: {
    en: "I craft intelligent solutions at the intersection of data analytics and artificial intelligence. Passionate about transforming raw data into meaningful insights and building AI-powered tools that make a difference.",
    id: "Saya menciptakan solusi cerdas di persimpangan analitik data dan kecerdasan buatan. Bersemangat mengubah data mentah menjadi wawasan bermakna dan membangun alat berbasis AI yang berdampak.",
  },
  email: "dionikxonmanurung@gmail.com",
  socials: [
    { label: "GitHub", url: "https://github.com" },
    { label: "LinkedIn", url: "https://linkedin.com" },
    { label: "Instagram", url: "https://instagram.com" },
  ],
  skills: ["Python", "Machine Learning", "Data Analysis", "TensorFlow", "SQL", "Power BI", "NLP", "Computer Vision", "Pandas"],
};

/*
 * ┌────────────────────────────────────────────────────────────┐
 * │  PROJECTS — Tambahkan proyek baru di sini!                 │
 * │                                                            │
 * │  Format:                                                   │
 * │  {                                                         │
 * │    id:    "unique-id",                                     │
 * │    name:  "Nama Proyek",                                   │
 * │    desc:  "Deskripsi singkat proyek...",                    │
 * │    url:   "https://link-ke-proyek.com",                    │
 * │    cover: "https://url-gambar-cover.com/img.jpg",          │
 * │    tags:  ["Python", "AI", "NLP"],                         │
 * │  }                                                         │
 * └────────────────────────────────────────────────────────────┘
 */
const PROJECTS = [
  {
    id: "sentiment-analysis",
    name: "Sentiment Analysis Dashboard",
    desc: "Real-time sentiment analysis tool for social media data using NLP and machine learning. Visualizes public opinion trends across multiple platforms.",
    url: "https://github.com",
    cover: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    tags: ["Python", "NLP", "Streamlit"],
  },
  {
    id: "predictive-model",
    name: "Sales Predictive Model",
    desc: "Machine learning model that forecasts quarterly sales with 94% accuracy. Built with ensemble methods and deployed via REST API.",
    url: "https://github.com",
    cover: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    tags: ["ML", "Scikit-learn", "FastAPI"],
  },
  {
    id: "chatbot-ai",
    name: "AI Customer Support Bot",
    desc: "Intelligent chatbot powered by LLM fine-tuning for automated customer support. Handles 70% of queries without human intervention.",
    url: "https://github.com",
    cover: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
    tags: ["LLM", "RAG", "Python"],
  },
];

const TR = {
  en: {
    nav: { about: "About", projects: "Projects", contact: "Contact" },
    hero: { scroll: "Scroll to explore" },
    about: { title: "About Me", skills: "Core Skills" },
    projects: { title: "Projects", view: "View Project →" },
    contact: { title: "Let's Connect", desc: "Have a project in mind or just want to chat? I'd love to hear from you.", cta: "Say Hello" },
  },
  id: {
    nav: { about: "Tentang", projects: "Proyek", contact: "Kontak" },
    hero: { scroll: "Gulir untuk menjelajahi" },
    about: { title: "Tentang Saya", skills: "Keahlian Utama" },
    projects: { title: "Proyek", view: "Lihat Proyek →" },
    contact: { title: "Mari Terhubung", desc: "Punya proyek atau sekadar ingin mengobrol? Saya senang mendengar dari Anda.", cta: "Sapa Saya" },
  },
};

/* ═══════════════════════════════════════════════════════════
   COMPONENTS
   ═══════════════════════════════════════════════════════════ */

function useReveal(threshold = 0.12) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, vis];
}

function Reveal({ children, delay = 0, dir = "up", style = {} }) {
  const [ref, vis] = useReveal();
  const d = { up: "translateY(50px)", down: "translateY(-50px)", left: "translateX(50px)", right: "translateX(-50px)" };
  return (
    <div ref={ref} style={{ opacity: vis ? 1 : 0, transform: vis ? "none" : d[dir],
      transition: `opacity 0.75s cubic-bezier(0.22,1,0.36,1) ${delay}s, transform 0.75s cubic-bezier(0.22,1,0.36,1) ${delay}s`, ...style }}>
      {children}
    </div>
  );
}

function Scramble({ text, go }) {
  const [d, setD] = useState(text);
  const c = "!<>-_\\/[]{}—=+*^?#________";
  useEffect(() => {
    if (!go) { setD(text); return; }
    let i = 0;
    const iv = setInterval(() => {
      setD(text.split("").map((ch, j) => j < i ? text[j] : c[Math.floor(Math.random() * c.length)]).join(""));
      i += 0.5;
      if (i >= text.length) { clearInterval(iv); setD(text); }
    }, 30);
    return () => clearInterval(iv);
  }, [text, go]);
  return <span>{d}</span>;
}

function Magnetic({ children, className, style, onClick, as: Tag = "button" }) {
  const ref = useRef(null);
  return (
    <Tag ref={ref} data-magnetic="true"
      onMouseMove={(e) => {
        const r = ref.current.getBoundingClientRect();
        ref.current.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.25}px)`;
      }}
      onMouseLeave={() => { ref.current.style.transform = "translate(0,0)"; }}
      onClick={onClick} className={className}
      style={{ transition: "transform 0.35s cubic-bezier(0.22,1,0.36,1)", ...style }}>
      {children}
    </Tag>
  );
}

function Cursor() {
  const dot = useRef(null), ring = useRef(null);
  const pos = useRef({ x: -80, y: -80 }), rp = useRef({ x: -80, y: -80 });
  const hov = useRef(false);

  useEffect(() => {
    const onM = (e) => { pos.current = { x: e.clientX, y: e.clientY }; if (dot.current) dot.current.style.transform = `translate(${e.clientX - 5}px,${e.clientY - 5}px)`; };
    const onI = (e) => { if (e.target.closest("a,button,[data-magnetic],[data-hover]")) { hov.current = true; if (ring.current) { ring.current.style.width = "60px"; ring.current.style.height = "60px"; ring.current.style.opacity = "1"; } } };
    const onO = () => { hov.current = false; if (ring.current) { ring.current.style.width = "44px"; ring.current.style.height = "44px"; ring.current.style.opacity = "0.45"; } };
    let raf;
    const loop = () => {
      rp.current.x += (pos.current.x - rp.current.x) * 0.1;
      rp.current.y += (pos.current.y - rp.current.y) * 0.1;
      const s = hov.current ? 60 : 44;
      if (ring.current) ring.current.style.transform = `translate(${rp.current.x - s / 2}px,${rp.current.y - s / 2}px)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", onM); window.addEventListener("mouseover", onI); window.addEventListener("mouseout", onO);
    raf = requestAnimationFrame(loop);
    return () => { window.removeEventListener("mousemove", onM); window.removeEventListener("mouseover", onI); window.removeEventListener("mouseout", onO); cancelAnimationFrame(raf); };
  }, []);

  return (<>
    <div ref={dot} style={{ position: "fixed", top: 0, left: 0, width: 10, height: 10, borderRadius: "50%", background: "var(--neon)", pointerEvents: "none", zIndex: 99999, mixBlendMode: "difference" }} />
    <div ref={ring} style={{ position: "fixed", top: 0, left: 0, width: 44, height: 44, borderRadius: "50%", border: "2px solid var(--neon)", pointerEvents: "none", zIndex: 99998, opacity: 0.45, transition: "width 0.3s,height 0.3s,opacity 0.3s", mixBlendMode: "difference" }} />
  </>);
}

function Orbs() {
  const [sy, setSy] = useState(0);
  useEffect(() => { const h = () => setSy(window.scrollY); window.addEventListener("scroll", h, { passive: true }); return () => window.removeEventListener("scroll", h); }, []);
  const list = [
    { t: "6%", l: "4%", sz: 200, sp: 0.03, c: "var(--neon)", b: 90, o: 0.055 },
    { t: "28%", r: "6%", sz: 130, sp: -0.05, c: "var(--accent2)", b: 75, o: 0.045 },
    { t: "58%", l: "14%", sz: 260, sp: 0.022, c: "var(--neon)", b: 110, o: 0.03 },
    { t: "78%", r: "12%", sz: 100, sp: -0.065, c: "var(--accent2)", b: 60, o: 0.065 },
  ];
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
      {list.map((o, i) => <div key={i} style={{ position: "absolute", top: o.t, left: o.l, right: o.r, width: o.sz, height: o.sz, borderRadius: "50%", background: o.c, opacity: o.o, filter: `blur(${o.b}px)`, transform: `translateY(${sy * o.sp}px)` }} />)}
    </div>
  );
}

function Noise() {
  return <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 1, opacity: 0.028,
    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
    backgroundRepeat: "repeat" }} />;
}

/* ═══════════════════════════════════════════════════════════
   SIDE NAVIGATION — Brittany Chiang inspired
   ═══════════════════════════════════════════════════════════ */
function SideNav({ active, lang, go }) {
  const t = TR[lang];
  const items = [
    { id: "about", label: t.nav.about },
    { id: "projects", label: t.nav.projects },
    { id: "contact", label: t.nav.contact },
  ];
  return (
    <nav className="side-nav" aria-label="In-page jump links">
      <ul>{items.map((s) => (
        <li key={s.id}>
          <a href={`#${s.id}`} className={`snl ${active === s.id ? "active" : ""}`}
            onClick={(e) => { e.preventDefault(); go(s.id); }} data-hover="true">
            <span className="sn-line" />
            <span className="sn-txt">{s.label}</span>
          </a>
        </li>
      ))}</ul>
    </nav>
  );
}

/* ═══════════════════════════════════════════════════════════
   MAIN APP
   ═══════════════════════════════════════════════════════════ */
export default function Portfolio() {
  const [lang, setLang] = useState("en");
  const [active, setActive] = useState("hero");
  const [ready, setReady] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [mobMenu, setMobMenu] = useState(false);
  const t = TR[lang];

  const refs = { hero: useRef(null), about: useRef(null), projects: useRef(null), contact: useRef(null) };

  useEffect(() => { setTimeout(() => setLoaded(true), 100); setTimeout(() => setReady(true), 700); }, []);

  useEffect(() => {
    const obs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }), { threshold: 0.3 });
    Object.values(refs).forEach((r) => r.current && obs.observe(r.current));
    return () => obs.disconnect();
  }, []);

  const go = (id) => { refs[id]?.current?.scrollIntoView({ behavior: "smooth" }); setMobMenu(false); };

  return (<>
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap');

      :root {
        --bg:#0a0a0f; --bg2:#111119; --bg3:#1a1a28; --surface:#14141e;
        --text:#e4e4ee; --text2:#8888a0; --text3:#4a4a60;
        --neon:#00f0ff; --neon-glow:rgba(0,240,255,0.25);
        --accent2:#a855f7; --accent2-glow:rgba(168,85,247,0.25);
        --accent3:#f43f5e;
        --fd:'Syne',sans-serif; --fm:'Space Mono',monospace;
      }
      *{margin:0;padding:0;box-sizing:border-box}
      @media(min-width:769px){*{cursor:none !important}}
      html{scroll-behavior:smooth;overflow-x:hidden}
      body{background:var(--bg);color:var(--text);font-family:var(--fd);overflow-x:hidden}
      ::selection{background:var(--neon);color:var(--bg)}
      ::-webkit-scrollbar{width:5px}
      ::-webkit-scrollbar-track{background:var(--bg)}
      ::-webkit-scrollbar-thumb{background:var(--bg3);border-radius:3px}
      ::-webkit-scrollbar-thumb:hover{background:var(--neon)}

      /* LOADER */
      .ldr{position:fixed;inset:0;z-index:100000;background:var(--bg);display:flex;align-items:center;justify-content:center;transition:opacity 0.9s ease,visibility 0.9s}
      .ldr.done{opacity:0;visibility:hidden;pointer-events:none}
      .ldr-bar{width:100px;height:2px;background:var(--bg3);border-radius:1px;overflow:hidden}
      .ldr-bar::after{content:'';display:block;height:100%;width:35%;background:var(--neon);animation:sl 0.9s ease-in-out infinite}
      @keyframes sl{0%{transform:translateX(-100%)}100%{transform:translateX(380%)}}

      /* LANG TOGGLE */
      .lt{position:fixed;top:28px;right:32px;z-index:1000;display:flex;gap:0;background:rgba(20,20,30,0.55);backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,0.06);border-radius:100px;padding:4px;font-family:var(--fm);font-size:12px}
      .lo{padding:6px 16px;border-radius:100px;border:none;background:transparent;color:var(--text3);font-family:var(--fm);font-size:12px;letter-spacing:1px;transition:all 0.35s cubic-bezier(0.22,1,0.36,1)}
      .lo.on{background:var(--neon);color:var(--bg);box-shadow:0 0 20px var(--neon-glow)}
      .lo:not(.on):hover{color:var(--text)}

      /* SIDE NAV */
      .side-nav{position:fixed;right:32px;top:50%;transform:translateY(-50%);z-index:999}
      .side-nav ul{list-style:none}
      .snl{display:flex;align-items:center;gap:16px;padding:14px 0;text-decoration:none;flex-direction:row-reverse}
      .sn-line{display:block;height:1px;width:32px;background:var(--text3);transition:all 0.4s cubic-bezier(0.22,1,0.36,1)}
      .sn-txt{font-family:var(--fm);font-size:11px;font-weight:700;letter-spacing:2.5px;text-transform:uppercase;color:var(--text3);transition:color 0.4s}
      .snl:hover .sn-line,.snl.active .sn-line{width:64px;background:var(--neon);box-shadow:0 0 8px var(--neon-glow)}
      .snl:hover .sn-txt{color:var(--text)}
      .snl.active .sn-txt{color:var(--neon)}

      /* MOBILE */
      .mtb{display:none;position:fixed;top:0;left:0;right:0;z-index:1000;padding:16px 20px;background:rgba(10,10,15,0.8);backdrop-filter:blur(16px);justify-content:space-between;align-items:center;border-bottom:1px solid rgba(255,255,255,0.04)}
      .mlogo{font-family:var(--fm);font-size:13px;color:var(--neon);letter-spacing:2px;text-transform:uppercase}
      .ham{background:none;border:none;display:flex;flex-direction:column;gap:5px;padding:6px}
      .ham span{display:block;width:22px;height:1.5px;background:var(--text);transition:all 0.3s}
      .mob{display:none;position:fixed;inset:0;background:rgba(10,10,15,0.97);backdrop-filter:blur(24px);z-index:10001;flex-direction:column;align-items:center;justify-content:center;gap:28px}
      .mob.open{display:flex}
      .mob button{background:none;border:none;font-family:var(--fd);font-size:28px;font-weight:700;color:var(--text);transition:color 0.3s}
      .mob button:hover{color:var(--neon)}
      .mlr{display:flex;gap:8px;margin-top:12px}
      .mlb{font-family:var(--fm)!important;font-size:14px!important;padding:8px 24px!important;border:1px solid var(--text3)!important;border-radius:100px!important}
      .mlb.on{border-color:var(--neon)!important;color:var(--neon)!important}

      /* HERO */
      .hero{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative;padding:100px 40px 80px}
      .hname{font-size:clamp(52px,10vw,140px);font-weight:800;line-height:0.92;text-align:center;letter-spacing:-4px;background:linear-gradient(135deg,var(--text) 0%,var(--neon) 60%,var(--accent2) 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;opacity:0;transform:translateY(40px);animation:fu 1s cubic-bezier(0.22,1,0.36,1) 0.5s forwards}
      .htag{font-family:var(--fm);font-size:clamp(12px,1.4vw,15px);color:var(--text2);text-align:center;margin-top:28px;letter-spacing:3px;text-transform:uppercase;opacity:0;transform:translateY(20px);animation:fu 1s cubic-bezier(0.22,1,0.36,1) 0.85s forwards}
      .hsc{position:absolute;bottom:40px;display:flex;flex-direction:column;align-items:center;gap:14px;opacity:0;animation:fu 1s cubic-bezier(0.22,1,0.36,1) 1.3s forwards}
      .hsc span{font-family:var(--fm);font-size:10px;color:var(--text3);letter-spacing:4px;text-transform:uppercase}
      .sbar{width:1px;height:56px;background:linear-gradient(to bottom,var(--neon),transparent);animation:pls 2.2s ease-in-out infinite}
      @keyframes fu{to{opacity:1;transform:translateY(0)}}
      @keyframes pls{0%,100%{opacity:.25;transform:scaleY(.5)}50%{opacity:1;transform:scaleY(1)}}

      /* SECTION */
      .sec{position:relative;padding:120px 40px;max-width:1000px;margin:0 auto}
      .snum{font-family:var(--fm);font-size:12px;color:var(--neon);letter-spacing:4px;margin-bottom:10px;display:inline-flex;align-items:center;gap:12px}
      .snum::after{content:'';display:block;width:48px;height:1px;background:rgba(0,240,255,0.3)}
      .sh{font-size:clamp(34px,5.5vw,64px);font-weight:800;letter-spacing:-2px;line-height:1.05;margin-bottom:48px}
      .gr{background:linear-gradient(135deg,var(--neon),var(--accent2));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
      .sep{width:100%;max-width:1000px;height:1px;background:linear-gradient(to right,transparent,var(--bg3),transparent);margin:0 auto}

      /* ABOUT */
      .agrid{display:grid;grid-template-columns:1.2fr 1fr;gap:56px;align-items:start}
      .abio{font-size:17px;line-height:1.85;color:var(--text2)}
      .sklbl{font-family:var(--fm);font-size:11px;color:var(--text3);letter-spacing:3px;text-transform:uppercase;margin-bottom:20px}
      .skwrap{display:flex;flex-wrap:wrap;gap:10px}
      .skc{padding:9px 20px;background:var(--surface);border:1px solid rgba(255,255,255,0.05);border-radius:100px;font-family:var(--fm);font-size:12px;color:var(--text2);position:relative;overflow:hidden;transition:all 0.4s cubic-bezier(0.22,1,0.36,1)}
      .skc::before{content:'';position:absolute;inset:0;background:linear-gradient(135deg,var(--neon-glow),var(--accent2-glow));opacity:0;transition:opacity 0.4s}
      .skc:hover{border-color:var(--neon);color:var(--text);transform:translateY(-3px);box-shadow:0 8px 28px var(--neon-glow)}
      .skc:hover::before{opacity:1}
      .skc span{position:relative;z-index:1}

      /* PROJECTS */
      .plist{display:flex;flex-direction:column;gap:32px}
      .pcard{display:grid;grid-template-columns:320px 1fr;background:var(--surface);border:1px solid rgba(255,255,255,0.05);border-radius:16px;overflow:hidden;transition:all 0.5s cubic-bezier(0.22,1,0.36,1);position:relative}
      .pcard::before{content:'';position:absolute;inset:-1px;border-radius:17px;background:linear-gradient(135deg,var(--neon-glow),transparent,var(--accent2-glow));opacity:0;transition:opacity 0.5s;z-index:-1}
      .pcard:hover{border-color:rgba(0,240,255,0.15);transform:translateY(-6px);box-shadow:0 24px 64px rgba(0,0,0,0.35),0 0 40px rgba(0,240,255,0.06)}
      .pcard:hover::before{opacity:1}
      .pcov{overflow:hidden;position:relative;background:var(--bg3)}
      .pcimg{width:100%;height:100%;object-fit:cover;display:block;transition:transform 0.6s cubic-bezier(0.22,1,0.36,1)}
      .pcard:hover .pcimg{transform:scale(1.06)}
      .pcph{width:100%;height:100%;min-height:200px;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,var(--bg3),var(--surface));font-family:var(--fd);font-size:56px;color:var(--text3);font-weight:800}
      .pbody{padding:32px;display:flex;flex-direction:column;justify-content:center}
      .pname{font-size:22px;font-weight:700;letter-spacing:-0.5px;margin-bottom:10px}
      .pdesc{font-size:14px;color:var(--text2);line-height:1.7;margin-bottom:16px}
      .ptags{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:20px}
      .ptag{font-family:var(--fm);font-size:10px;color:var(--neon);letter-spacing:1px;text-transform:uppercase;padding:4px 12px;border:1px solid rgba(0,240,255,0.15);border-radius:100px;background:rgba(0,240,255,0.04)}
      .pcta{display:inline-flex;align-items:center;gap:6px;font-family:var(--fm);font-size:12px;color:var(--neon);text-decoration:none;letter-spacing:1px;text-transform:uppercase;padding:10px 22px;border:1px solid rgba(0,240,255,0.2);border-radius:100px;transition:all 0.35s;width:fit-content}
      .pcta:hover{background:var(--neon);color:var(--bg);box-shadow:0 0 24px var(--neon-glow)}

      /* CONTACT */
      .ccen{text-align:center;padding:40px 0}
      .cdesc{font-size:17px;color:var(--text2);line-height:1.8;max-width:480px;margin:0 auto 44px}
      .ctam{display:inline-flex;align-items:center;gap:8px;background:linear-gradient(135deg,var(--neon),var(--accent2));border:none;border-radius:100px;padding:16px 44px;color:var(--bg);font-family:var(--fd);font-size:16px;font-weight:700;transition:all 0.35s}
      .ctam:hover{box-shadow:0 8px 36px var(--neon-glow);transform:translateY(-3px)}
      .eml{display:inline-block;margin-top:24px;font-family:var(--fm);font-size:clamp(14px,2.5vw,24px);color:var(--neon);text-decoration:none;letter-spacing:1px;position:relative;padding-bottom:4px}
      .eml::after{content:'';position:absolute;bottom:0;left:0;right:0;height:2px;background:var(--neon);transform:scaleX(0);transform-origin:right;transition:transform 0.4s cubic-bezier(0.22,1,0.36,1)}
      .eml:hover::after{transform:scaleX(1);transform-origin:left}
      .eml:hover{text-shadow:0 0 24px var(--neon-glow)}
      .srow{display:flex;justify-content:center;gap:16px;margin-top:44px}
      .spill{background:none;border:1px solid rgba(255,255,255,0.06);font-family:var(--fm);font-size:12px;color:var(--text3);padding:10px 22px;border-radius:100px;letter-spacing:1px;text-decoration:none;transition:all 0.35s}
      .spill:hover{color:var(--text);border-color:var(--accent2);box-shadow:0 0 20px var(--accent2-glow)}

      .ftr{text-align:center;padding:36px 20px;font-family:var(--fm);font-size:11px;color:var(--text3);letter-spacing:1px}

      @media(max-width:900px){.pcard{grid-template-columns:1fr}.pcov{height:200px}}
      @media(max-width:768px){.side-nav{display:none}.lt{display:none}.mtb{display:flex}.sec{padding:80px 20px}.hero{padding:80px 20px 60px}.agrid{grid-template-columns:1fr;gap:40px}}
      @media(min-width:769px){.mtb{display:none!important}}
    `}</style>

    <Cursor />
    <Noise />
    <Orbs />

    {/* LOADER */}
    <div className={`ldr ${loaded ? "done" : ""}`}><div className="ldr-bar" /></div>

    {/* LANG TOGGLE — top right corner */}
    <div className="lt">
      <button className={`lo ${lang === "en" ? "on" : ""}`} onClick={() => setLang("en")}>EN</button>
      <button className={`lo ${lang === "id" ? "on" : ""}`} onClick={() => setLang("id")}>ID</button>
    </div>

    {/* SIDE NAV — right side */}
    <SideNav active={active} lang={lang} go={go} />

    {/* MOBILE TOP BAR */}
    <div className="mtb">
      <div className="mlogo"><Scramble text={PROFILE.name.split(" ")[0]?.toUpperCase() || "FOLIO"} go={ready} /></div>
      <button className="ham" onClick={() => setMobMenu(true)}><span /><span /><span /></button>
    </div>
    <div className={`mob ${mobMenu ? "open" : ""}`}>
      {["about", "projects", "contact"].map((s) => <button key={s} onClick={() => go(s)}>{t.nav[s]}</button>)}
      <div className="mlr">
        <button className={`mlb ${lang === "en" ? "on" : ""}`} onClick={() => { setLang("en"); setMobMenu(false); }}>EN</button>
        <button className={`mlb ${lang === "id" ? "on" : ""}`} onClick={() => { setLang("id"); setMobMenu(false); }}>ID</button>
      </div>
      <button style={{ color: "var(--accent3)", fontSize: 14, marginTop: 16 }} onClick={() => setMobMenu(false)}>✕ Close</button>
    </div>

    {/* ════ HERO ════ */}
    <section id="hero" ref={refs.hero} className="hero">
      <h1 className="hname">{PROFILE.name}</h1>
      <p className="htag"><Scramble text={PROFILE.tagline[lang]} go={ready} /></p>
      <div className="hsc"><span>{t.hero.scroll}</span><div className="sbar" /></div>
    </section>

    <div className="sep" />

    {/* ════ ABOUT ════ */}
    <section id="about" ref={refs.about} className="sec">
      <Reveal>
        <div className="snum">01</div>
        <h2 className="sh">{t.about.title.split(" ")[0]} <span className="gr">{t.about.title.split(" ").slice(1).join(" ")}</span></h2>
      </Reveal>
      <div className="agrid">
        <Reveal delay={0.1}><p className="abio">{PROFILE.bio[lang]}</p></Reveal>
        <Reveal delay={0.2} dir="right">
          <div>
            <div className="sklbl">{t.about.skills}</div>
            <div className="skwrap">
              {PROFILE.skills.map((s) => <div key={s} className="skc" data-hover="true"><span>{s}</span></div>)}
            </div>
          </div>
        </Reveal>
      </div>
    </section>

    <div className="sep" />

    {/* ════ PROJECTS ════ */}
    <section id="projects" ref={refs.projects} className="sec">
      <Reveal>
        <div className="snum">02</div>
        <h2 className="sh"><span className="gr">{t.projects.title}</span></h2>
      </Reveal>
      <div className="plist">
        {PROJECTS.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.1}>
            <div className="pcard" data-hover="true">
              <div className="pcov">
                {p.cover ? <img src={p.cover} alt={p.name} className="pcimg" onError={(e) => { e.target.style.display = "none"; if (e.target.nextSibling) e.target.nextSibling.style.display = "flex"; }} /> : null}
                <div className="pcph" style={p.cover ? { display: "none" } : {}}>{p.name?.charAt(0)?.toUpperCase()}</div>
              </div>
              <div className="pbody">
                <div className="pname">{p.name}</div>
                <div className="pdesc">{p.desc}</div>
                {p.tags?.length > 0 && <div className="ptags">{p.tags.map((tag) => <span key={tag} className="ptag">{tag}</span>)}</div>}
                {p.url && <a href={p.url} target="_blank" rel="noopener noreferrer" className="pcta" data-hover="true">{t.projects.view}</a>}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>

    <div className="sep" />

    {/* ════ CONTACT ════ */}
    <section id="contact" ref={refs.contact} className="sec">
      <Reveal>
        <div className="ccen">
          <div className="snum" style={{ justifyContent: "center" }}>03</div>
          <h2 className="sh">{t.contact.title.split(" ")[0]} <span className="gr">{t.contact.title.split(" ").slice(1).join(" ")}</span></h2>
          <p className="cdesc">{t.contact.desc}</p>
          <Magnetic className="ctam" onClick={() => window.open(`mailto:${PROFILE.email}`)}>{t.contact.cta} ↗</Magnetic>
          <div><a href={`mailto:${PROFILE.email}`} className="eml" data-hover="true">{PROFILE.email}</a></div>
          <div className="srow">
            {PROFILE.socials.map((s) => <Magnetic key={s.label} className="spill" onClick={() => window.open(s.url, "_blank")}>{s.label}</Magnetic>)}
          </div>
        </div>
      </Reveal>
    </section>

    <div className="sep" />
    <footer className="ftr">© {new Date().getFullYear()} {PROFILE.name} — {lang === "en" ? "Built with passion" : "Dibangun dengan passion"}</footer>
  </>);
}
