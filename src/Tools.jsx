import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ================================================================== */
/*  CABLE LIBRARY — National Cables Industry (NCI) technical data sheets  */
/*  od = approximate overall diameter (mm), kg = weight (kg/km)       */
/*  To add more cables, copy a line and change the values.            */
/* ================================================================== */
const CABLE_LIBRARY = [
  {
    group: "NCI · Cu/XLPE/SWA/PVC · BS 5467 · 0.6/1 kV",
    items: [
      { name: "4C × 4 mm²", od: 15.0, kg: 520 },
      { name: "4C × 6 mm²", od: 18.0, kg: 750 },
      { name: "4C × 10 mm²", od: 20.0, kg: 990 },
      { name: "4C × 16 mm²", od: 22.0, kg: 1240 },
      { name: "4C × 25 mm²", od: 26.0, kg: 1870 },
      { name: "4C × 35 mm²", od: 29.0, kg: 2335 },
      { name: "4C × 50 mm²", od: 32.0, kg: 2960 },
      { name: "4C × 70 mm²", od: 38.0, kg: 4220 },
      { name: "4C × 95 mm²", od: 42.0, kg: 5370 },
      { name: "4C × 120 mm²", od: 47.0, kg: 6970 },
      { name: "4C × 150 mm²", od: 51.0, kg: 8315 },
      { name: "4C × 185 mm²", od: 56.0, kg: 10010 },
      { name: "4C × 240 mm²", od: 62.0, kg: 12625 },
      { name: "4C × 300 mm²", od: 68.0, kg: 15270 },
    ],
  },
  {
    group: "NCI · Cu/MICA/XLPE/SWA/LSZH Fire Resistant · BS 7846 · 0.6/1 kV",
    items: [
      { name: "FR 4C × 1.5 mm²", od: 14.0, kg: 385 },
      { name: "FR 4C × 2.5 mm²", od: 16.0, kg: 485 },
      { name: "FR 4C × 4 mm²", od: 17.0, kg: 590 },
      { name: "FR 4C × 6 mm²", od: 19.0, kg: 830 },
      { name: "FR 4C × 10 mm²", od: 21.0, kg: 1090 },
      { name: "FR 4C × 16 mm²", od: 25.0, kg: 1325 },
      { name: "FR 4C × 25 mm²", od: 26.0, kg: 1920 },
      { name: "FR 4C × 35 mm²", od: 29.0, kg: 2390 },
      { name: "FR 4C × 50 mm²", od: 33.0, kg: 3020 },
      { name: "FR 4C × 70 mm²", od: 38.0, kg: 4300 },
      { name: "FR 4C × 95 mm²", od: 42.0, kg: 5460 },
      { name: "FR 4C × 120 mm²", od: 47.0, kg: 7060 },
      { name: "FR 4C × 150 mm²", od: 51.0, kg: 8425 },
      { name: "FR 4C × 185 mm²", od: 56.0, kg: 10150 },
      { name: "FR 4C × 240 mm²", od: 62.0, kg: 12780 },
      { name: "FR 4C × 300 mm²", od: 68.0, kg: 15425 },
    ],
  },
];

/* Supports in use (3 m lengths). w × d mm, t = sheet thickness mm.
   The calculator recommends a tray first; if no tray fits, it recommends a cable ladder.
   To add a size, add a line. */
const SUPPORTS = [
  { kind: "tray", w: 50, d: 50, t: 1.0 },
  { kind: "tray", w: 100, d: 50, t: 1.0 },
  { kind: "tray", w: 150, d: 50, t: 1.0 },
  { kind: "tray", w: 225, d: 50, t: 1.2 },
  { kind: "tray", w: 300, d: 50, t: 1.2 },
  { kind: "tray", w: 450, d: 50, t: 1.5 },
  { kind: "tray", w: 600, d: 50, t: 1.5 },
  { kind: "tray", w: 750, d: 50, t: 2.0 },
  { kind: "tray", w: 900, d: 50, t: 2.0 },
  { kind: "ladder", w: 300, d: 125, t: 2.0 },
  { kind: "ladder", w: 450, d: 125, t: 2.0 },
  { kind: "ladder", w: 600, d: 125, t: 2.0 },
  { kind: "ladder", w: 750, d: 125, t: 2.0 },
  { kind: "ladder", w: 900, d: 125, t: 2.0 },
];
const TRAY_LENGTH = 3; // metres per length
const MAX_DEPTH = Math.max(...SUPPORTS.map((x) => x.d));
const specName = (o) => `${o.kind === "ladder" ? "CABLE LADDER" : "CABLE TRAY"} ${o.w} × ${o.d} × ${o.t.toFixed(1)} MM (${TRAY_LENGTH} M LONG)`;

