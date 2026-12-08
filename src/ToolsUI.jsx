import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* Shared building blocks for every engineering tool page */

export const COMMON = {
  en: {
    dir: "ltr",
    switchTo: "عربي",
    back: "All tools",
    label: "Engineering Tools",
    project: "Project",
    projectPh: "e.g. Pearl House III",
    reference: "Reference",
    referencePh: "e.g. DB-GF / MDB-01",
    date: "Date",
    result: "Result",
    print: "Print / Save PDF",
    preparedBy: "Prepared with alirashad.com/tools",
    add: "Add row",
    remove: "Remove",
    reset: "Clear all",
    qty: "Qty",
    description: "Description",
    optional: "optional",
    total: "Total",
  },
  ar: {
    dir: "rtl",
    switchTo: "EN",
    back: "كل الأدوات",
    label: "أدوات هندسية",
    project: "المشروع",
    projectPh: "مثال: Pearl House III",
    reference: "المرجع",
    referencePh: "مثال: DB-GF / MDB-01",
    date: "التاريخ",
    result: "النتيجة",
    print: "طباعة / حفظ PDF",
    preparedBy: "تم الإعداد بواسطة alirashad.com/tools",
    add: "إضافة سطر",
    remove: "حذف",
    reset: "مسح الكل",
    qty: "العدد",
    description: "الوصف",
    optional: "اختياري",
    total: "الإجمالي",
  },
};

export const fmt = (n, d = 0) => Number(n).toLocaleString("en-US", { maximumFractionDigits: d, minimumFractionDigits: d });
export const num = (v) => {
  const n = parseFloat(v);
  return Number.isFinite(n) ? n : 0;
};

export const inputCls =
  "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white placeholder:text-white/30 outline-none transition focus:border-cyan-400 print:border-black/20 print:bg-white print:text-black";
export const optCls = "bg-[#0b0f14]";

function safeLocal() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function useLang(titles) {
  const [lang, setLang] = useState(() => (safeLocal()?.getItem("lang") === "ar" ? "ar" : "en"));
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    if (titles) document.title = `${titles[lang]} | ${lang === "ar" ? "علي محمد رشاد" : "Ali Mohamed Rashad"}`;
    safeLocal()?.setItem("lang", lang);
  }, [lang, titles]);
  return [lang, setLang];
}

export const fonts = (lang) =>
  lang === "ar"
    ? { body: "'IBM Plex Sans Arabic', Tahoma, sans-serif", display: "'IBM Plex Sans Arabic', Tahoma, sans-serif" }
    : { body: "Inter, system-ui, sans-serif", display: "'Space Grotesk', Inter, system-ui, sans-serif" };

/* Full page: top bar, title, project/reference card, print header, notes */
export function ToolPage({ lang, setLang, title, intro, reportTitle, children, notes, extraPrintLine }) {
  const c = COMMON[lang];
  const f = fonts(lang);
  const [project, setProject] = useState("");
  const [reference, setReference] = useState("");
  const today = new Date().toLocaleDateString(lang === "ar" ? "ar-AE" : "en-GB");

  return (
    <div dir={c.dir} style={{ fontFamily: f.body, WebkitPrintColorAdjust: "exact", printColorAdjust: "exact" }} className="min-h-screen bg-[#05070a] text-white print:bg-white print:text-black">
      <header className="print:hidden sticky top-0 z-50 border-b border-white/10 bg-[#05070a]/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-5 md:px-8 py-4 flex items-center justify-between">
          <a href="/tools" className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-cyan-400 transition">
            <svg viewBox="0 0 24 24" className="w-4 h-4 rtl:-scale-x-100" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            {c.back}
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

      <main className="max-w-6xl mx-auto px-5 md:px-8 py-12 md:py-16 print:p-0 print:max-w-none">
        <div className="hidden print:block mb-6 pb-4 border-b-2 border-black">
          <h1 style={{ fontFamily: f.display }} className="text-2xl font-bold">
            {reportTitle}
          </h1>
          <div className="mt-3 grid grid-cols-3 gap-4 text-sm">
            <p>
              <b>{c.project}:</b> {project || "—"}
            </p>
            <p>
              <b>{c.reference}:</b> {reference || "—"}
            </p>
            <p>
              <b>{c.date}:</b> {today}
            </p>
          </div>
          {extraPrintLine && <p className="mt-2 text-sm">{extraPrintLine}</p>}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="print:hidden mb-10">
          <p className={`text-cyan-400 mb-4 ${lang === "ar" ? "text-sm" : "text-xs uppercase tracking-[0.25em]"}`}>{c.label}</p>
          <h1 style={{ fontFamily: f.display }} className="text-4xl md:text-5xl font-semibold tracking-tight mb-5">
            {title}
          </h1>
          <p className="text-lg text-white/60 max-w-2xl">{intro}</p>
        </motion.div>

        <Card className="print:hidden mb-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label={c.project}>
              <input className={inputCls} value={project} placeholder={c.projectPh} onChange={(e) => setProject(e.target.value)} />
            </Field>
            <Field label={c.reference}>
              <input className={inputCls} value={reference} placeholder={c.referencePh} onChange={(e) => setReference(e.target.value)} />
            </Field>
          </div>
        </Card>

        {children}

        {notes && <p className="mt-6 text-xs text-white/40 leading-relaxed print:text-black/70 whitespace-pre-line">{notes}</p>}
        <p className="hidden print:block mt-2 text-xs text-black/50">{c.preparedBy}</p>
      </main>
    </div>
  );
}

