import { useEffect, useState } from "react";
import { motion } from "framer-motion";

/* Engineering tools — add new tools to this list */
const TOOLS = [
  // Electrical
  { group: "elec", href: "/tools/cable-size", icon: "cable",
    en: { title: "Cable size & voltage drop", text: "Cable and breaker from DEWA Appendix 5, checked against the 4% voltage drop limit." },
    ar: { title: "مقاس الكابل وهبوط الجهد", text: "الكابل والقاطع من الملحق 5 لديوا مع التحقق من حد هبوط الجهد 4%." } },
  { group: "elec", href: "/tools/cable-tray", icon: "tray",
    en: { title: "Cable tray & ladder sizing", text: "Smallest tray or ladder for your NCI cables, per DEWA Appendix 12." },
    ar: { title: "مقاس حوامل وسلالم الكابلات", text: "أصغر حامل أو سلّم لكابلات NCI وفق الملحق 12 لديوا." } },
  { group: "elec", href: "/tools/conduit", icon: "conduit",
    en: { title: "Conduit wire capacity", text: "Max single-core wires per 20 / 25 / 32 mm conduit, plus draw-in boxes." },
    ar: { title: "سعة الأسلاك داخل المواسير", text: "أقصى عدد أسلاك لكل ماسورة 20 / 25 / 32 مم مع صناديق السحب." } },
  { group: "elec", href: "/tools/trunking", icon: "trunking",
    en: { title: "Trunking fill", text: "Smallest trunking for single-core cables at the 40% space factor." },
    ar: { title: "امتلاء الترنكنج", text: "أصغر ترنكنج للكابلات أحادية القطب بنسبة امتلاء 40%." } },
  { group: "elec", href: "/tools/load-schedule", icon: "load",
    en: { title: "Load schedule & max demand", text: "Connected load per phase, maximum demand and DEWA feeder size." },
    ar: { title: "جدول الأحمال والحمل الأقصى", text: "الحمل الموصول لكل طور والحمل الأقصى ومقاس مغذي ديوا." } },
  { group: "elec", href: "/tools/earthing", icon: "earth",
    en: { title: "Earth conductor (ECC) & bonding", text: "Minimum ECC and bonding size for any phase conductor (DEWA Appendix 9)." },
    ar: { title: "موصل الأرضي والربط", text: "أقل مقاس لموصل الأرضي والربط لأي موصل طور (الملحق 9)." } },
  { group: "elec", href: "/tools/rcd", icon: "rcd",
    en: { title: "Earth leakage (RCD) selection", text: "Recommended RCCB/ELCB sensitivity per circuit (DEWA Appendix 10)." },
    ar: { title: "اختيار قواطع التسرب الأرضي", text: "حساسية قاطع التسرب الموصى بها لكل دائرة (الملحق 10)." } },
  { group: "elec", href: "/tools/power-factor", icon: "pf",
    en: { title: "Power factor correction", text: "Capacitor bank kVAr to reach DEWA's 0.9–0.95 power factor." },
    ar: { title: "تحسين معامل القدرة", text: "سعة المكثفات kVAr للوصول إلى معامل قدرة ديوا 0.9–0.95." } },
  { group: "elec", href: "/tools/supports", icon: "support",
    en: { title: "Support & fixing spacing", text: "Max spacing of supports for trunking, conduit and armoured cables." },
    ar: { title: "مسافات التثبيت والحوامل", text: "أقصى مسافة بين حوامل الترنكنج والمواسير والكابلات المسلّحة." } },
  // ELV
  { group: "elv", href: "/tools/cctv-storage", icon: "cctv",
    en: { title: "CCTV storage & bandwidth", text: "NVR storage, hard disks with RAID and bandwidth for your retention days." },
    ar: { title: "تخزين كاميرات المراقبة", text: "مساحة NVR والأقراص مع RAID وعرض النطاق لمدة الاحتفاظ." } },
  { group: "elv", href: "/tools/poe", icon: "poe",
    en: { title: "PoE switch budget", text: "PoE power, ports and switch size for cameras, APs, phones and readers." },
    ar: { title: "ميزانية سويتش PoE", text: "طاقة PoE والمنافذ ومقاس السويتش للكاميرات ونقاط الوصول والهواتف." } },
  { group: "elv", href: "/tools/ups", icon: "ups",
    en: { title: "UPS & battery sizing", text: "UPS kVA and battery Ah for the backup time your systems need." },
    ar: { title: "مقاس UPS والبطاريات", text: "قدرة UPS وسعة البطاريات لزمن الاحتياط المطلوب." } },
];