/* DEWA Regulations for Electrical Installations (2017), Appendix 12, Cable Tray:
   3.1 Single-core sheathed cables: total cable cross-section ≤ 50% of tray interior area.
   3.2 Multicore cables: sum of cable diameters ≤ 60% of tray width, single layer.          */
const DEWA_MULTI_WIDTH = 60;
const DEWA_SINGLE_AREA = 50;
const DEFAULT_SPARE = 0; // DEWA sets no separate spare %; add one here if the project spec asks for it

/* ================================================================== */
/*  Text                                                              */
/* ================================================================== */
const T = {
  en: {
    dir: "ltr",
    switchTo: "عربي",
    back: "alirashad.com",
    label: "Engineering Tools",
    title: "Cable tray & ladder sizing calculator",
    intro: "Pick the cables running in the tray. The calculator applies the DEWA Regulations (2017, Appendix 12) and finds the smallest standard tray that complies.",
    project: "Project",
    projectPh: "e.g. Pearl House III",
    trayRef: "Tray reference / route",
    trayRefPh: "e.g. CT-01 · Basement to Roof",
    rules: "Design rules — DEWA Regulations 2017, Appendix 12",
    multiRule: "Multicore: Σ diameters ≤ % of width",
    singleRule: "Single core: Σ areas ≤ % of tray area",
    spare: "Extra spare (optional)",
    spareHint: "DEWA's limits already leave the free space; add extra only if your project spec requires it.",
    coreType: "Type",
    multi: "Multicore",
    single: "Single core",
    widthUsed: "Width used (Σ Ø)",
    areaUsed: "Area fill (single core)",
    utilization: "Use of DEWA limit",
    weight: "Cable weight",
    weightNote: "from datasheet cables only",
    depth: "Tray depth",
    auto: "Auto",
    cables: "Cables",
    cable: "Cable",
    custom: "Custom — type diameter",
    od: "Outer Ø (mm)",
    qty: "Qty",
    circuit: "Circuit / description",
    circuitPh: "optional",
    area: "Area (mm²)",
    addCable: "Add cable",
    remove: "Remove",
    result: "Result",
    recommended: "Recommended cable tray",
    recommendedLadder: "Recommended cable ladder (heavy duty)",
    ladderNote: "No cable tray fits — heavy-duty cable ladder, thickness 2.0 mm · 3 m",
    optionsLadder: "Cable ladder sizes",
    empty: "Add at least one cable with a diameter and quantity to see the result.",
    noFit: "No cable tray or ladder is wide enough. Split the cables into two separate runs.",
    tooDeep: "The largest cable (Ø{od} mm) is deeper than every tray and ladder available. Check the cable selection.",
    thickness: "Thickness",
    routeLength: "Route length (m)",
    routePh: "optional",
    lengths: "Tray lengths",
    lengthsUnit: "× 3 m",
    spec: "Tray specification",
    sumDia: "Σ multicore diameters",
    cableArea: "Single-core cable area",
    remaining: "Remaining capacity",
    largest: "Largest cable Ø",
    trayArea: "Tray area",
    legendCables: "Cables",
    legendSpare: "Extra spare",
    legendFree: "Free up to limit",
    legendLimit: "DEWA limit",
    options: "Other tray sizes",
    size: "Size (W × D)",
    fillCol: "Use of limit",
    status: "Status",
    ok: "OK",
    over: "Over limit",
    tooShallow: "Too shallow",
    print: "Print / Save PDF",
    reset: "Clear all",
    reportTitle: "Cable Tray / Ladder Sizing Report",
    date: "Date",
    method: "Method: DEWA Regulations for Electrical Installations 2017, Appendix 12 (Cable Tray). Multicore cables: sum of overall diameters ≤ 60% of tray width, single layer. Single-core sheathed cables: sum of cross-sections ≤ 50% of tray interior area. Mixed trays: both shares are added and must not exceed 100%. Tray depth must be at least the largest cable diameter. The same limits are applied to cable ladders. A cable tray is recommended first; a heavy-duty cable ladder only when no tray fits.",
    preparedBy: "Prepared with alirashad.com/tools",
    note: "Cable diameters and weights: National Cables Industry (NCI) technical data sheets (approximate values), or entered by the user. Apply current-carrying-capacity correction factors separately. Always confirm against project specifications.",
    total: "Total",
  },
  ar: {
    dir: "rtl",
    switchTo: "EN",
    back: "alirashad.com",
    label: "أدوات هندسية",
    title: "حاسبة مقاس حوامل وسلالم الكابلات",
    intro: "اختر الكابلات الموجودة في الحامل. تطبّق الأداة لوائح ديوا (2017، الملحق 12) وتحدد أصغر مقاس قياسي مطابق.",
    project: "المشروع",
    projectPh: "مثال: Pearl House III",
    trayRef: "مرجع الحامل / المسار",
    trayRefPh: "مثال: CT-01 · من البدروم إلى السطح",
    rules: "معايير التصميم — لوائح ديوا 2017، الملحق 12",
    multiRule: "متعدد الأقطاب: مجموع الأقطار ≤ % من العرض",
    singleRule: "أحادي القطب: مجموع المساحات ≤ % من مساحة الحامل",
    spare: "احتياطي إضافي (اختياري)",
    spareHint: "حدود ديوا تترك المساحة الحرة أصلاً؛ أضف احتياطياً إضافياً فقط إذا طلبته مواصفات المشروع.",
    coreType: "النوع",
    multi: "متعدد الأقطاب",
    single: "أحادي القطب",
    widthUsed: "العرض المستخدم (مجموع الأقطار)",
    areaUsed: "امتلاء المساحة (أحادي القطب)",
    utilization: "نسبة استخدام حد ديوا",
    weight: "وزن الكابلات",
    weightNote: "لكابلات جدول البيانات فقط",
    depth: "عمق الحامل",
    auto: "تلقائي",
    cables: "الكابلات",
    cable: "الكابل",
    custom: "مخصص — أدخل القطر",
    od: "القطر الخارجي (مم)",
    qty: "العدد",
    circuit: "الدائرة / الوصف",
    circuitPh: "اختياري",
    area: "المساحة (مم²)",
    addCable: "إضافة كابل",
    remove: "حذف",
    result: "النتيجة",
    recommended: "حامل الكابلات الموصى به",
    recommendedLadder: "سلّم الكابلات الموصى به (للأحمال الثقيلة)",
    ladderNote: "لا يوجد حامل مناسب — سلّم كابلات للأحمال الثقيلة، سماكة 2.0 مم · 3 م",
    optionsLadder: "مقاسات سلالم الكابلات",
    empty: "أضف كابلاً واحداً على الأقل بقطره وعدده لعرض النتيجة.",
    noFit: "لا يوجد حامل أو سلّم بعرض كافٍ. قسّم الكابلات على مسارين منفصلين.",
    tooDeep: "أكبر كابل (قطر {od} مم) أعمق من كل الحوامل والسلالم المتاحة. راجع اختيار الكابل.",
    thickness: "السماكة",
    routeLength: "طول المسار (م)",
    routePh: "اختياري",
    lengths: "عدد أطوال الحامل",
    lengthsUnit: "× 3 م",
    spec: "مواصفات الحامل",
    sumDia: "مجموع أقطار الكابلات متعددة الأقطاب",
    cableArea: "مساحة الكابلات أحادية القطب",
    remaining: "السعة المتبقية",
    largest: "أكبر قطر كابل",
    trayArea: "مساحة الحامل",
    legendCables: "الكابلات",
    legendSpare: "احتياطي إضافي",
    legendFree: "متاح حتى الحد",
    legendLimit: "حد ديوا",
    options: "مقاسات أخرى",
    size: "المقاس (العرض × العمق)",
    fillCol: "استخدام الحد",
    status: "الحالة",
    ok: "مناسب",
    over: "يتجاوز الحد",
    tooShallow: "العمق غير كافٍ",
    print: "طباعة / حفظ PDF",
    reset: "مسح الكل",
    reportTitle: "تقرير تحديد مقاس حامل / سلّم الكابلات",
    date: "التاريخ",
    method: "الطريقة: لوائح ديوا للتمديدات الكهربائية 2017، الملحق 12 (حوامل الكابلات). الكابلات متعددة الأقطاب: مجموع الأقطار الخارجية ≤ 60% من عرض الحامل وفي طبقة واحدة. الكابلات أحادية القطب المغلّفة: مجموع المقاطع ≤ 50% من المساحة الداخلية للحامل. في الحامل المختلط تُجمع النسبتان ويجب ألا تتجاوزا 100%. يجب ألا يقل عمق الحامل عن أكبر قطر كابل. تُطبّق الحدود نفسها على سلالم الكابلات. يُوصى بالحامل أولاً، وبسلّم الكابلات فقط عند عدم وجود حامل مناسب.",
    preparedBy: "تم الإعداد بواسطة alirashad.com/tools",
    note: "أقطار وأوزان الكابلات من جداول بيانات الشركة الوطنية لصناعة الكابلات (NCI) (قيم تقريبية) أو مُدخلة من المستخدم. تُطبّق معاملات تصحيح سعة التيار بشكل منفصل. يجب التأكد دائماً من مواصفات المشروع.",
    total: "الإجمالي",
  },
};

