import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ================================================================== */
/*  DEWA Regulations for Electrical Installations (2017)              */
/*  Appendix 12, Clause 2 — Conduits                                  */
/*  Maximum number of single-core insulated cables drawn into a       */
/*  conduit. null = not listed in the DEWA table.                     */
/* ================================================================== */
const CONDUITS = [20, 25, 32]; // conduit size, mm
const DEWA_TABLE = {
  1.5: { 20: 7, 25: 12, 32: null },
  2.5: { 20: 5, 25: 9, 32: 12 },
  4: { 20: 3, 25: 6, 32: 9 },
  6: { 20: null, 25: 5, 32: 8 },
  10: { 20: null, 25: 3, 32: 6 },
  16: { 20: null, 25: null, 32: 4 },
  25: { 20: null, 25: null, 32: 3 },
};
const SIZES = Object.keys(DEWA_TABLE).map(Number).sort((a, b) => a - b);

/* Draw-in boxes — DEWA clause 6.1.7 */
const BOX_STRAIGHT_RUN = 15; // m
const BOX_EVERY_BENDS = 2;

const T = {
  en: {
    dir: "ltr",
    switchTo: "عربي",
    back: "All tools",
    label: "Engineering Tools",
    title: "Conduit wire capacity",
    intro: "How many single-core insulated wires fit in a conduit, as per DEWA Regulations 2017 (Appendix 12). Add the wires in the run to get the right conduit size.",
    project: "Project",
    projectPh: "e.g. Terrazzo Residences",
    circuitRef: "Circuit / conduit reference",
    circuitRefPh: "e.g. DB-GF · Lighting L1–L4",
    wires: "Wires in the conduit",
    size: "Conductor size (mm²)",
    qty: "Number of wires",
    add: "Add wire size",
    remove: "Remove",
    reset: "Clear all",
    result: "Result",
    recommended: "Recommended conduit",
    empty: "Add at least one wire size and quantity.",
    noFit: "No single conduit up to 32 mm is allowed for these wires. Split them into two conduits, or use trunking.",
    notListed: "Not in DEWA table",
    used: "Use of DEWA capacity",
    spare: "Spare wires",
    spareOf: "more of",
    total: "Total wires",
    capacity: "Conduit options",
    conduit: "Conduit",
    status: "Status",
    ok: "OK",
    over: "Too full",
    na: "Not allowed",
    tableTitle: "DEWA table — maximum wires per conduit",
    tableNote: "Highlighted: sizes in your list and the recommended conduit.",
    boxes: "Draw-in boxes (DEWA 6.1.7)",
    length: "Straight run length (m)",
    bends: "Number of 90° bends",
    boxesNeeded: "Minimum draw-in boxes",
    boxesRule: "Required in straight runs over 15 m, and for every 2 bends.",
    optional: "optional",
    print: "Print / Save PDF",
    reportTitle: "Conduit Wire Capacity Report",
    date: "Date",
    method: "Method: DEWA Regulations for Electrical Installations 2017, Appendix 12, Clause 2 (Conduits) — maximum number of single-core insulated cables per conduit size. For mixed sizes, each size uses its share of the table limit (wires ÷ DEWA max) and the shares must add up to 100% or less. Draw-in boxes per clause 6.1.7.",
    note: "Conduit size must also allow the cables to be drawn in freely without damaging the insulation. Apply current-carrying-capacity correction factors for grouped circuits separately.",
    preparedBy: "Prepared with alirashad.com/tools",
  },
  ar: {
    dir: "rtl",
    switchTo: "EN",
    back: "كل الأدوات",
    label: "أدوات هندسية",
    title: "سعة الأسلاك داخل المواسير",
    intro: "عدد الأسلاك أحادية القطب المعزولة المسموح بها داخل الماسورة وفق لوائح ديوا 2017 (الملحق 12). أضف الأسلاك الموجودة في المسار لمعرفة المقاس المناسب.",
    project: "المشروع",
    projectPh: "مثال: Terrazzo Residences",
    circuitRef: "مرجع الدائرة / الماسورة",
    circuitRefPh: "مثال: DB-GF · إنارة L1–L4",
    wires: "الأسلاك داخل الماسورة",
    size: "مقطع الموصل (مم²)",
    qty: "عدد الأسلاك",
    add: "إضافة مقاس سلك",
    remove: "حذف",
    reset: "مسح الكل",
    result: "النتيجة",
    recommended: "الماسورة الموصى بها",
    empty: "أضف مقاس سلك وعدداً واحداً على الأقل.",
    noFit: "لا توجد ماسورة واحدة حتى 32 مم مسموحة لهذه الأسلاك. قسّمها على ماسورتين أو استخدم مجرى كابلات (ترنكنج).",
    notListed: "غير مذكور في جدول ديوا",
    used: "نسبة استخدام سعة ديوا",
    spare: "أسلاك إضافية متاحة",
    spareOf: "إضافية من",
    total: "إجمالي الأسلاك",
    capacity: "خيارات المواسير",
    conduit: "الماسورة",
    status: "الحالة",
    ok: "مناسب",
    over: "ممتلئة",
    na: "غير مسموح",
    tableTitle: "جدول ديوا — أقصى عدد أسلاك لكل ماسورة",
    tableNote: "المظلل: المقاسات في قائمتك والماسورة الموصى بها.",
    boxes: "صناديق السحب (ديوا 6.1.7)",
    length: "طول المسار المستقيم (م)",
    bends: "عدد الانحناءات 90°",
    boxesNeeded: "الحد الأدنى لصناديق السحب",
    boxesRule: "مطلوبة في المسارات المستقيمة التي تزيد عن 15 م، ولكل انحناءين.",
    optional: "اختياري",
    print: "طباعة / حفظ PDF",
    reportTitle: "تقرير سعة الأسلاك داخل المواسير",
    date: "التاريخ",
    method: "الطريقة: لوائح ديوا للتمديدات الكهربائية 2017، الملحق 12، البند 2 (المواسير) — أقصى عدد للكابلات أحادية القطب المعزولة لكل مقاس ماسورة. عند اختلاف المقاسات يُحسب لكل مقاس نصيبه من حد الجدول (عدد الأسلاك ÷ الحد الأقصى لديوا) ويجب ألا يتجاوز المجموع 100%. صناديق السحب وفق البند 6.1.7.",
    note: "يجب أن يسمح مقاس الماسورة بسحب الكابلات بسهولة دون الإضرار بالعزل. تُطبّق معاملات تصحيح سعة التيار للدوائر المجمّعة بشكل منفصل.",
    preparedBy: "تم الإعداد بواسطة alirashad.com/tools",
  },
};

