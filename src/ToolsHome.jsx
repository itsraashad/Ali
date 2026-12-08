import { useEffect, useState } from "react";
import { motion } from "framer-motion";

/* Engineering tools — add new tools to this list */
const TOOLS = [
  {
    href: "/tools/cable-tray",
    icon: "tray",
    en: { title: "Cable tray & ladder sizing", text: "Pick cables from the NCI datasheet and get the smallest tray or ladder that meets DEWA Appendix 12." },
    ar: { title: "مقاس حوامل وسلالم الكابلات", text: "اختر الكابلات من جدول بيانات NCI واحصل على أصغر حامل أو سلّم مطابق للملحق 12 من لوائح ديوا." },
  },
  {
    href: "/tools/conduit",
    icon: "conduit",
    en: { title: "Conduit wire capacity", text: "Maximum single-core wires per conduit (20 / 25 / 32 mm) per the DEWA table, plus draw-in boxes." },
    ar: { title: "سعة الأسلاك داخل المواسير", text: "أقصى عدد للأسلاك أحادية القطب لكل ماسورة (20 / 25 / 32 مم) وفق جدول ديوا، مع صناديق السحب." },
  },
];

const T = {
  en: {
    dir: "ltr",
    switchTo: "عربي",
    back: "alirashad.com",
    label: "Engineering Tools",
    title: "Electrical & ELV calculators",
    intro: "Free tools for electrical engineers in the UAE, built on the DEWA Regulations for Electrical Installations (2017). Every result can be printed as a PDF report.",
    open: "Open tool",
    by: "By Ali Mohamed Rashad — Electrical & ELV Engineer",
  },
  ar: {
    dir: "rtl",
    switchTo: "EN",
    back: "alirashad.com",
    label: "أدوات هندسية",
    title: "حاسبات الكهرباء والتيار الخفيف",
    intro: "أدوات مجانية لمهندسي الكهرباء في الإمارات، مبنية على لوائح ديوا للتمديدات الكهربائية (2017). يمكن طباعة كل نتيجة كتقرير PDF.",
    open: "افتح الأداة",
    by: "إعداد علي محمد رشاد — مهندس كهرباء وأنظمة التيار الخفيف",
  },
};

const icons = {
  tray: (
    <>
      <path d="M3 8v8h18V8" />
      <path d="M7 12h.01M11 12h.01M15 12h.01" />
      <path d="M3 8h18" />
    </>
  ),
  conduit: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="9.5" cy="10" r="1.6" />
      <circle cx="14.5" cy="10" r="1.6" />
      <circle cx="12" cy="14.5" r="1.6" />
    </>
  ),
};

function safeLocal() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export default function ToolsHome() {
  const [lang, setLang] = useState(() => (safeLocal()?.getItem("lang") === "ar" ? "ar" : "en"));
  const c = T[lang];
  const font = lang === "ar" ? "'IBM Plex Sans Arabic', Tahoma, sans-serif" : "Inter, system-ui, sans-serif";
  const display = lang === "ar" ? font : "'Space Grotesk', Inter, system-ui, sans-serif";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = c.dir;
    document.title = lang === "ar" ? "أدوات هندسية | علي محمد رشاد" : "Engineering Tools | Ali Mohamed Rashad";
    safeLocal()?.setItem("lang", lang);
  }, [lang, c.dir]);

  const spot = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  return (
    <div dir={c.dir} style={{ fontFamily: font }} className="min-h-screen bg-[#05070a] text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#05070a]/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-5 md:px-8 py-4 flex items-center justify-between">
          <a href="/" className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-cyan-400 transition">
            <svg viewBox="0 0 24 24" className="w-4 h-4 rtl:-scale-x-100" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            <span dir="ltr">{c.back}</span>
          </a>
          <button
            onClick={() => setLang(lang === "en" ? "ar" : "en")}
            style={{ fontFamily: lang === "en" ? "'IBM Plex Sans Arabic', Tahoma, sans-serif" : "Inter, sans-serif" }}
            className="h-10 min-w-10 px-3 rounded-full border border-white/20 text-sm hover:border-cyan-400 hover:text-cyan-400 transition"
          >
            {c.switchTo}
          </button>
        </div>
      </header>

      <main className="relative max-w-6xl mx-auto px-5 md:px-8 py-16 md:py-24">
        <div className="absolute -top-10 start-0 w-[500px] h-[400px] rounded-full bg-cyan-500/10 blur-[140px] pointer-events-none" />

        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="relative mb-14">
          <p className={`text-cyan-400 mb-4 ${lang === "ar" ? "text-sm" : "text-xs uppercase tracking-[0.25em]"}`}>{c.label}</p>
          <h1 style={{ fontFamily: display }} className="text-4xl md:text-6xl font-semibold tracking-tight mb-6">
            {c.title}
          </h1>
          <p className="text-lg text-white/60 max-w-2xl">{c.intro}</p>
        </motion.div>

        <div className="relative grid md:grid-cols-2 gap-6">
          {TOOLS.map((tool, i) => (
            <motion.a
              key={tool.href}
              href={tool.href}
              onMouseMove={spot}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.1 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03] p-8 md:p-10 hover:border-cyan-400/50 transition-colors"
            >
              <span
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: "radial-gradient(420px circle at var(--x,50%) var(--y,50%), rgba(34,211,238,0.13), transparent 45%)" }}
              />
              <div className="relative">
                <span className="w-14 h-14 grid place-items-center rounded-2xl bg-gradient-to-br from-cyan-400/20 to-blue-600/10 text-cyan-400 ring-1 ring-cyan-400/20 mb-8 transition-transform duration-500 group-hover:scale-110">
                  <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    {icons[tool.icon]}
                  </svg>
                </span>
                <h2 style={{ fontFamily: display }} className="text-2xl font-semibold mb-3">
                  {tool[lang].title}
                </h2>
                <p className="text-white/60 leading-relaxed mb-8">{tool[lang].text}</p>
                <span className="inline-flex items-center gap-2 text-cyan-300 font-medium">
                  {c.open}
                  <svg viewBox="0 0 24 24" className="w-4 h-4 rtl:-scale-x-100 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        <p className="relative mt-14 text-sm text-white/40">{c.by}</p>
      </main>
    </div>
  );
}