const fmt = (n, d = 0) => Number(n).toLocaleString("en-US", { maximumFractionDigits: d, minimumFractionDigits: d });
let nextId = 1;
const newRow = () => ({ id: nextId++, cable: "custom", core: "multi", od: "", qty: 1, circuit: "" });

function safeLocal() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

/* ================================================================== */
/*  Page                                                              */
/* ================================================================== */
export default function Tools() {
  const [lang, setLang] = useState(() => (safeLocal()?.getItem("lang") === "ar" ? "ar" : "en"));
  const c = T[lang];
  const font = lang === "ar" ? "'IBM Plex Sans Arabic', Tahoma, sans-serif" : "Inter, system-ui, sans-serif";
  const display = lang === "ar" ? font : "'Space Grotesk', Inter, system-ui, sans-serif";

  const [project, setProject] = useState("");
  const [trayRef, setTrayRef] = useState("");
  const [multiLimit, setMultiLimit] = useState(DEWA_MULTI_WIDTH);
  const [singleLimit, setSingleLimit] = useState(DEWA_SINGLE_AREA);
  const [spare, setSpare] = useState(DEFAULT_SPARE);
  const [depth, setDepth] = useState("auto");
  const [route, setRoute] = useState("");
  const [rows, setRows] = useState(() => [newRow()]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = c.dir;
    document.title = lang === "ar" ? "حاسبة حامل الكابلات | علي محمد رشاد" : "Cable Tray Calculator | Ali Mohamed Rashad";
    safeLocal()?.setItem("lang", lang);
  }, [lang, c.dir]);

  const libraryLookup = useMemo(() => {
    const map = {};
    CABLE_LIBRARY.forEach((g, gi) => g.items.forEach((item, ii) => (map[`${gi}-${ii}`] = { ...item, group: g.group })));
    return map;
  }, []);

  const updateRow = (id, patch) => setRows((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r)));

  const selectCable = (id, value) => {
    if (value === "custom") return updateRow(id, { cable: "custom" });
    updateRow(id, { cable: value, core: "multi", od: String(libraryLookup[value].od) });
  };

  // ------------------------------ calculation ------------------------------
  const calc = useMemo(() => {
    const valid = rows
      .map((r) => ({ ...r, odN: parseFloat(r.od), qtyN: parseInt(r.qty, 10) }))
      .filter((r) => r.odN > 0 && r.qtyN > 0)
      .map((r) => ({
        ...r,
        area: (r.qtyN * Math.PI * r.odN * r.odN) / 4,
        sumDia: r.qtyN * r.odN,
        kgm: r.cable !== "custom" ? (libraryLookup[r.cable].kg / 1000) * r.qtyN : 0,
      }));

    if (!valid.length) return null;

    const k = 1 + spare / 100;
    const multi = valid.filter((r) => r.core === "multi");
    const single = valid.filter((r) => r.core === "single");
    const sumDia = multi.reduce((s, r) => s + r.sumDia, 0);
    const singleArea = single.reduce((s, r) => s + r.area, 0);
    const maxOd = Math.max(...valid.map((r) => r.odN));
    const count = valid.reduce((s, r) => s + r.qtyN, 0);
    const weight = valid.reduce((s, r) => s + r.kgm, 0);
    const hasMulti = multi.length > 0;
    const hasSingle = single.length > 0;
    const options = [];
    SUPPORTS.forEach(({ kind, w, d, t }) => {
      {
        // Share of the DEWA allowance used (1.0 = exactly at the limit)
        const uMulti = hasMulti ? sumDia / ((multiLimit / 100) * w) : 0;
        const uSingle = hasSingle ? singleArea / ((singleLimit / 100) * w * d) : 0;
        const uActual = uMulti + uSingle;
        const uDesign = uActual * k;
        const shallow = maxOd > d;
        options.push({
          kind,
          t,
          w,
          d,
          trayArea: w * d,
          shallow,
          fits: uDesign <= 1 && !shallow,
          uActual: uActual * 100,
          uDesign: uDesign * 100,
          widthPct: (sumDia / w) * 100,
          areaPct: (singleArea / (w * d)) * 100,
          remaining: (1 - uActual) * 100,
        });
      }
    });

    // Prefer a cable tray; use a cable ladder only when no tray fits
    const pick = (kind) => options.filter((o) => o.kind === kind && o.fits).sort((a, b) => a.trayArea - b.trayArea)[0];
    const best = pick("tray") || pick("ladder");
    const tableKind = best ? best.kind : "ladder";
    const table = options.filter((o) => o.kind === tableKind);
    const tableDepth = table[0]?.d;

    // What the bar shows: width % (multicore only), area % (single only), or share of limit (mixed)
    const mode = hasMulti && !hasSingle ? "width" : hasSingle && !hasMulti ? "area" : "mixed";

    return { valid, sumDia, singleArea, maxOd, count, weight, best, table, tableDepth, hasMulti, hasSingle, mode };
  }, [rows, multiLimit, singleLimit, spare, libraryLookup]);

  const reset = () => {
    setProject("");
    setTrayRef("");
    setMultiLimit(DEWA_MULTI_WIDTH);
    setSingleLimit(DEWA_SINGLE_AREA);
    setSpare(DEFAULT_SPARE);
    setDepth("auto");
    setRoute("");
    setRows([newRow()]);
  };

  const today = new Date().toLocaleDateString(lang === "ar" ? "ar-AE" : "en-GB");
  const input =
    "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white placeholder:text-white/30 outline-none transition focus:border-cyan-400 print:border-black/20 print:bg-white print:text-black";
  const pctInput = (value, set) => (
    <input type="number" min="1" max="100" className={input} value={value} onChange={(e) => set(Math.min(100, Math.max(1, Number(e.target.value) || 0)))} dir="ltr" />
  );

  // Bar values for the recommended tray
  const bar = (() => {
    if (!calc?.best) return null;
    const b = calc.best;
    if (calc.mode === "width") return { actual: b.widthPct, design: b.widthPct * (1 + spare / 100), limit: multiLimit };
    if (calc.mode === "area") return { actual: b.areaPct, design: b.areaPct * (1 + spare / 100), limit: singleLimit };
    return { actual: b.uActual, design: b.uDesign, limit: 100 };
  })();

  return (
    <div dir={c.dir} style={{ fontFamily: font, WebkitPrintColorAdjust: "exact", printColorAdjust: "exact" }} className="min-h-screen bg-[#05070a] text-white print:bg-white print:text-black">
      {/* Top bar */}
      <header className="print:hidden sticky top-0 z-50 border-b border-white/10 bg-[#05070a]/80 backdrop-blur-xl">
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
              <b>{c.trayRef}:</b> {trayRef || "—"}
            </p>
            <p>
              <b>{c.date}:</b> {today}
            </p>
          </div>
          {calc?.best && (
            <p className="mt-2 text-sm">
              <b>{c.spec}:</b> <span dir="ltr">{specName(calc.best)}</span>
              {parseFloat(route) > 0 && ` · ${c.lengths}: ${Math.ceil(parseFloat(route) / TRAY_LENGTH)}`}
            </p>
          )}
        </div>

        {/* Title */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="print:hidden mb-12">
          <p className={`text-cyan-400 mb-4 ${lang === "ar" ? "text-sm" : "text-xs uppercase tracking-[0.25em]"}`}>{c.label}</p>
          <h1 style={{ fontFamily: display }} className="text-4xl md:text-5xl font-semibold tracking-tight mb-5">
            {c.title}
          </h1>
          <p className="text-lg text-white/60 max-w-2xl">{c.intro}</p>
        </motion.div>

        <div className="grid lg:grid-cols-[1.35fr_1fr] gap-6 items-start print:block">
          {/* ============================ INPUTS ============================ */}
          <div className="space-y-6">
            <Card className="print:hidden">
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label={c.project}>
                  <input className={input} value={project} placeholder={c.projectPh} onChange={(e) => setProject(e.target.value)} />
                </Field>
                <Field label={c.trayRef}>
                  <input className={input} value={trayRef} placeholder={c.trayRefPh} onChange={(e) => setTrayRef(e.target.value)} />
                </Field>
              </div>
            </Card>

            <Card className="print:hidden">
              <h2 style={{ fontFamily: display }} className="text-lg font-semibold mb-5">
                {c.rules}
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label={`${c.multiRule.replace("%", `${multiLimit}%`)}`}>{pctInput(multiLimit, setMultiLimit)}</Field>
                <Field label={`${c.singleRule.replace("%", `${singleLimit}%`)}`}>{pctInput(singleLimit, setSingleLimit)}</Field>
                <Field label={`${c.spare} (%)`}>
                  <input type="number" min="0" max="200" className={input} value={spare} onChange={(e) => setSpare(Math.max(0, Number(e.target.value) || 0))} dir="ltr" />
                </Field>
                <Field label={c.routeLength}>
                  <input type="number" min="0" step="0.5" inputMode="decimal" className={input} value={route} placeholder={c.routePh} onChange={(e) => setRoute(e.target.value)} dir="ltr" />
                </Field>
              </div>
              <p className="mt-4 text-xs text-white/40 leading-relaxed">{c.spareHint}</p>
            </Card>

            {/* Cables */}
            <Card className="print:border-0 print:p-0 print:shadow-none print:rounded-none print:overflow-visible">
              <h2 style={{ fontFamily: display }} className="text-lg font-semibold mb-5 print:text-base">
                {c.cables}
              </h2>

              <div className="space-y-4 print:hidden">
                <AnimatePresence initial={false}>
                  {rows.map((r, i) => {
                    const odN = parseFloat(r.od);
                    const qtyN = parseInt(r.qty, 10);
                    const area = odN > 0 && qtyN > 0 ? (qtyN * Math.PI * odN * odN) / 4 : 0;
                    const fromLib = r.cable !== "custom";
                    return (
                      <motion.div
                        key={r.id}
                        layout
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, height: 0, marginTop: 0 }}
                        className="rounded-2xl border border-white/10 bg-white/[0.02] p-4"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-xs text-white/40" dir="ltr">
                            #{String(i + 1).padStart(2, "0")}
                          </span>
                          {rows.length > 1 && (
                            <button onClick={() => setRows((rs) => rs.filter((x) => x.id !== r.id))} className="text-xs text-white/40 hover:text-red-400 transition">
                              {c.remove}
                            </button>
                          )}
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-[2fr_1fr_0.7fr] gap-3">
                          <div className="col-span-2 sm:col-span-1">
                            <Field label={c.cable} small>
                              <select className={input} value={r.cable} onChange={(e) => selectCable(r.id, e.target.value)}>
                                <option value="custom" className="bg-[#0b0f14]">
                                  {c.custom}
                                </option>
                                {CABLE_LIBRARY.map((g, gi) => (
                                  <optgroup key={g.group} label={g.group} className="bg-[#0b0f14]">
                                    {g.items.map((item, ii) => (
                                      <option key={item.name} value={`${gi}-${ii}`} className="bg-[#0b0f14]">
                                        {item.name} — Ø{item.od}
                                      </option>
                                    ))}
                                  </optgroup>
                                ))}
                              </select>
                            </Field>
                          </div>
                          <Field label={c.od} small>
                            <input
                              type="number"
                              min="0"
                              step="0.1"
                              inputMode="decimal"
                              className={`${input} ${fromLib ? "opacity-60" : ""}`}
                              value={r.od}
                              readOnly={fromLib}
                              onChange={(e) => updateRow(r.id, { od: e.target.value })}
                              dir="ltr"
                            />
                          </Field>
                          <Field label={c.qty} small>
                            <input type="number" min="1" inputMode="numeric" className={input} value={r.qty} onChange={(e) => updateRow(r.id, { qty: e.target.value })} dir="ltr" />
                          </Field>
                          <div className="col-span-2 sm:col-span-1">
                            <Field label={c.circuit} small>
                              <input className={input} value={r.circuit} placeholder={c.circuitPh} onChange={(e) => updateRow(r.id, { circuit: e.target.value })} />
                            </Field>
                          </div>
                          <Field label={c.coreType} small>
                            <select
                              className={`${input} ${fromLib ? "opacity-60" : ""}`}
                              value={r.core}
                              disabled={fromLib}
                              onChange={(e) => updateRow(r.id, { core: e.target.value })}
                            >
                              <option value="multi" className="bg-[#0b0f14]">
                                {c.multi}
                              </option>
                              <option value="single" className="bg-[#0b0f14]">
                                {c.single}
                              </option>
                            </select>
                          </Field>
                          <div className="flex flex-col justify-end">
                            <p className="text-xs text-white/40 mb-1.5">{r.core === "multi" ? "Σ Ø (mm)" : c.area}</p>
                            <p className="px-4 py-3 rounded-xl bg-cyan-400/5 text-cyan-300 font-medium" dir="ltr">
                              {odN > 0 && qtyN > 0 ? (r.core === "multi" ? fmt(odN * qtyN, 1) : fmt(area)) : "—"}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    onClick={() => setRows((rs) => [...rs, newRow()])}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-cyan-400/40 text-cyan-300 hover:bg-cyan-400/10 transition"
                  >
                    <span className="text-lg leading-none">+</span> {c.addCable}
                  </button>
                  <button onClick={reset} className="px-5 py-3 rounded-full text-white/50 hover:text-white transition">
                    {c.reset}
                  </button>
                </div>
              </div>

              {/* Print: cable schedule */}
              <table className="hidden print:table w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b-2 border-black">
                    <th className="py-2 text-start">#</th>
                    <th className="py-2 text-start">{c.cable}</th>
                    <th className="py-2 text-start">{c.circuit}</th>
                    <th className="py-2 text-start">{c.coreType}</th>
                    <th className="py-2 text-end">{c.od}</th>
                    <th className="py-2 text-end">{c.qty}</th>
                    <th className="py-2 text-end">Σ Ø / {c.area}</th>
                  </tr>
                </thead>
                <tbody>
                  {calc?.valid.map((r, i) => (
                    <tr key={r.id} className="border-b border-black/20">
                      <td className="py-1.5">{i + 1}</td>
                      <td className="py-1.5">{r.cable === "custom" ? "—" : libraryLookup[r.cable]?.name}</td>
                      <td className="py-1.5">{r.circuit || "—"}</td>
                      <td className="py-1.5">{r.core === "multi" ? c.multi : c.single}</td>
                      <td className="py-1.5 text-end">{r.odN}</td>
                      <td className="py-1.5 text-end">{r.qtyN}</td>
                      <td className="py-1.5 text-end">{r.core === "multi" ? `${fmt(r.sumDia, 1)} mm` : `${fmt(r.area)} mm²`}</td>
                    </tr>
                  ))}
                  {calc && (
                    <tr className="font-bold">
                      <td className="py-2" colSpan={5}>
                        {c.total}
                      </td>
                      <td className="py-2 text-end">{calc.count}</td>
                      <td className="py-2 text-end">
                        {calc.hasMulti && `${fmt(calc.sumDia, 1)} mm`}
                        {calc.hasMulti && calc.hasSingle && " · "}
                        {calc.hasSingle && `${fmt(calc.singleArea)} mm²`}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </Card>
          </div>

          {/* ============================ RESULT ============================ */}
          <div className="lg:sticky lg:top-24 space-y-6 print:static print:mt-6">
            <Card glow className="print:border print:border-black/30 print:shadow-none">
              <h2 style={{ fontFamily: display }} className="text-lg font-semibold mb-5">
                {c.result}
              </h2>

              {!calc ? (
                <p className="text-white/50">{c.empty}</p>
              ) : (
                <>
                  <div className="mb-6">
                    <p className="text-sm text-white/50 print:text-black/60">{calc.best?.kind === "ladder" ? c.recommendedLadder : c.recommended}</p>
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={calc.best ? `${calc.best.w}x${calc.best.d}` : "none"}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.25 }}
                        style={{ fontFamily: display }}
                        className="text-5xl font-semibold tracking-tight mt-1"
                        dir="ltr"
                      >
                        {calc.best ? (
                          <>
                            <span className="bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent print:text-black">
                              {calc.best.w} × {calc.best.d}
                            </span>
                            <span className="text-2xl text-white/40 print:text-black/60"> mm</span>
                          </>
                        ) : (
                          <span className="text-2xl text-red-400">—</span>
                        )}
                      </motion.p>
                    </AnimatePresence>
                    {!calc.best && (
                      <p className="mt-3 text-sm text-red-400">
                        {calc.maxOd > MAX_DEPTH ? c.tooDeep.replace("{od}", fmt(calc.maxOd, 1)) : c.noFit}
                      </p>
                    )}
                    {calc.best && (
                      <p className="mt-2 text-sm text-white/60 print:text-black/70" dir="ltr">
                        {calc.best.kind === "ladder" ? c.ladderNote : `${c.thickness} ${calc.best.t.toFixed(1)} mm · ${TRAY_LENGTH} m`}
                      </p>
                    )}
                  </div>

                  {bar && <FillBar bar={bar} spare={spare} c={c} />}

                  <dl className="grid grid-cols-2 gap-3 mt-6">
                    {calc.hasMulti && <Stat label={c.sumDia} value={`${fmt(calc.sumDia, 1)} mm`} />}
                    {calc.best && calc.hasMulti && <Stat label={`${c.widthUsed} · ≤ ${multiLimit}%`} value={`${fmt(calc.best.widthPct, 1)} %`} accent />}
                    {calc.hasSingle && <Stat label={c.cableArea} value={`${fmt(calc.singleArea)} mm²`} />}
                    {calc.best && calc.hasSingle && <Stat label={`${c.areaUsed} · ≤ ${singleLimit}%`} value={`${fmt(calc.best.areaPct, 1)} %`} accent />}
                    {calc.best && <Stat label={c.utilization} value={`${fmt(calc.best.uDesign, 1)} %`} />}
                    {calc.best && <Stat label={c.remaining} value={`${fmt(calc.best.remaining, 1)} %`} />}
                    <Stat label={c.largest} value={`${fmt(calc.maxOd, 1)} mm`} />
                    {calc.best && parseFloat(route) > 0 && (
                      <Stat label={c.lengths} value={`${Math.ceil(parseFloat(route) / TRAY_LENGTH)} ${c.lengthsUnit}`} accent />
                    )}
                    {calc.weight > 0 && <Stat label={`${c.weight} (${c.weightNote})`} value={`≈ ${fmt(calc.weight, 1)} kg/m`} />}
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
              <Card className="print:border print:border-black/30 print:shadow-none">
                <h3 style={{ fontFamily: display }} className="font-semibold mb-4">
                  {calc.best?.kind === "ladder" || !calc.best ? c.optionsLadder : c.options}{" "}
                  <span className="text-white/40 font-normal print:text-black/50" dir="ltr">
                    · D {calc.tableDepth} mm
                  </span>
                </h3>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-white/40 print:text-black/60">
                      <th className="text-start font-normal pb-2">{c.size} × t</th>
                      <th className="text-end font-normal pb-2">{c.fillCol}</th>
                      <th className="text-end font-normal pb-2">{c.status}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {calc.table.map((o) => {
                      const isBest = calc.best && o.w === calc.best.w && o.d === calc.best.d;
                      return (
                        <tr key={`${o.w}x${o.d}`} className={`border-t border-white/5 print:border-black/10 ${isBest ? "bg-cyan-400/10 print:bg-black/5 font-semibold" : ""}`}>
                          <td className="py-2 ps-2" dir="ltr">
                            {o.w} × {o.d} × {o.t.toFixed(1)}
                          </td>
                          <td className="py-2 text-end" dir="ltr">
                            {fmt(o.uDesign, 1)} %
                          </td>
                          <td className={`py-2 pe-2 text-end ${o.fits ? "text-emerald-400 print:text-black" : "text-red-400/80 print:text-black/60"}`}>
                            {o.fits ? c.ok : o.shallow ? c.tooShallow : c.over}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </Card>
            )}

            <p className="text-xs text-white/40 leading-relaxed print:text-black/70">
              {c.method} {spare > 0 && `${c.spare}: ${spare}%.`}
              <br />
              {c.note}
            </p>
            <p className="hidden print:block text-xs text-black/50">{c.preparedBy}</p>
          </div>
        </div>
      </main>
    </div>
  );
}

/* ================================================================== */
/*  Small components                                                  */
/* ================================================================== */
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

function FillBar({ bar, spare, c }) {
  const cables = Math.min(bar.actual, 100);
  const extra = Math.max(0, Math.min(bar.design, 100) - cables);
  const free = Math.max(0, bar.limit - cables - extra);
  return (
    <div>
      <div className="relative h-4 rounded-full bg-white/10 overflow-hidden print:bg-black/10" dir="ltr">
        <motion.div className="absolute inset-y-0 left-0 bg-gradient-to-r from-cyan-400 to-blue-500 print:bg-black" initial={{ width: 0 }} animate={{ width: `${cables}%` }} transition={{ duration: 0.6 }} />
        {extra > 0 && (
          <motion.div className="absolute inset-y-0 bg-cyan-400/35 print:bg-black/40" animate={{ left: `${cables}%`, width: `${extra}%` }} transition={{ duration: 0.6 }} />
        )}
        <motion.div className="absolute inset-y-0 bg-emerald-400/20 print:bg-black/15" animate={{ left: `${cables + extra}%`, width: `${free}%` }} transition={{ duration: 0.6 }} />
        <div className="absolute inset-y-[-4px] w-0.5 bg-white print:bg-black" style={{ left: `${bar.limit}%` }} />
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-xs text-white/50 print:text-black/60">
        <Legend className="bg-gradient-to-r from-cyan-400 to-blue-500 print:bg-black" label={c.legendCables} />
        {spare > 0 && <Legend className="bg-cyan-400/35 print:bg-black/40" label={c.legendSpare} />}
        <Legend className="bg-emerald-400/20 print:bg-black/15" label={c.legendFree} />
        <Legend className="bg-white print:bg-black w-0.5" label={`${c.legendLimit} ${bar.limit}%`} />
      </div>
    </div>
  );
}

function Legend({ className, label }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={`inline-block w-3 h-3 rounded-sm ${className}`} />
      {label}
    </span>
  );
}