const fmt = (n, d = 0) => Number(n).toLocaleString("en-US", { maximumFractionDigits: d, minimumFractionDigits: d });
let nextId = 1;
const newRow = (size = 2.5, qty = "") => ({ id: nextId++, size, qty });

function safeLocal() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export default function Conduit() {
  const [lang, setLang] = useState(() => (safeLocal()?.getItem("lang") === "ar" ? "ar" : "en"));
  const c = T[lang];
  const font = lang === "ar" ? "'IBM Plex Sans Arabic', Tahoma, sans-serif" : "Inter, system-ui, sans-serif";
  const display = lang === "ar" ? font : "'Space Grotesk', Inter, system-ui, sans-serif";

  const [project, setProject] = useState("");
  const [ref, setRef] = useState("");
  const [rows, setRows] = useState(() => [newRow()]);
  const [length, setLength] = useState("");
  const [bends, setBends] = useState("");

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = c.dir;
    document.title = lang === "ar" ? "سعة الأسلاك داخل المواسير | علي محمد رشاد" : "Conduit Wire Capacity | Ali Mohamed Rashad";
    safeLocal()?.setItem("lang", lang);
  }, [lang, c.dir]);

  const updateRow = (id, patch) => setRows((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r)));

  const calc = useMemo(() => {
    // Combine rows with the same size
    const bySize = {};
    rows.forEach((r) => {
      const q = parseInt(r.qty, 10);
      if (q > 0) bySize[r.size] = (bySize[r.size] || 0) + q;
    });
    const sizes = Object.keys(bySize).map(Number).sort((a, b) => a - b);
    if (!sizes.length) return null;

    const total = sizes.reduce((s, z) => s + bySize[z], 0);
    const options = CONDUITS.map((d) => {
      const allowed = sizes.every((z) => DEWA_TABLE[z][d] != null);
      const share = allowed ? sizes.reduce((s, z) => s + bySize[z] / DEWA_TABLE[z][d], 0) : null;
      return { d, allowed, share: share == null ? null : share * 100, fits: allowed && share <= 1 + 1e-9 };
    });
    const best = options.find((o) => o.fits);
    const single = sizes.length === 1 ? sizes[0] : null;
    const spare = best && single ? DEWA_TABLE[single][best.d] - bySize[single] : null;
    return { bySize, sizes, total, options, best, single, spare };
  }, [rows]);

  const boxes = useMemo(() => {
    const L = parseFloat(length) || 0;
    const B = parseInt(bends, 10) || 0;
    if (!L && !B) return null;
    const byLength = L > BOX_STRAIGHT_RUN ? Math.ceil(L / BOX_STRAIGHT_RUN) - 1 : 0;
    const byBends = Math.floor(B / BOX_EVERY_BENDS);
    return { byLength, byBends, min: Math.max(byLength, byBends) };
  }, [length, bends]);

  const reset = () => {
    setProject("");
    setRef("");
    setRows([newRow()]);
    setLength("");
    setBends("");
  };

  const today = new Date().toLocaleDateString(lang === "ar" ? "ar-AE" : "en-GB");
  const input =
    "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white placeholder:text-white/30 outline-none transition focus:border-cyan-400 print:border-black/20 print:bg-white print:text-black";

  return (
    <div dir={c.dir} style={{ fontFamily: font, WebkitPrintColorAdjust: "exact", printColorAdjust: "exact" }} className="min-h-screen bg-[#05070a] text-white print:bg-white print:text-black">
      <TopBar c={c} lang={lang} setLang={setLang} />

      <main className="max-w-6xl mx-auto px-5 md:px-8 py-12 md:py-16 print:p-0 print:max-w-none">
        {/* Print header */}
        <div className="hidden print:block mb-6 pb-4 border-b-2 border-black">
          <h1 style={{ fontFamily: display }} className="text-2xl font-bold">
            {c.reportTitle}
          </h1>
          <div className="mt-3 grid grid-cols-3 gap-4 text-sm">
            <p>
              <b>{c.project}:</b> {project || "—"}
            </p>
            <p>
              <b>{c.circuitRef}:</b> {ref || "—"}
            </p>
            <p>
              <b>{c.date}:</b> {today}
            </p>
          </div>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="print:hidden mb-12">
          <p className={`text-cyan-400 mb-4 ${lang === "ar" ? "text-sm" : "text-xs uppercase tracking-[0.25em]"}`}>{c.label}</p>
          <h1 style={{ fontFamily: display }} className="text-4xl md:text-5xl font-semibold tracking-tight mb-5">
            {c.title}
          </h1>
          <p className="text-lg text-white/60 max-w-2xl">{c.intro}</p>
        </motion.div>

        <div className="grid lg:grid-cols-[1.25fr_1fr] gap-6 items-start print:block">
          {/* ============================ INPUTS ============================ */}
          <div className="space-y-6">
            <Card className="print:hidden">
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label={c.project}>
                  <input className={input} value={project} placeholder={c.projectPh} onChange={(e) => setProject(e.target.value)} />
                </Field>
                <Field label={c.circuitRef}>
                  <input className={input} value={ref} placeholder={c.circuitRefPh} onChange={(e) => setRef(e.target.value)} />
                </Field>
              </div>
            </Card>

            <Card className="print:border-0 print:p-0 print:rounded-none print:overflow-visible">
              <h2 style={{ fontFamily: display }} className="text-lg font-semibold mb-5">
                {c.wires}
              </h2>

              <div className="space-y-3 print:hidden">
                <AnimatePresence initial={false}>
                  {rows.map((r) => (
                    <motion.div
                      key={r.id}
                      layout
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, height: 0 }}
                      className="grid grid-cols-[1fr_1fr_auto] gap-3 items-end rounded-2xl border border-white/10 bg-white/[0.02] p-4"
                    >
                      <Field label={c.size} small>
                        <select className={input} value={r.size} onChange={(e) => updateRow(r.id, { size: Number(e.target.value) })} dir="ltr">
                          {SIZES.map((z) => (
                            <option key={z} value={z} className="bg-[#0b0f14]">
                              {z} mm²
                            </option>
                          ))}
                        </select>
                      </Field>
                      <Field label={c.qty} small>
                        <input type="number" min="1" inputMode="numeric" className={input} value={r.qty} placeholder="0" onChange={(e) => updateRow(r.id, { qty: e.target.value })} dir="ltr" />
                      </Field>
                      <button
                        onClick={() => setRows((rs) => rs.filter((x) => x.id !== r.id))}
                        disabled={rows.length === 1}
                        className="h-[50px] px-3 text-xs text-white/40 hover:text-red-400 disabled:opacity-0 transition"
                      >
                        {c.remove}
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    onClick={() => setRows((rs) => [...rs, newRow()])}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-cyan-400/40 text-cyan-300 hover:bg-cyan-400/10 transition"
                  >
                    <span className="text-lg leading-none">+</span> {c.add}
                  </button>
                  <button onClick={reset} className="px-5 py-3 rounded-full text-white/50 hover:text-white transition">
                    {c.reset}
                  </button>
                </div>
              </div>

              {/* Print: wire schedule */}
              {calc && (
                <table className="hidden print:table w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b-2 border-black">
                      <th className="py-2 text-start">{c.size}</th>
                      <th className="py-2 text-end">{c.qty}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {calc.sizes.map((z) => (
                      <tr key={z} className="border-b border-black/20">
                        <td className="py-1.5">{z} mm²</td>
                        <td className="py-1.5 text-end">{calc.bySize[z]}</td>
                      </tr>
                    ))}
                    <tr className="font-bold">
                      <td className="py-2">{c.total}</td>
                      <td className="py-2 text-end">{calc.total}</td>
                    </tr>
                  </tbody>
                </table>
              )}
            </Card>

            {/* Draw-in boxes */}
            <Card className="print:hidden">
              <h2 style={{ fontFamily: display }} className="text-lg font-semibold mb-2">
                {c.boxes}
              </h2>
              <p className="text-sm text-white/50 mb-5">{c.boxesRule}</p>
              <div className="grid sm:grid-cols-3 gap-4 items-end">
                <Field label={c.length} small>
                  <input type="number" min="0" step="0.5" className={input} value={length} placeholder={c.optional} onChange={(e) => setLength(e.target.value)} dir="ltr" />
                </Field>
                <Field label={c.bends} small>
                  <input type="number" min="0" className={input} value={bends} placeholder={c.optional} onChange={(e) => setBends(e.target.value)} dir="ltr" />
                </Field>
                <div className="rounded-xl bg-cyan-400/5 px-4 py-3">
                  <p className="text-xs text-white/50">{c.boxesNeeded}</p>
                  <p className="text-2xl font-semibold text-cyan-300" dir="ltr">
                    {boxes ? boxes.min : "—"}
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* ============================ RESULT ============================ */}
          <div className="lg:sticky lg:top-24 space-y-6 print:static print:mt-6">
            <Card glow className="print:border print:border-black/30">
              <h2 style={{ fontFamily: display }} className="text-lg font-semibold mb-5">
                {c.result}
              </h2>
              {!calc ? (
                <p className="text-white/50">{c.empty}</p>
              ) : (
                <>
                  <p className="text-sm text-white/50 print:text-black/60">{c.recommended}</p>
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={calc.best ? calc.best.d : "none"}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      style={{ fontFamily: display }}
                      className="text-6xl font-semibold tracking-tight mt-1"
                      dir="ltr"
                    >
                      {calc.best ? (
                        <>
                          <span className="bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent print:text-black">Ø{calc.best.d}</span>
                          <span className="text-2xl text-white/40 print:text-black/60"> mm</span>
                        </>
                      ) : (
                        <span className="text-2xl text-red-400">—</span>
                      )}
                    </motion.p>
                  </AnimatePresence>
                  {!calc.best && <p className="mt-3 text-sm text-red-400">{c.noFit}</p>}

                  {calc.best && (
                    <div className="mt-6">
                      <div className="relative h-4 rounded-full bg-white/10 overflow-hidden print:bg-black/10" dir="ltr">
                        <motion.div
                          className="absolute inset-y-0 left-0 bg-gradient-to-r from-cyan-400 to-blue-500"
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.min(calc.best.share, 100)}%` }}
                          transition={{ duration: 0.6 }}
                        />
                      </div>
                    </div>
                  )}

                  <dl className="grid grid-cols-2 gap-3 mt-6">
                    <Stat label={c.total} value={calc.total} />
                    {calc.best && <Stat label={c.used} value={`${fmt(calc.best.share, 1)} %`} accent />}
                    {calc.spare != null && <Stat label={c.spare} value={`${calc.spare} × ${calc.single} mm²`} />}
                    {boxes && <Stat label={c.boxesNeeded} value={boxes.min} />}
                  </dl>

                  <button
                    onClick={() => window.print()}
                    className="print:hidden mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-white text-black font-medium hover:bg-cyan-300 transition"
                  >
                    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z" />
                    </svg>
                    {c.print}
                  </button>
                </>
              )}
            </Card>

            {calc && (
              <Card className="print:border print:border-black/30">
                <h3 style={{ fontFamily: display }} className="font-semibold mb-4">
                  {c.capacity}
                </h3>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-white/40 print:text-black/60">
                      <th className="text-start font-normal pb-2">{c.conduit}</th>
                      <th className="text-end font-normal pb-2">{c.used}</th>
                      <th className="text-end font-normal pb-2">{c.status}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {calc.options.map((o) => {
                      const isBest = calc.best?.d === o.d;
                      return (
                        <tr key={o.d} className={`border-t border-white/5 print:border-black/10 ${isBest ? "bg-cyan-400/10 print:bg-black/5 font-semibold" : ""}`}>
                          <td className="py-2 ps-2" dir="ltr">
                            Ø{o.d} mm
                          </td>
                          <td className="py-2 text-end" dir="ltr">
                            {o.share == null ? "—" : `${fmt(o.share, 1)} %`}
                          </td>
                          <td className={`py-2 pe-2 text-end ${o.fits ? "text-emerald-400 print:text-black" : "text-red-400/80 print:text-black/60"}`}>
                            {o.fits ? c.ok : o.allowed ? c.over : c.na}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </Card>
            )}
          </div>
        </div>

        {/* ======================= DEWA reference table ======================= */}
        <Card className="mt-6 print:mt-6 print:border print:border-black/30">
          <h3 style={{ fontFamily: display }} className="font-semibold mb-1">
            {c.tableTitle}
          </h3>
          <p className="text-xs text-white/40 mb-5 print:text-black/60">{c.tableNote}</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[420px]" dir="ltr">
              <thead>
                <tr className="text-white/50 print:text-black/60">
                  <th className="text-left font-normal py-2 px-3">mm²</th>
                  {CONDUITS.map((d) => (
                    <th key={d} className={`text-center font-normal py-2 px-3 ${calc?.best?.d === d ? "text-cyan-300 print:text-black font-semibold" : ""}`}>
                      Ø{d} mm
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SIZES.map((z) => {
                  const inList = calc?.bySize[z];
                  return (
                    <tr key={z} className={`border-t border-white/5 print:border-black/10 ${inList ? "bg-white/[0.04] print:bg-black/5" : ""}`}>
                      <td className={`py-2 px-3 ${inList ? "font-semibold" : "text-white/60 print:text-black/70"}`}>{z}</td>
                      {CONDUITS.map((d) => {
                        const v = DEWA_TABLE[z][d];
                        const hit = inList && calc?.best?.d === d;
                        return (
                          <td key={d} className={`text-center py-2 px-3 ${hit ? "text-cyan-300 font-semibold print:text-black" : v == null ? "text-white/20 print:text-black/30" : ""}`}>
                            {v ?? "—"}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>

        <p className="mt-6 text-xs text-white/40 leading-relaxed print:text-black/70">
          {c.method}
          <br />
          {c.note}
        </p>
        <p className="hidden print:block mt-2 text-xs text-black/50">{c.preparedBy}</p>
      </main>
    </div>
  );
}

/* ------------------------------------------------------------------ */
export function TopBar({ c, lang, setLang, backHref = "/tools" }) {
  return (
    <header className="print:hidden sticky top-0 z-50 border-b border-white/10 bg-[#05070a]/80 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-4 flex items-center justify-between">
        <a href={backHref} className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-cyan-400 transition">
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
  );
}

function Card({ children, className = "", glow = false }) {
  return (
    <div className={`relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 print:bg-white print:break-inside-avoid ${className}`}>
      {glow && <div className="print:hidden absolute -top-24 -end-24 w-64 h-64 rounded-full bg-cyan-400/15 blur-3xl pointer-events-none" />}
      <div className="relative">{children}</div>
    </div>
  );
}

function Field({ label, children, small }) {
  return (
    <label className="block">
      <span className={`block mb-1.5 text-white/50 print:text-black/60 ${small ? "text-xs" : "text-sm"}`}>{label}</span>
      {children}
    </label>
  );
}

function Stat({ label, value, accent }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 print:border-black/20">
      <dt className="text-xs text-white/50 print:text-black/60">{label}</dt>
      <dd className={`mt-1 font-semibold ${accent ? "text-cyan-300 print:text-black" : ""}`} dir="ltr">
        {value}
      </dd>
    </div>
  );
}