export function Card({ children, className = "", glow = false, title, lang = "en" }) {
  return (
    <div className={`relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 print:bg-white print:border-black/30 print:break-inside-avoid ${className}`}>
      {glow && <div className="print:hidden absolute -top-24 -end-24 w-64 h-64 rounded-full bg-cyan-400/15 blur-3xl pointer-events-none" />}
      <div className="relative">
        {title && (
          <h2 style={{ fontFamily: fonts(lang).display }} className="text-lg font-semibold mb-5">
            {title}
          </h2>
        )}
        {children}
      </div>
    </div>
  );
}

export function Field({ label, children, small }) {
  return (
    <label className="block">
      <span className={`block mb-1.5 text-white/50 print:text-black/60 ${small ? "text-xs" : "text-sm"}`}>{label}</span>
      {children}
    </label>
  );
}

export function Stat({ label, value, accent, wide }) {
  return (
    <div className={`rounded-2xl border border-white/10 bg-white/[0.02] p-4 print:border-black/20 ${wide ? "col-span-2" : ""}`}>
      <dt className="text-xs text-white/50 print:text-black/60">{label}</dt>
      <dd className={`mt-1 font-semibold ${accent ? "text-cyan-300 print:text-black" : ""}`} dir="ltr">
        {value}
      </dd>
    </div>
  );
}

/* Big animated result number */
export function BigResult({ label, value, unit, lang, bad }) {
  return (
    <div className="mb-6">
      <p className="text-sm text-white/50 print:text-black/60">{label}</p>
      <AnimatePresence mode="wait">
        <motion.p
          key={String(value)}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          style={{ fontFamily: fonts(lang).display }}
          className="text-5xl font-semibold tracking-tight mt-1"
          dir="ltr"
        >
          {bad ? (
            <span className="text-2xl text-red-400">{value}</span>
          ) : (
            <>
              <span className="bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent print:text-black">{value}</span>
              {unit && <span className="text-2xl text-white/40 print:text-black/60"> {unit}</span>}
            </>
          )}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

export function Bar({ pct, limit = 100, danger }) {
  const w = Math.max(0, Math.min(pct, 100));
  return (
    <div className="relative h-3 rounded-full bg-white/10 overflow-hidden print:bg-black/10" dir="ltr">
      <motion.div
        className={`absolute inset-y-0 left-0 ${danger ? "bg-red-400" : "bg-gradient-to-r from-cyan-400 to-blue-500"}`}
        initial={{ width: 0 }}
        animate={{ width: `${w}%` }}
        transition={{ duration: 0.6 }}
      />
      {limit < 100 && <div className="absolute inset-y-0 w-0.5 bg-white print:bg-black" style={{ left: `${limit}%` }} />}
    </div>
  );
}

export function PrintButton({ lang }) {
  return (
    <button
      onClick={() => window.print()}
      className="print:hidden mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-white text-black font-medium hover:bg-cyan-300 transition"
    >
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z" />
      </svg>
      {COMMON[lang].print}
    </button>
  );
}

export function AddButton({ onClick, label }) {
  return (
    <button onClick={onClick} className="print:hidden inline-flex items-center gap-2 px-5 py-3 rounded-full border border-cyan-400/40 text-cyan-300 hover:bg-cyan-400/10 transition">
      <span className="text-lg leading-none">+</span> {label}
    </button>
  );
}

export function RemoveButton({ onClick, label, hidden }) {
  return (
    <button onClick={onClick} className={`print:hidden text-xs text-white/40 hover:text-red-400 transition ${hidden ? "invisible" : ""}`}>
      {label}
    </button>
  );
}

/* Two-column layout: inputs left, sticky result right */
export function Layout({ left, right }) {
  return (
    <div className="grid lg:grid-cols-[1.3fr_1fr] gap-6 items-start print:block">
      <div className="space-y-6">{left}</div>
      <div className="lg:sticky lg:top-24 space-y-6 print:static print:mt-6">{right}</div>
    </div>
  );
}

/* Simple table */
export function Table({ head, rows, highlight, dir }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm" dir={dir}>
        <thead>
          <tr className="text-white/50 print:text-black/60">
            {head.map((h, i) => (
              <th key={i} className={`font-normal py-2 px-2 ${i === 0 ? "text-start" : "text-end"}`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri} className={`border-t border-white/5 print:border-black/10 ${highlight === ri ? "bg-cyan-400/10 font-semibold print:bg-black/5" : ""}`}>
              {r.map((cell, ci) => (
                <td key={ci} className={`py-2 px-2 ${ci === 0 ? "text-start" : "text-end"}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

let rowId = 1;
export const nextId = () => rowId++;