const T = {
  en: {
    dir: "ltr",
    switchTo: "عربي",
    back: "alirashad.com",
    label: "Engineering Tools",
    title: "Electrical & ELV calculators",
    intro: "Free tools for electrical and ELV engineers in the UAE. Electrical tools follow the DEWA Regulations for Electrical Installations (2017). Every result can be printed as a PDF report.",
    open: "Open tool",
    elec: "Electrical",
    elv: "ELV & Security",
    by: "By Ali Mohamed Rashad — Electrical & ELV Engineer",
  },
  ar: {
    dir: "rtl",
    switchTo: "EN",
    back: "alirashad.com",
    label: "أدوات هندسية",
    title: "حاسبات الكهرباء والتيار الخفيف",
    intro: "أدوات مجانية لمهندسي الكهرباء والتيار الخفيف في الإمارات. أدوات الكهرباء مبنية على لوائح ديوا للتمديدات الكهربائية (2017). يمكن طباعة كل نتيجة كتقرير PDF.",
    open: "افتح الأداة",
    elec: "الكهرباء",
    elv: "التيار الخفيف والأنظمة الأمنية",
    by: "إعداد علي محمد رشاد — مهندس كهرباء وأنظمة التيار الخفيف",
  },
};

const icons = {
  tray: <><path d="M3 8v8h18V8" /><path d="M7 12h.01M11 12h.01M15 12h.01" /><path d="M3 8h18" /></>,
  conduit: <><circle cx="12" cy="12" r="9" /><circle cx="9.5" cy="10" r="1.6" /><circle cx="14.5" cy="10" r="1.6" /><circle cx="12" cy="14.5" r="1.6" /></>,
  cable: <><path d="M4 18c4 0 4-12 8-12s4 12 8 12" /><path d="M3 18h2M19 18h2" /></>,
  trunking: <><rect x="3" y="7" width="18" height="10" rx="1" /><path d="M3 10h18" /></>,
  load: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>,
  earth: <><path d="M12 3v9M5 12h14M7.5 15.5h9M10 19h4" /></>,
  rcd: <><rect x="6" y="3" width="12" height="18" rx="2" /><path d="M10 8h4M12 12v5" /></>,
  pf: <><path d="M2 12c2.5-6 5.5-6 8 0s5.5 6 8 0" /><path d="M20 6v12" /></>,
  support: <><path d="M4 4v16M20 4v16M4 8h16M4 16h16" /></>,
  cctv: <><path d="M3 7l12 3-2 5L3 12z" /><path d="M15 12l3 1M18 10v6M3 12v6" /></>,
  poe: <><rect x="3" y="8" width="18" height="8" rx="1" /><path d="M7 12h.01M11 12h.01M15 12h.01M13 4l-3 4h4l-3 4" /></>,
  ups: <><rect x="4" y="7" width="14" height="12" rx="1" /><path d="M18 11h2v4h-2M11 9l-2 4h4l-2 4" /></>,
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

        {["elec", "elv"].map((g) => (
          <section key={g} className="relative mb-14">
            <h2 style={{ fontFamily: display }} className="text-2xl font-semibold mb-6 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              {c[g]}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {TOOLS.filter((x) => x.group === g).map((tool, i) => (
                <motion.a
                  key={tool.href}
                  href={tool.href}
                  onMouseMove={spot}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.05 }}
                  whileHover={{ y: -6 }}
                  className="group relative overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.03] p-7 hover:border-cyan-400/50 transition-colors flex flex-col"
                >
                  <span
                    className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: "radial-gradient(380px circle at var(--x,50%) var(--y,50%), rgba(34,211,238,0.13), transparent 45%)" }}
                  />
                  <span className="relative w-12 h-12 grid place-items-center rounded-2xl bg-gradient-to-br from-cyan-400/20 to-blue-600/10 text-cyan-400 ring-1 ring-cyan-400/20 mb-6 transition-transform duration-500 group-hover:scale-110">
                    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                      {icons[tool.icon]}
                    </svg>
                  </span>
                  <h3 style={{ fontFamily: display }} className="relative text-xl font-semibold mb-2">
                    {tool[lang].title}
                  </h3>
                  <p className="relative text-sm text-white/60 leading-relaxed mb-6 flex-1">{tool[lang].text}</p>
                  <span className="relative inline-flex items-center gap-2 text-sm text-cyan-300 font-medium">
                    {c.open}
                    <svg viewBox="0 0 24 24" className="w-4 h-4 rtl:-scale-x-100 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </span>
                </motion.a>
              ))}
            </div>
          </section>
        ))}

        <p className="relative mt-14 text-sm text-white/40">{c.by}</p>
      </main>
    </div>
  );
}