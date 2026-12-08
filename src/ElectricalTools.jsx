import { useMemo, useState } from "react";
import {
  COMMON, fmt, num, inputCls, optCls, useLang, ToolPage, Card, Field, Stat, BigResult, Bar, PrintButton,
  AddButton, RemoveButton, Layout, Table, nextId,
} from "./ToolsUI.jsx";

/* ================================================================== */
/*  Shared data                                                       */
/* ================================================================== */
const STD = [1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240, 300, 400];
const roundUpStd = (x) => STD.find((s) => s >= x - 1e-9) ?? STD[STD.length - 1];
const SQ3 = Math.sqrt(3);

/* Conductor DC resistance at 20°C, Ω/km — BS EN 60228 class 2 copper
   (same values as the NCI technical data sheets) */
const R20 = { 1.5: 12.1, 2.5: 7.41, 4: 4.61, 6: 3.08, 10: 1.83, 16: 1.15, 25: 0.727, 35: 0.524, 50: 0.387, 70: 0.268, 95: 0.193, 120: 0.153, 150: 0.124, 185: 0.0991, 240: 0.0754, 300: 0.0601, 400: 0.047 };
const X_PER_KM = 0.08; // typical reactance Ω/km for LV cables

/* DEWA Regulations 2017 — Appendix 5 (Selection of cables) */
const DEWA_T1 = [
  // Single-core PVC, non-armoured, in concealed conduit. s1 = 2×1C 1-phase, s3 = 3/4×1C 3-phase
  { b: "10/15", max: 15, s1: 2.5, s3: 2.5 },
  { b: "20", max: 20, s1: 4, s3: 4 },
  { b: "25", max: 25, s1: 6, s3: 6 },
  { b: "30", max: 30, s1: 6, s3: 10 },
  { b: "40", max: 40, s1: 10, s3: 16 },
  { b: "50", max: 50, s1: 16, s3: 25 },
  { b: "60", max: 60, s1: 25, s3: 25 },
  { b: "80", max: 80, s1: 35, s3: 50 },
  { b: "100", max: 100, s1: null, s3: 70 },
  { b: "125", max: 125, s1: null, s3: 95 },
  { b: "150/160", max: 160, s1: null, s3: 120 },
];
const DEWA_T2 = [
  // Multicore armoured PVC (PVC/SWA/PVC). DEWA prints "65" for the 160 A row — the standard size is 95 mm².
  [2.5, "10/15", 15], [4, "20", 20], [6, "30", 30], [10, "40", 40], [16, "50", 50], [25, "60", 60], [35, "80", 80],
  [50, "100", 100], [70, "125", 125], [95, "160", 160], [120, "180", 180], [150, "200", 200], [185, "250", 250],
  [240, "300", 300], [300, "350", 350], [400, "400", 400],
].map(([size, b, max]) => ({ size, b, max }));
const DEWA_T3 = [
  // Multicore armoured XLPE
  [10, "50", 50], [16, "60", 60], [25, "80", 80], [35, "100", 100], [50, "125", 125], [70, "160", 160], [95, "200", 200],
  [120, "225", 225], [150, "250", 250], [185, "300", 300], [240, "350", 350], [300, "400", 400],
].map(([size, b, max]) => ({ size, b, max }));

/* ================================================================== */
/*  1. CABLE SIZE + VOLTAGE DROP                                      */
/* ================================================================== */
const TX_CABLE = {
  en: {
    tab: "Cable size & voltage drop",
    title: "Cable size & voltage drop",
    intro: "Selects the cable size and breaker from DEWA Appendix 5 for your load, then checks the 4% maximum voltage drop (DEWA 4.2.3) and upsizes the cable if needed.",
    report: "Cable Sizing & Voltage Drop Report",
    inputs: "Circuit",
    type: "Cable type (DEWA Appendix 5)",
    t1: "Table 1 — Single-core PVC in conduit",
    t2: "Table 2 — Multicore PVC/SWA/PVC",
    t3: "Table 3 — Multicore XLPE/SWA",
    phase: "Supply",
    ph1: "Single phase 230 V",
    ph3: "Three phase 400 V",
    loadBy: "Load given as",
    byA: "Current (A)",
    byKW: "Power (kW)",
    current: "Design current (A)",
    power: "Load (kW)",
    pf: "Power factor",
    length: "Cable length (m)",
    vdLimit: "Max voltage drop (%)",
    upstream: "Voltage drop already used upstream (%)",
    cable: "Recommended cable",
    breaker: "Max MCB/MCCB (DEWA)",
    ib: "Design current",
    vd: "Voltage drop",
    vdTotal: "Total incl. upstream",
    upsized: "Upsized from {s} mm² to meet voltage drop",
    tooBig: "Load is above the largest cable in this DEWA table. Use parallel cables or another cable type.",
    vdFail: "Voltage drop exceeds the limit even with the largest cable in this table. Shorten the run, use parallel cables or another cable type.",
    empty: "Enter the load and cable length.",
    sizes: "All sizes in this table",
    size: "Size",
    rating: "DEWA max (A)",
    status: "Status",
    ok: "OK",
    lowCap: "Too small",
    highVd: "VD too high",
    notes:
      "Method: cable size and maximum breaker rating from DEWA Regulations 2017, Appendix 5 (Tables 1–3), for normal situations. Voltage drop: 1-phase = 2·I·L·(R·cosφ + X·sinφ), 3-phase = √3·I·L·(R·cosφ + X·sinφ), with R from BS EN 60228 at 20°C corrected to 70°C (PVC) or 90°C (XLPE) and X = 0.08 Ω/km. DEWA 4.2.3: total voltage drop from the supply point to any equipment ≤ 4% of nominal voltage.\nDEWA Appendix 5 notes: assess demand and diversity, fault level, laying conditions and correction factors for the specific application. Table 2 prints \"65\" for the 160 A row; 95 mm² is used.",
  },
  ar: {
    tab: "مقاس الكابل وهبوط الجهد",
    title: "مقاس الكابل وهبوط الجهد",
    intro: "يختار مقاس الكابل والقاطع من الملحق 5 من لوائح ديوا حسب الحمل، ثم يتحقق من حد هبوط الجهد 4% (البند 4.2.3) ويكبّر المقاس عند الحاجة.",
    report: "تقرير مقاس الكابل وهبوط الجهد",
    inputs: "الدائرة",
    type: "نوع الكابل (ملحق ديوا 5)",
    t1: "جدول 1 — كابل أحادي القطب PVC داخل ماسورة",
    t2: "جدول 2 — متعدد الأقطاب PVC/SWA/PVC",
    t3: "جدول 3 — متعدد الأقطاب XLPE/SWA",
    phase: "التغذية",
    ph1: "أحادي الطور 230 فولت",
    ph3: "ثلاثي الأطوار 400 فولت",
    loadBy: "إدخال الحمل بـ",
    byA: "التيار (أمبير)",
    byKW: "القدرة (كيلوواط)",
    current: "تيار التصميم (أمبير)",
    power: "الحمل (كيلوواط)",
    pf: "معامل القدرة",
    length: "طول الكابل (م)",
    vdLimit: "أقصى هبوط جهد (%)",
    upstream: "هبوط الجهد المستهلك قبل هذه الدائرة (%)",
    cable: "الكابل الموصى به",
    breaker: "أقصى قاطع MCB/MCCB (ديوا)",
    ib: "تيار التصميم",
    vd: "هبوط الجهد",
    vdTotal: "الإجمالي مع ما قبله",
    upsized: "تم التكبير من {s} مم² لتحقيق هبوط الجهد",
    tooBig: "الحمل أكبر من أكبر كابل في جدول ديوا هذا. استخدم كابلات متوازية أو نوعاً آخر.",
    vdFail: "هبوط الجهد يتجاوز الحد حتى بأكبر كابل في الجدول. قصّر المسار أو استخدم كابلات متوازية أو نوعاً آخر.",
    empty: "أدخل الحمل وطول الكابل.",
    sizes: "كل المقاسات في هذا الجدول",
    size: "المقاس",
    rating: "أقصى تيار ديوا (أ)",
    status: "الحالة",
    ok: "مناسب",
    lowCap: "صغير",
    highVd: "هبوط عالٍ",
    notes:
      "الطريقة: مقاس الكابل وأقصى قاطع من لوائح ديوا 2017، الملحق 5 (الجداول 1–3) للظروف العادية. هبوط الجهد: أحادي = 2·I·L·(R·cosφ + X·sinφ)، ثلاثي = √3·I·L·(R·cosφ + X·sinφ)، حيث R وفق BS EN 60228 عند 20° مصححة إلى 70° (PVC) أو 90° (XLPE) و X = 0.08 أوم/كم. البند 4.2.3: إجمالي هبوط الجهد من نقطة التغذية إلى أي جهاز ≤ 4% من الجهد الاسمي.\nملاحظات الملحق 5: تُقيّم الأحمال والتنوع ومستوى القصر وظروف التمديد ومعاملات التصحيح لكل تطبيق. الجدول 2 مطبوع فيه \"65\" لصف 160 أمبير؛ استُخدم 95 مم².",
  },
};

export function CableSizeTool() {
  const [lang, setLang] = useLang({ en: TX_CABLE.en.title, ar: TX_CABLE.ar.title });
  const t = TX_CABLE[lang];
  const [type, setType] = useState("t2");
  const [phase, setPhase] = useState("3");
  const [by, setBy] = useState("A");
  const [amps, setAmps] = useState("");
  const [kw, setKw] = useState("");
  const [pf, setPf] = useState("0.9");
  const [len, setLen] = useState("");
  const [limit, setLimit] = useState("4");
  const [up, setUp] = useState("0");

  const calc = useMemo(() => {
    const V = phase === "1" ? 230 : 400;
    const cos = Math.min(1, Math.max(0.1, num(pf) || 0.9));
    const sin = Math.sqrt(1 - cos * cos);
    const Ib = by === "A" ? num(amps) : phase === "1" ? (num(kw) * 1000) / (230 * cos) : (num(kw) * 1000) / (SQ3 * 400 * cos);
    const L = num(len);
    if (!(Ib > 0) || !(L > 0)) return null;

    const rows =
      type === "t1"
        ? DEWA_T1.filter((r) => (phase === "1" ? r.s1 : r.s3)).map((r) => ({ size: phase === "1" ? r.s1 : r.s3, b: r.b, max: r.max }))
        : type === "t2"
          ? DEWA_T2
          : DEWA_T3;
    const kT = type === "t3" ? 1 + 0.00393 * 70 : 1 + 0.00393 * 50;
    const vdOf = (size) => {
      const R = R20[size] * kT;
      const v = ((phase === "1" ? 2 : SQ3) * Ib * L * (R * cos + X_PER_KM * sin)) / 1000;
      return { v, pct: (v / V) * 100 };
    };
    const allowed = Math.max(0, num(limit) - num(up));
    // Unique sizes (Table 1 repeats some sizes)
    const sizes = [...new Set(rows.map((r) => r.size))].sort((a, b) => a - b);
    const capOf = (size) => Math.max(...rows.filter((r) => r.size === size).map((r) => r.max));
    const byCurrent = rows.find((r) => r.max >= Ib);
    const table = sizes.map((s) => {
      const vd = vdOf(s);
      const capOk = capOf(s) >= Ib;
      return { s, cap: capOf(s), ...vd, capOk, vdOk: vd.pct <= allowed + 1e-9 };
    });
    if (!byCurrent) return { Ib, V, table, tooBig: true };
    const chosen = table.find((r) => r.s >= byCurrent.size && r.vdOk);
    return { Ib, V, table, byCurrent, chosen, allowed, upsized: chosen && chosen.s > byCurrent.size };
  }, [type, phase, by, amps, kw, pf, len, limit, up]);

  const typeLabel = { t1: t.t1, t2: t.t2, t3: t.t3 }[type];

  return (
    <ToolPage lang={lang} setLang={setLang} title={t.title} intro={t.intro} reportTitle={t.report} notes={t.notes}
      extraPrintLine={`${typeLabel} · ${phase === "1" ? t.ph1 : t.ph3} · ${t.length}: ${len || "—"}`}>
      <Layout
        left={
          <Card title={t.inputs} lang={lang} className="print:hidden">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <Field label={t.type}>
                  <select className={inputCls} value={type} onChange={(e) => setType(e.target.value)}>
                    <option value="t1" className={optCls}>{t.t1}</option>
                    <option value="t2" className={optCls}>{t.t2}</option>
                    <option value="t3" className={optCls}>{t.t3}</option>
                  </select>
                </Field>
              </div>
              <Field label={t.phase}>
                <select className={inputCls} value={phase} onChange={(e) => setPhase(e.target.value)}>
                  <option value="1" className={optCls}>{t.ph1}</option>
                  <option value="3" className={optCls}>{t.ph3}</option>
                </select>
              </Field>
              <Field label={t.loadBy}>
                <select className={inputCls} value={by} onChange={(e) => setBy(e.target.value)}>
                  <option value="A" className={optCls}>{t.byA}</option>
                  <option value="kW" className={optCls}>{t.byKW}</option>
                </select>
              </Field>
              {by === "A" ? (
                <Field label={t.current}>
                  <input type="number" min="0" className={inputCls} value={amps} onChange={(e) => setAmps(e.target.value)} dir="ltr" />
                </Field>
              ) : (
                <Field label={t.power}>
                  <input type="number" min="0" step="0.1" className={inputCls} value={kw} onChange={(e) => setKw(e.target.value)} dir="ltr" />
                </Field>
              )}
              <Field label={t.pf}>
                <input type="number" min="0.1" max="1" step="0.01" className={inputCls} value={pf} onChange={(e) => setPf(e.target.value)} dir="ltr" />
              </Field>
              <Field label={t.length}>
                <input type="number" min="0" className={inputCls} value={len} onChange={(e) => setLen(e.target.value)} dir="ltr" />
              </Field>
              <Field label={t.vdLimit}>
                <input type="number" min="0.5" step="0.5" className={inputCls} value={limit} onChange={(e) => setLimit(e.target.value)} dir="ltr" />
              </Field>
              <div className="sm:col-span-2">
                <Field label={t.upstream}>
                  <input type="number" min="0" step="0.1" className={inputCls} value={up} onChange={(e) => setUp(e.target.value)} dir="ltr" />
                </Field>
              </div>
            </div>
          </Card>
        }
        right={
          <>
            <Card glow title={COMMON[lang].result} lang={lang}>
              {!calc ? (
                <p className="text-white/50">{t.empty}</p>
              ) : calc.tooBig || !calc.chosen ? (
                <>
                  <BigResult label={t.cable} value="—" lang={lang} bad />
                  <p className="text-sm text-red-400">{calc.tooBig ? t.tooBig : t.vdFail}</p>
                  <dl className="grid grid-cols-2 gap-3 mt-6">
                    <Stat label={t.ib} value={`${fmt(calc.Ib, 1)} A`} />
                  </dl>
                </>
              ) : (
                <>
                  <BigResult label={t.cable} value={calc.chosen.s} unit="mm²" lang={lang} />
                  <p className="-mt-4 mb-5 text-sm text-white/60 print:text-black/70">{typeLabel}</p>
                  {calc.upsized && <p className="mb-4 text-sm text-amber-300 print:text-black">{t.upsized.replace("{s}", calc.byCurrent.size)}</p>}
                  <Bar pct={(calc.chosen.pct / (num(limit) || 4)) * 100} />
                  <dl className="grid grid-cols-2 gap-3 mt-6">
                    <Stat label={t.ib} value={`${fmt(calc.Ib, 1)} A`} />
                    <Stat label={t.breaker} value={`${calc.byCurrent.b} A`} accent />
                    <Stat label={t.vd} value={`${fmt(calc.chosen.v, 2)} V · ${fmt(calc.chosen.pct, 2)} %`} accent />
                    <Stat label={`${t.vdTotal} (≤ ${limit}%)`} value={`${fmt(calc.chosen.pct + num(up), 2)} %`} />
                  </dl>
                  <PrintButton lang={lang} />
                </>
              )}
            </Card>
            {calc && (
              <Card title={t.sizes} lang={lang}>
                <Table
                  dir="ltr"
                  head={[t.size, t.rating, t.vd, t.status]}
                  highlight={calc.chosen ? calc.table.findIndex((r) => r.s === calc.chosen.s) : -1}
                  rows={calc.table.map((r) => [
                    `${r.s} mm²`,
                    r.cap,
                    `${fmt(r.pct, 2)} %`,
                    <span className={r.capOk && r.vdOk ? "text-emerald-400 print:text-black" : "text-red-400/80 print:text-black/60"}>
                      {!r.capOk ? t.lowCap : !r.vdOk ? t.highVd : t.ok}
                    </span>,
                  ])}
                />
              </Card>
            )}
          </>
        }
      />
    </ToolPage>
  );
}

/* ================================================================== */
/*  2. EARTH CONTINUITY CONDUCTOR (ECC) & BONDING — DEWA Appendix 9   */
/* ================================================================== */
const eccOf = (S) => (S <= 16 ? S : S <= 35 ? 16 : roundUpStd(S / 2));
const bondOf = (S) => (S <= 16 ? roundUpStd(Math.max(6, S / 2)) : S <= 35 ? 10 : Math.min(25, roundUpStd(S / 4)));

const TX_ECC = {
  en: {
    title: "Earth conductor (ECC) & bonding size",
    intro: "Minimum earth continuity conductor and equipotential bonding conductor for a given phase conductor, as per DEWA Appendix 9.",
    report: "ECC & Bonding Conductor Report",
    phase: "Phase / neutral conductor (S)",
    ecc: "Minimum ECC (G/Y PVC copper)",
    bond: "Minimum equipotential bonding",
    rule: "DEWA rule used",
    r1: "S ≤ 16 mm²: ECC = S · bonding = S/2 (not less than 6 mm²)",
    r2: "16 < S ≤ 35 mm²: ECC = 16 mm² · bonding = 10 mm²",
    r3: "S > 35 mm²: ECC = S/2 · bonding = S/4 (need not exceed 25 mm²)",
    table: "Full table",
    s: "Phase S",
    notes:
      "Method: DEWA Regulations 2017, Appendix 9 (Earth continuity conductors and equipotential bonding conductors). Calculated values are rounded up to the next standard size. DEWA 4.7.1: minimum circuit wire / ECC size for lighting & small power is 2.5 mm² PVC copper.",
  },
  ar: {
    title: "مقاس موصل الأرضي (ECC) والربط",
    intro: "أقل مقاس لموصل استمرارية الأرضي وموصل الربط متساوي الجهد حسب مقطع موصل الطور، وفق الملحق 9 من لوائح ديوا.",
    report: "تقرير موصل الأرضي والربط",
    phase: "موصل الطور / المحايد (S)",
    ecc: "أقل مقاس ECC (نحاس PVC أخضر/أصفر)",
    bond: "أقل مقاس لموصل الربط",
    rule: "قاعدة ديوا المستخدمة",
    r1: "S ≤ 16 مم²: ECC = S · الربط = S/2 (لا يقل عن 6 مم²)",
    r2: "16 < S ≤ 35 مم²: ECC = 16 مم² · الربط = 10 مم²",
    r3: "S > 35 مم²: ECC = S/2 · الربط = S/4 (لا يلزم أن يتجاوز 25 مم²)",
    table: "الجدول الكامل",
    s: "الطور S",
    notes:
      "الطريقة: لوائح ديوا 2017، الملحق 9 (موصلات استمرارية الأرضي وموصلات الربط متساوي الجهد). تُقرّب القيم المحسوبة إلى المقاس القياسي الأكبر التالي. البند 4.7.1: أقل مقاس لأسلاك دوائر الإنارة والقوى الصغيرة والأرضي 2.5 مم² نحاس PVC.",
  },
};

export function EarthingTool() {
  const [lang, setLang] = useLang({ en: TX_ECC.en.title, ar: TX_ECC.ar.title });
  const t = TX_ECC[lang];
  const [S, setS] = useState(16);
  const rule = S <= 16 ? t.r1 : S <= 35 ? t.r2 : t.r3;
  return (
    <ToolPage lang={lang} setLang={setLang} title={t.title} intro={t.intro} reportTitle={t.report} notes={t.notes}>
      <Layout
        left={
          <>
            <Card lang={lang} className="print:hidden">
              <Field label={t.phase}>
                <div className="flex flex-wrap gap-2" dir="ltr">
                  {STD.map((s) => (
                    <button
                      key={s}
                      onClick={() => setS(s)}
                      className={`px-4 py-2.5 rounded-xl border text-sm transition ${s === S ? "bg-cyan-400 text-black border-cyan-400 font-semibold" : "border-white/10 bg-white/[0.03] hover:border-cyan-400/60"}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </Field>
            </Card>
            <Card title={t.table} lang={lang}>
              <Table
                dir="ltr"
                head={[`${t.s} (mm²)`, "ECC (mm²)", lang === "ar" ? "الربط (مم²)" : "Bonding (mm²)"]}
                highlight={STD.indexOf(S)}
                rows={STD.map((s) => [s, eccOf(s), bondOf(s)])}
              />
            </Card>
          </>
        }
        right={
          <Card glow title={COMMON[lang].result} lang={lang}>
            <p className="text-sm text-white/50 mb-4 print:text-black/60" dir="ltr">
              S = {S} mm²
            </p>
            <BigResult label={t.ecc} value={eccOf(S)} unit="mm²" lang={lang} />
            <dl className="grid grid-cols-1 gap-3">
              <Stat label={t.bond} value={`${bondOf(S)} mm²`} accent />
              <Stat label={t.rule} value={<span dir={lang === "ar" ? "rtl" : "ltr"}>{rule}</span>} />
            </dl>
            <PrintButton lang={lang} />
          </Card>
        }
      />
    </ToolPage>
  );
}

/* ================================================================== */
/*  3. EARTH LEAKAGE (RCD / ELCB) — DEWA Appendix 10                  */
/* ================================================================== */
const RCD_ITEMS = [
  ["13A switched socket outlets", "مقابس 13 أمبير", "30"],
  ["Water heaters / Coolers / Dish washer", "سخانات المياه / المبردات / غسالة الصحون", "30"],
  ["Refrigerator / Washing machine & similar", "الثلاجة / الغسالة والأجهزة المماثلة", "30"],
  ["Domestic water pumps", "مضخات المياه المنزلية", "30"],
  ["Jacuzzi pumps", "مضخات الجاكوزي", "10"],
  ["Under water lighting", "الإنارة تحت الماء", "10"],
  ["15A switched socket outlets (general purpose)", "مقابس 15 أمبير (للأغراض العامة)", "30"],
  ["General lighting", "الإنارة العامة", "30/100"],
  ["Flood lighting", "الكشافات", "100/300"],
  ["Window / Split type air conditioner", "مكيفات الشباك / السبليت", "100"],
  ["Fan coil / Air handling units / VAV", "الفان كويل / وحدات مناولة الهواء / VAV", "100"],
  ["Package type A/C unit", "مكيفات الباكيج", "100/300"],
  ["Chiller", "المبرد المركزي (تشيلر)", "100-500-1000"],
  ["Irrigation pump", "مضخة الري", "100"],
  ["Electric cooker", "الطباخ الكهربائي", "100"],
  ["Industrial machine", "الآلات الصناعية", "100/300"],
  ["Elevators / Escalators / Hoist", "المصاعد / السلالم المتحركة / الروافع", "300/500"],
  ["Neon sign", "لافتات النيون", "300"],
];

const TX_RCD = {
  en: {
    title: "Earth leakage (RCD / ELCB) selection",
    intro: "Tap the circuits in your distribution board to get the recommended RCCB/ELCB sensitivity for each, as per DEWA Appendix 10.",
    report: "Earth Leakage Protection Schedule",
    pick: "Circuits / equipment in the DB",
    selected: "Your RCD schedule",
    none: "Select one or more circuits.",
    circuit: "Circuit / equipment",
    ma: "Rated operating current (mA)",
    all: "Full DEWA table",
    clear: "Clear",
    notes:
      "Method: DEWA Regulations 2017, Appendix 10 (Earth leakage protection) — recommended operating current of ELCB/RCCB in consumer installations.\nNotes from DEWA: (1) lighting, general-purpose sockets and single-phase appliances may be grouped under one RCCB — choose the number of circuits per group to suit the project and possible interruptions. (2) For fire protection and drainage equipment needing uninterrupted supply (fire pump, jockey pump, sump pump, pressurisation pump, smoke extract fan, etc.), an earth leakage detection system with indication/alarm is permitted. (3) Industrial plants with coordinated operation: select to suit safety and operational requirements.",
  },
  ar: {
    title: "اختيار حماية التسرب الأرضي (RCD / ELCB)",
    intro: "اضغط على دوائر لوحة التوزيع لمعرفة حساسية قاطع التسرب الموصى بها لكل دائرة وفق الملحق 10 من لوائح ديوا.",
    report: "جدول حماية التسرب الأرضي",
    pick: "الدوائر / المعدات في اللوحة",
    selected: "جدول قواطع التسرب",
    none: "اختر دائرة أو أكثر.",
    circuit: "الدائرة / المعدة",
    ma: "تيار التشغيل المقنن (مللي أمبير)",
    all: "جدول ديوا الكامل",
    clear: "مسح",
    notes:
      "الطريقة: لوائح ديوا 2017، الملحق 10 (حماية التسرب الأرضي) — قيم تيار تشغيل قواطع ELCB/RCCB الموصى بها.\nملاحظات ديوا: (1) يُسمح بتجميع دوائر الإنارة والمقابس العامة والأجهزة أحادية الطور تحت قاطع واحد، مع اختيار عدد الدوائر حسب نوع المشروع واحتمال الانقطاع. (2) لمعدات الحريق والتصريف التي تحتاج تغذية دون انقطاع (مضخة الحريق، الجوكي، مضخة البيارة، مضخة الضغط، مراوح شفط الدخان...) يُسمح بنظام كشف تسرب مع إشارة و/أو إنذار. (3) المنشآت الصناعية المنسقة: يُختار حسب متطلبات السلامة والتشغيل.",
  },
};

export function RcdTool() {
  const [lang, setLang] = useLang({ en: TX_RCD.en.title, ar: TX_RCD.ar.title });
  const t = TX_RCD[lang];
  const [sel, setSel] = useState([]);
  const toggle = (i) => setSel((s) => (s.includes(i) ? s.filter((x) => x !== i) : [...s, i]));
  const name = (i) => RCD_ITEMS[i][lang === "ar" ? 1 : 0];
  return (
    <ToolPage lang={lang} setLang={setLang} title={t.title} intro={t.intro} reportTitle={t.report} notes={t.notes}>
      <Layout
        left={
          <>
            <Card title={t.pick} lang={lang} className="print:hidden">
              <div className="flex flex-wrap gap-2">
                {RCD_ITEMS.map((it, i) => (
                  <button
                    key={i}
                    onClick={() => toggle(i)}
                    className={`px-4 py-2.5 rounded-xl border text-sm text-start transition ${sel.includes(i) ? "bg-cyan-400/15 border-cyan-400 text-cyan-200" : "border-white/10 bg-white/[0.03] hover:border-cyan-400/60"}`}
                  >
                    {name(i)}
                  </button>
                ))}
              </div>
            </Card>
            <Card title={t.all} lang={lang} className="print:hidden">
              <Table head={[t.circuit, t.ma]} rows={RCD_ITEMS.map((it, i) => [name(i), <span dir="ltr">{it[2]}</span>])} />
            </Card>
          </>
        }
        right={
          <Card glow title={t.selected} lang={lang}>
            {!sel.length ? (
              <p className="text-white/50">{t.none}</p>
            ) : (
              <>
                <Table head={[t.circuit, t.ma]} rows={sel.map((i) => [name(i), <b className="text-cyan-300 print:text-black" dir="ltr">{RCD_ITEMS[i][2]}</b>])} />
                <button onClick={() => setSel([])} className="print:hidden mt-4 text-sm text-white/50 hover:text-white">
                  {t.clear}
                </button>
                <PrintButton lang={lang} />
              </>
            )}
          </Card>
        }
      />
    </ToolPage>
  );
}

/* ================================================================== */
/*  4. POWER FACTOR CORRECTION — DEWA Section 8                       */
/* ================================================================== */
const TX_PF = {
  en: {
    title: "Power factor correction",
    intro: "Capacitor bank size (kVAr) to raise the power factor to DEWA's requirement: between 0.9 lagging and unity, 0.95 recommended (DEWA 1.9 & 8.1).",
    report: "Power Factor Correction Report",
    inputs: "Load",
    p: "Active power (kW)",
    pf1: "Existing power factor",
    pf2: "Target power factor",
    premises: "Premises",
    commercial: "Commercial",
    residential: "Residential",
    kvar: "Required capacitor bank",
    std: "Suggested bank (next 25 kVAr step)",
    ibefore: "Current before",
    iafter: "Current after",
    kvaBefore: "kVA before",
    kvaAfter: "kVA after",
    ic: "Capacitor current",
    cable: "Capacitor cable rating ≥ 1.5 × Ic (DEWA 8.1.9)",
    autoYes: "Automatic capacitor bank with regulated steps is required at main/sub-main level when individual compensation isn't possible (DEWA 8.1.3).",
    autoNo: "Below the DEWA threshold for a central automatic bank; individual equipment compensation is normally sufficient (DEWA 8.1.2).",
    low: "Target is below DEWA's minimum of 0.9 lagging.",
    already: "The existing power factor already meets the target.",
    empty: "Enter the load and power factors.",
    notes:
      "Method: Qc = P × (tan φ1 − tan φ2), 400 V three phase. DEWA Regulations 2017: PF of every installation between 0.9 lagging and unity, recommended 0.95 lagging (1.9, 8.1.1). Automatic bank with regulated steps where individual compensation can't be achieved: commercial premises with DEWA feeders of 200 A and above, residential 400 A (8.1.3). Capacitor conductors ≥ 1.5 × capacitor rated current (8.1.9). Use detuned reactors / harmonic filters where harmonics are present (8.1.11). Capacitors: dry, encapsulated, sealed type to IEC 61921, temperature class D.",
  },
  ar: {
    title: "تحسين معامل القدرة",
    intro: "حجم مكثفات التصحيح (kVAr) لرفع معامل القدرة إلى متطلبات ديوا: بين 0.9 متأخر والواحد، والموصى به 0.95 (البندان 1.9 و 8.1).",
    report: "تقرير تحسين معامل القدرة",
    inputs: "الحمل",
    p: "القدرة الفعالة (كيلوواط)",
    pf1: "معامل القدرة الحالي",
    pf2: "معامل القدرة المطلوب",
    premises: "نوع المنشأة",
    commercial: "تجاري",
    residential: "سكني",
    kvar: "سعة المكثفات المطلوبة",
    std: "سعة مقترحة (أقرب خطوة 25 kVAr أعلى)",
    ibefore: "التيار قبل",
    iafter: "التيار بعد",
    kvaBefore: "kVA قبل",
    kvaAfter: "kVA بعد",
    ic: "تيار المكثفات",
    cable: "سعة كابل المكثفات ≥ 1.5 × Ic (ديوا 8.1.9)",
    autoYes: "يلزم بنك مكثفات أوتوماتيكي بخطوات منظمة على مستوى اللوحة الرئيسية/الفرعية عند تعذر التعويض الفردي (ديوا 8.1.3).",
    autoNo: "أقل من حد ديوا لبنك أوتوماتيكي مركزي؛ التعويض الفردي للمعدات كافٍ عادة (ديوا 8.1.2).",
    low: "القيمة المطلوبة أقل من الحد الأدنى لديوا 0.9 متأخر.",
    already: "معامل القدرة الحالي يحقق المطلوب بالفعل.",
    empty: "أدخل الحمل ومعاملي القدرة.",
    notes:
      "الطريقة: Qc = P × (tan φ1 − tan φ2) على 400 فولت ثلاثي الأطوار. لوائح ديوا 2017: معامل القدرة بين 0.9 متأخر والواحد، والموصى به 0.95 (1.9، 8.1.1). بنك أوتوماتيكي بخطوات منظمة عند تعذر التعويض الفردي: للمنشآت التجارية بمغذيات ديوا 200 أمبير فأكثر، والسكنية 400 أمبير (8.1.3). موصلات المكثفات ≥ 1.5 × تيار المكثف المقنن (8.1.9). تُستخدم مفاعلات/مرشحات توافقيات عند وجودها (8.1.11). المكثفات من النوع الجاف المغلف وفق IEC 61921، فئة حرارة D.",
  },
};

export function PowerFactorTool() {
  const [lang, setLang] = useLang({ en: TX_PF.en.title, ar: TX_PF.ar.title });
  const t = TX_PF[lang];
  const [p, setP] = useState("");
  const [pf1, setPf1] = useState("0.8");
  const [pf2, setPf2] = useState("0.95");
  const [prem, setPrem] = useState("commercial");

  const calc = useMemo(() => {
    const P = num(p), a = num(pf1), b = num(pf2);
    if (!(P > 0) || !(a > 0 && a <= 1) || !(b > 0 && b <= 1)) return null;
    const tan = (x) => Math.tan(Math.acos(x));
    const q = Math.max(0, P * (tan(a) - tan(b)));
    const I = (pf) => (P * 1000) / (SQ3 * 400 * pf);
    const ic = (q * 1000) / (SQ3 * 400);
    return {
      q, std: Math.ceil(q / 25) * 25, ib: I(a), ia: I(Math.max(a, b)), kvaB: P / a, kvaA: P / Math.max(a, b), ic,
      auto: I(a) >= (prem === "commercial" ? 200 : 400), low: b < 0.9, already: a >= b,
    };
  }, [p, pf1, pf2, prem]);

  return (
    <ToolPage lang={lang} setLang={setLang} title={t.title} intro={t.intro} reportTitle={t.report} notes={t.notes}>
      <Layout
        left={
          <Card title={t.inputs} lang={lang} className="print:hidden">
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label={t.p}><input type="number" min="0" className={inputCls} value={p} onChange={(e) => setP(e.target.value)} dir="ltr" /></Field>
              <Field label={t.premises}>
                <select className={inputCls} value={prem} onChange={(e) => setPrem(e.target.value)}>
                  <option value="commercial" className={optCls}>{t.commercial}</option>
                  <option value="residential" className={optCls}>{t.residential}</option>
                </select>
              </Field>
              <Field label={t.pf1}><input type="number" min="0.1" max="1" step="0.01" className={inputCls} value={pf1} onChange={(e) => setPf1(e.target.value)} dir="ltr" /></Field>
              <Field label={t.pf2}><input type="number" min="0.1" max="1" step="0.01" className={inputCls} value={pf2} onChange={(e) => setPf2(e.target.value)} dir="ltr" /></Field>
            </div>
          </Card>
        }
        right={
          <Card glow title={COMMON[lang].result} lang={lang}>
            {!calc ? (
              <p className="text-white/50">{t.empty}</p>
            ) : (
              <>
                <BigResult label={t.kvar} value={fmt(calc.q, 1)} unit="kVAr" lang={lang} />
                {calc.low && <p className="mb-3 text-sm text-red-400">{t.low}</p>}
                {calc.already && <p className="mb-3 text-sm text-emerald-400">{t.already}</p>}
                <dl className="grid grid-cols-2 gap-3">
                  <Stat label={t.std} value={`${calc.std} kVAr`} accent />
                  <Stat label={t.ic} value={`${fmt(calc.ic, 1)} A`} />
                  <Stat label={t.ibefore} value={`${fmt(calc.ib, 1)} A`} />
                  <Stat label={t.iafter} value={`${fmt(calc.ia, 1)} A`} accent />
                  <Stat label={t.kvaBefore} value={`${fmt(calc.kvaB, 1)} kVA`} />
                  <Stat label={t.kvaAfter} value={`${fmt(calc.kvaA, 1)} kVA`} />
                  <Stat wide label={t.cable} value={`≥ ${fmt(calc.ic * 1.5, 1)} A`} />
                </dl>
                <p className={`mt-4 text-sm ${calc.auto ? "text-amber-300" : "text-white/60"} print:text-black`}>{calc.auto ? t.autoYes : t.autoNo}</p>
                <PrintButton lang={lang} />
              </>
            )}
          </Card>
        }
      />
    </ToolPage>
  );
}

/* ================================================================== */
/*  5. LOAD SCHEDULE & MAXIMUM DEMAND — DEWA 4.7                      */
/* ================================================================== */
const LOAD_TYPES = {
  light: { w: 100, en: "Lighting / fan point", ar: "نقطة إنارة / مروحة" },
  s13: { w: 200, en: "13A socket (general, not kitchen)", ar: "مقبس 13 أمبير (عام، غير المطبخ)" },
  s15r: { w: 500, en: "15A socket – residential", ar: "مقبس 15 أمبير – سكني" },
  s15c: { w: 1000, en: "15A socket – commercial/industrial", ar: "مقبس 15 أمبير – تجاري/صناعي" },
  ac: { w: 0, en: "Air conditioner", ar: "مكيف" },
  wh: { w: 0, en: "Water heater", ar: "سخان مياه" },
  eq: { w: 0, en: "Other equipment", ar: "معدات أخرى" },
};
const FEEDERS = [
  ["60 A feeder", 30], ["100 A feeder", 50], ["125 A feeder", 60], ["160 A feeder", 80], ["200 A feeder", 100],
  ["300 A feeder", 150], ["400 A feeder", 200], ["1000 kVA transformer", 800], ["1500 kVA transformer", 1200],
];

const TX_LOAD = {
  en: {
    title: "Load schedule & maximum demand",
    intro: "List the loads in a DB. Uses DEWA's minimum assumed loads per point, totals each phase, applies your demand factor and suggests the DEWA feeder size (DEWA 4.7).",
    report: "Load Schedule & Maximum Demand",
    loads: "Loads",
    type: "Type",
    each: "Watts each",
    phase: "Phase",
    three: "3-phase",
    df: "Demand factor (%)",
    pf: "Power factor (for current)",
    connected: "Total connected load",
    md: "Maximum demand",
    current: "Max demand current (400 V)",
    feeder: "DEWA feeder (guidance limit)",
    noFeeder: "Above 1500 kVA transformer limit — consult DEWA.",
    perPhase: "Connected load per phase",
    imbalance: "Phase imbalance",
    balanceOk: "Phases reasonably balanced (DEWA 4.2.7).",
    balanceBad: "Move loads between R / Y / B to balance the phases (DEWA 4.2.7).",
    circuits: "Minimum final circuits",
    lightCct: "Lighting circuits (≤ 2000 W, 16 A, 2.5 mm²)",
    sockCct: "13A socket radial circuits (≤ 5 sockets, 20 A)",
    empty: "Add loads with quantity and watts.",
    notes:
      "Method: DEWA Regulations 2017, 4.7. Assumed loads where fittings are not selected: 100 W per lighting & fan point (fluorescent = 1.8 × lamp watts); 200 W per general 13 A socket other than kitchen (twin = 2 points); 15 A general-purpose sockets 500 W residential / 1000 W commercial & industrial; stationary appliances at actual load. Lighting circuits ≤ 2000 W with 16 A breaker and 2.5 mm² minimum; radial 13 A socket circuit ≤ 5 sockets on 20 A (ring: 10 sockets on 30 A). DBs are rated for total connected load; the demand factor must be worked out by a qualified engineer and shown on the drawings for DEWA approval. Feeder limits are DEWA's guidance for normal residential/commercial premises without large motor loads.",
  },
  ar: {
    title: "جدول الأحمال والحمل الأقصى",
    intro: "أدخل أحمال اللوحة. تستخدم الأداة الأحمال الدنيا المفترضة من ديوا لكل نقطة، وتجمع كل طور، وتطبّق معامل الطلب، وتقترح مقاس مغذي ديوا (البند 4.7).",
    report: "جدول الأحمال والحمل الأقصى",
    loads: "الأحمال",
    type: "النوع",
    each: "الواط لكل نقطة",
    phase: "الطور",
    three: "ثلاثي",
    df: "معامل الطلب (%)",
    pf: "معامل القدرة (لحساب التيار)",
    connected: "إجمالي الحمل الموصول",
    md: "الحمل الأقصى",
    current: "تيار الحمل الأقصى (400 فولت)",
    feeder: "مغذي ديوا (حد استرشادي)",
    noFeeder: "أعلى من حد محول 1500 kVA — راجع ديوا.",
    perPhase: "الحمل الموصول لكل طور",
    imbalance: "عدم توازن الأطوار",
    balanceOk: "الأطوار متوازنة بشكل مقبول (ديوا 4.2.7).",
    balanceBad: "انقل الأحمال بين R / Y / B لموازنة الأطوار (ديوا 4.2.7).",
    circuits: "أقل عدد للدوائر النهائية",
    lightCct: "دوائر إنارة (≤ 2000 واط، 16 أمبير، 2.5 مم²)",
    sockCct: "دوائر مقابس 13 أمبير شعاعية (≤ 5 مقابس، 20 أمبير)",
    empty: "أضف الأحمال بالعدد والواط.",
    notes:
      "الطريقة: لوائح ديوا 2017، البند 4.7. الأحمال المفترضة عند عدم اختيار التركيبات: 100 واط لكل نقطة إنارة/مروحة (الفلورسنت = 1.8 × واط اللمبة)؛ 200 واط لكل مقبس 13 أمبير عام غير المطبخ (المقبس المزدوج = نقطتان)؛ مقابس 15 أمبير العامة 500 واط سكني / 1000 واط تجاري وصناعي؛ الأجهزة الثابتة بحملها الفعلي. دوائر الإنارة ≤ 2000 واط بقاطع 16 أمبير و 2.5 مم² كحد أدنى؛ دائرة مقابس شعاعية ≤ 5 مقابس على 20 أمبير (الحلقية: 10 مقابس على 30 أمبير). تُقنّن اللوحات على الحمل الموصول الكلي؛ ويحدد معامل الطلب مهندس مؤهل ويُوضّح في المخططات لاعتماد ديوا. حدود المغذيات استرشادية من ديوا للمنشآت السكنية والتجارية بدون أحمال محركات كبيرة.",
  },
};

const newLoad = () => ({ id: nextId(), type: "light", desc: "", qty: "", w: String(LOAD_TYPES.light.w), ph: "R" });

export function LoadScheduleTool() {
  const [lang, setLang] = useLang({ en: TX_LOAD.en.title, ar: TX_LOAD.ar.title });
  const t = TX_LOAD[lang];
  const c = COMMON[lang];
  const [rows, setRows] = useState(() => [newLoad()]);
  const [df, setDf] = useState("100");
  const [pf, setPf] = useState("0.9");
  const upd = (id, patch) => setRows((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r)));

  const calc = useMemo(() => {
    const ph = { R: 0, Y: 0, B: 0 };
    let total = 0, lightW = 0, s13 = 0;
    const lines = rows
      .map((r) => ({ ...r, kw: (num(r.qty) * num(r.w)) / 1000 }))
      .filter((r) => r.kw > 0);
    lines.forEach((r) => {
      total += r.kw;
      if (r.ph === "3") { ph.R += r.kw / 3; ph.Y += r.kw / 3; ph.B += r.kw / 3; } else ph[r.ph] += r.kw;
      if (r.type === "light") lightW += r.kw * 1000;
      if (r.type === "s13") s13 += num(r.qty);
    });
    if (!total) return null;
    const md = total * (num(df) / 100);
    const I = (md * 1000) / (SQ3 * 400 * (num(pf) || 0.9));
    const vals = [ph.R, ph.Y, ph.B];
    const avg = total / 3;
    const imb = avg ? ((Math.max(...vals) - avg) / avg) * 100 : 0;
    const feeder = FEEDERS.find(([, lim]) => md <= lim);
    return { lines, total, md, I, ph, imb, feeder, lightCct: Math.ceil(lightW / 2000), sockCct: Math.ceil(s13 / 5) };
  }, [rows, df, pf]);

  return (
    <ToolPage lang={lang} setLang={setLang} title={t.title} intro={t.intro} reportTitle={t.report} notes={t.notes}>
      <Layout
        left={
          <>
            <Card title={t.loads} lang={lang} className="print:hidden">
              <div className="space-y-3">
                {rows.map((r, i) => (
                  <div key={r.id} className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                    <div className="flex justify-between mb-3 text-xs text-white/40">
                      <span dir="ltr">#{String(i + 1).padStart(2, "0")}</span>
                      <RemoveButton label={c.remove} hidden={rows.length === 1} onClick={() => setRows((rs) => rs.filter((x) => x.id !== r.id))} />
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      <div className="col-span-2">
                        <Field small label={t.type}>
                          <select className={inputCls} value={r.type} onChange={(e) => upd(r.id, { type: e.target.value, w: LOAD_TYPES[e.target.value].w ? String(LOAD_TYPES[e.target.value].w) : "" })}>
                            {Object.entries(LOAD_TYPES).map(([k, v]) => (
                              <option key={k} value={k} className={optCls}>{v[lang]}</option>
                            ))}
                          </select>
                        </Field>
                      </div>
                      <div className="col-span-2">
                        <Field small label={c.description}>
                          <input className={inputCls} value={r.desc} placeholder={c.optional} onChange={(e) => upd(r.id, { desc: e.target.value })} />
                        </Field>
                      </div>
                      <Field small label={c.qty}><input type="number" min="0" className={inputCls} value={r.qty} placeholder="0" onChange={(e) => upd(r.id, { qty: e.target.value })} dir="ltr" /></Field>
                      <Field small label={t.each}><input type="number" min="0" className={inputCls} value={r.w} onChange={(e) => upd(r.id, { w: e.target.value })} dir="ltr" /></Field>
                      <Field small label={t.phase}>
                        <select className={inputCls} value={r.ph} onChange={(e) => upd(r.id, { ph: e.target.value })} dir="ltr">
                          {["R", "Y", "B"].map((p) => <option key={p} value={p} className={optCls}>{p}</option>)}
                          <option value="3" className={optCls}>{t.three}</option>
                        </select>
                      </Field>
                      <div className="flex flex-col justify-end">
                        <p className="px-4 py-3 rounded-xl bg-cyan-400/5 text-cyan-300 font-medium text-sm" dir="ltr">{fmt((num(r.qty) * num(r.w)) / 1000, 2)} kW</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 mt-4">
                <AddButton label={c.add} onClick={() => setRows((rs) => [...rs, newLoad()])} />
                <button onClick={() => setRows([newLoad()])} className="px-5 py-3 rounded-full text-white/50 hover:text-white transition">{c.reset}</button>
              </div>
            </Card>
            <Card lang={lang} className="print:hidden">
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label={t.df}><input type="number" min="1" max="100" className={inputCls} value={df} onChange={(e) => setDf(e.target.value)} dir="ltr" /></Field>
                <Field label={t.pf}><input type="number" min="0.1" max="1" step="0.01" className={inputCls} value={pf} onChange={(e) => setPf(e.target.value)} dir="ltr" /></Field>
              </div>
            </Card>
            {calc && (
              <Card title={t.loads} lang={lang} className="hidden print:block">
                <Table
                  head={[t.type, c.description, c.qty, t.each, t.phase, "kW"]}
                  rows={[
                    ...calc.lines.map((r) => [LOAD_TYPES[r.type][lang], r.desc || "—", r.qty, r.w, r.ph === "3" ? t.three : r.ph, fmt(r.kw, 2)]),
                    [<b>{c.total}</b>, "", "", "", "", <b>{fmt(calc.total, 2)}</b>],
                  ]}
                />
              </Card>
            )}
          </>
        }
        right={
          <>
            <Card glow title={COMMON[lang].result} lang={lang}>
              {!calc ? (
                <p className="text-white/50">{t.empty}</p>
              ) : (
                <>
                  <BigResult label={t.md} value={fmt(calc.md, 2)} unit="kW" lang={lang} />
                  <dl className="grid grid-cols-2 gap-3">
                    <Stat label={t.connected} value={`${fmt(calc.total, 2)} kW`} />
                    <Stat label={t.current} value={`${fmt(calc.I, 1)} A`} accent />
                    <Stat wide label={t.feeder} value={calc.feeder ? `${calc.feeder[0]} (≤ ${calc.feeder[1]} kW)` : t.noFeeder} accent />
                  </dl>
                  <PrintButton lang={lang} />
                </>
              )}
            </Card>
            {calc && (
              <Card title={t.perPhase} lang={lang}>
                {["R", "Y", "B"].map((p) => (
                  <div key={p} className="mb-3">
                    <div className="flex justify-between text-sm mb-1" dir="ltr">
                      <span>{p}</span>
                      <span>{fmt(calc.ph[p], 2)} kW</span>
                    </div>
                    <Bar pct={(calc.ph[p] / Math.max(calc.ph.R, calc.ph.Y, calc.ph.B)) * 100} />
                  </div>
                ))}
                <p className="text-sm mt-4" dir="ltr">{t.imbalance}: <b>{fmt(calc.imb, 1)} %</b></p>
                <p className={`text-sm mt-1 ${calc.imb <= 10 ? "text-emerald-400" : "text-amber-300"} print:text-black`}>{calc.imb <= 10 ? t.balanceOk : t.balanceBad}</p>
                <h3 className="font-semibold mt-6 mb-3">{t.circuits}</h3>
                <dl className="grid grid-cols-2 gap-3">
                  <Stat label={t.lightCct} value={calc.lightCct} />
                  <Stat label={t.sockCct} value={calc.sockCct} />
                </dl>
              </Card>
            )}
          </>
        }
      />
    </ToolPage>
  );
}

/* ================================================================== */
/*  6. SUPPORT SPACING — DEWA Appendix 11                             */
/* ================================================================== */
const SUPPORT_DATA = {
  trunkSteel: { h: 150, v: 180, en: "Trunking — steel", ar: "ترنكنج — حديد" },
  trunkPvc: { h: 100, v: 120, en: "Trunking — rigid PVC", ar: "ترنكنج — PVC صلب" },
  condSteel: { h: 120, v: 150, en: "Conduit — steel", ar: "ماسورة — حديد" },
  condPvc: { h: 100, v: 120, en: "Conduit — rigid PVC", ar: "ماسورة — PVC صلب" },
  cableSmall: { h: 35, v: 60, en: "Armoured cable — Ø 20–40 mm", ar: "كابل مسلّح — قطر 20–40 مم" },
  cableLarge: { h: 60, v: 80, en: "Armoured cable — Ø over 40 mm", ar: "كابل مسلّح — قطر أكبر من 40 مم" },
};

const TX_SUP = {
  en: {
    title: "Support & fixing spacing",
    intro: "Maximum spacing of clips, cleats, saddles and supports for trunking, conduits and armoured cables, and how many you need for a run (DEWA Appendix 11).",
    report: "Support Spacing Schedule",
    item: "What are you supporting?",
    orientation: "Run",
    horizontal: "Horizontal",
    vertical: "Vertical",
    length: "Run length (m)",
    spacing: "Maximum spacing",
    count: "Supports needed",
    hint: "Includes one at each end. Add extra supports at bends, tees and where cables drop out (DEWA 4.3.2).",
    table: "Full DEWA table (cm)",
    small: "Armoured cables under Ø20 mm are not listed in DEWA Appendix 11 — follow the manufacturer.",
    notes:
      "Method: DEWA Regulations 2017, Appendix 11 — recommended maximum spacing of clips, cleats, saddles or supports. Number of supports = run length ÷ spacing, rounded up, + 1. DEWA 6.3.5: cable ties shall not be used to support multicore cables on vertical cable trays.",
  },
  ar: {
    title: "مسافات التثبيت والحوامل",
    intro: "أقصى مسافة بين المشابك والأقواس والحوامل للترنكنج والمواسير والكابلات المسلّحة، وعدد الحوامل المطلوبة للمسار (ملحق ديوا 11).",
    report: "جدول مسافات التثبيت",
    item: "ما الذي تثبّته؟",
    orientation: "المسار",
    horizontal: "أفقي",
    vertical: "رأسي",
    length: "طول المسار (م)",
    spacing: "أقصى مسافة",
    count: "عدد الحوامل المطلوبة",
    hint: "يشمل حاملاً عند كل طرف. أضف حوامل إضافية عند الانحناءات والتفريعات ونقاط خروج الكابلات (ديوا 4.3.2).",
    table: "جدول ديوا الكامل (سم)",
    small: "الكابلات المسلّحة أقل من قطر 20 مم غير مذكورة في الملحق 11 — اتبع تعليمات المصنّع.",
    notes:
      "الطريقة: لوائح ديوا 2017، الملحق 11 — أقصى مسافات موصى بها للمشابك والأقواس والحوامل. عدد الحوامل = طول المسار ÷ المسافة مقرباً لأعلى + 1. ديوا 6.3.5: لا تُستخدم الأربطة البلاستيكية لتثبيت الكابلات متعددة الأقطاب على الحوامل الرأسية.",
  },
};

export function SupportsTool() {
  const [lang, setLang] = useLang({ en: TX_SUP.en.title, ar: TX_SUP.ar.title });
  const t = TX_SUP[lang];
  const [item, setItem] = useState("condPvc");
  const [ori, setOri] = useState("h");
  const [len, setLen] = useState("");
  const sp = SUPPORT_DATA[item][ori];
  const L = num(len);
  const count = L > 0 ? Math.ceil((L * 100) / sp) + 1 : null;
  return (
    <ToolPage lang={lang} setLang={setLang} title={t.title} intro={t.intro} reportTitle={t.report} notes={t.notes}
      extraPrintLine={`${SUPPORT_DATA[item][lang]} · ${ori === "h" ? t.horizontal : t.vertical} · ${t.length}: ${len || "—"}`}>
      <Layout
        left={
          <>
            <Card lang={lang} className="print:hidden">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <Field label={t.item}>
                    <select className={inputCls} value={item} onChange={(e) => setItem(e.target.value)}>
                      {Object.entries(SUPPORT_DATA).map(([k, v]) => <option key={k} value={k} className={optCls}>{v[lang]}</option>)}
                    </select>
                  </Field>
                </div>
                <Field label={t.orientation}>
                  <select className={inputCls} value={ori} onChange={(e) => setOri(e.target.value)}>
                    <option value="h" className={optCls}>{t.horizontal}</option>
                    <option value="v" className={optCls}>{t.vertical}</option>
                  </select>
                </Field>
                <Field label={t.length}><input type="number" min="0" step="0.5" className={inputCls} value={len} onChange={(e) => setLen(e.target.value)} dir="ltr" /></Field>
              </div>
              {item.startsWith("cable") && <p className="mt-4 text-xs text-white/40">{t.small}</p>}
            </Card>
            <Card title={t.table} lang={lang}>
              <Table
                head={["", t.horizontal, t.vertical]}
                highlight={Object.keys(SUPPORT_DATA).indexOf(item)}
                rows={Object.values(SUPPORT_DATA).map((v) => [v[lang], v.h, v.v])}
              />
            </Card>
          </>
        }
        right={
          <Card glow title={COMMON[lang].result} lang={lang}>
            <BigResult label={t.spacing} value={sp} unit="cm" lang={lang} />
            <dl className="grid grid-cols-2 gap-3">
              <Stat label={t.spacing} value={`${fmt(sp / 100, 2)} m`} />
              <Stat label={t.count} value={count ?? "—"} accent />
            </dl>
            <p className="mt-4 text-sm text-white/50 print:text-black/70">{t.hint}</p>
            <PrintButton lang={lang} />
          </Card>
        }
      />
    </ToolPage>
  );
}

/* ================================================================== */
/*  7. TRUNKING FILL — DEWA Appendix 12, clause 1 (40% space factor)  */
/* ================================================================== */
/* Typical overall diameter (mm) of single-core PVC insulated cables (BS 6004, 6491X).
   Check against your manufacturer's data sheet and edit if needed. */
const SC_OD = { 1.5: 3.0, 2.5: 3.6, 4: 4.3, 6: 4.9, 10: 6.2, 16: 7.3, 25: 9.0, 35: 10.3, 50: 12.0, 70: 13.8, 95: 16.0, 120: 17.6, 150: 19.6, 185: 21.9, 240: 24.8 };
const TRUNKING = [[50, 50], [75, 50], [75, 75], [100, 50], [100, 75], [100, 100], [150, 50], [150, 75], [150, 100], [150, 150], [225, 75], [225, 100], [300, 100], [300, 150]];

const TX_TRK = {
  en: {
    title: "Trunking fill (40% space factor)",
    intro: "Smallest standard trunking for single-core insulated cables, keeping the space factor at or below 40% (DEWA Appendix 12, clause 1).",
    report: "Trunking Fill Report",
    cables: "Single-core cables",
    size: "Size (mm²)",
    od: "Overall Ø (mm)",
    factor: "Max space factor (%)",
    rec: "Recommended trunking",
    area: "Cable area",
    fill: "Space factor",
    none: "No standard trunking up to 300 × 150 mm fits. Use two trunkings or a cable tray.",
    empty: "Add cables with quantity.",
    options: "Trunking sizes",
    tsize: "Size (W × H)",
    status: "Status",
    ok: "OK",
    over: "Over limit",
    notes:
      "Method: DEWA Regulations 2017, Appendix 12, clause 1 — single-core insulated cables in surface-mounted metal or PVC trunking: space factor normally not to exceed 40%. Space factor = Σ(π·Ø²/4 × qty) ÷ trunking internal area (nominal W × H used). Cable diameters are typical values for BS 6004 single-core PVC cables — edit them to your manufacturer's data. Apply grouping correction factors to the current-carrying capacity.",
  },
  ar: {
    title: "نسبة امتلاء الترنكنج (40%)",
    intro: "أصغر ترنكنج قياسي للكابلات أحادية القطب المعزولة مع إبقاء نسبة الامتلاء 40% أو أقل (ملحق ديوا 12، البند 1).",
    report: "تقرير امتلاء الترنكنج",
    cables: "الكابلات أحادية القطب",
    size: "المقطع (مم²)",
    od: "القطر الخارجي (مم)",
    factor: "أقصى نسبة امتلاء (%)",
    rec: "الترنكنج الموصى به",
    area: "مساحة الكابلات",
    fill: "نسبة الامتلاء",
    none: "لا يوجد ترنكنج قياسي حتى 300 × 150 مم مناسب. استخدم ترنكنجين أو حامل كابلات.",
    empty: "أضف الكابلات مع العدد.",
    options: "مقاسات الترنكنج",
    tsize: "المقاس (العرض × الارتفاع)",
    status: "الحالة",
    ok: "مناسب",
    over: "يتجاوز الحد",
    notes:
      "الطريقة: لوائح ديوا 2017، الملحق 12، البند 1 — الكابلات أحادية القطب المعزولة في ترنكنج معدني أو PVC: لا تتجاوز نسبة الامتلاء عادة 40%. نسبة الامتلاء = مجموع(π·القطر²/4 × العدد) ÷ المساحة الداخلية للترنكنج (العرض × الارتفاع الاسمي). أقطار الكابلات قيم نموذجية لكابلات BS 6004 أحادية القطب PVC — عدّلها حسب بيانات المصنّع. تُطبّق معاملات تصحيح التجميع على سعة التيار.",
  },
};

const newTrk = () => ({ id: nextId(), size: 2.5, od: String(SC_OD[2.5]), qty: "" });

export function TrunkingTool() {
  const [lang, setLang] = useLang({ en: TX_TRK.en.title, ar: TX_TRK.ar.title });
  const t = TX_TRK[lang];
  const c = COMMON[lang];
  const [rows, setRows] = useState(() => [newTrk()]);
  const [sf, setSf] = useState("40");
  const upd = (id, patch) => setRows((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r)));

  const calc = useMemo(() => {
    const lines = rows.map((r) => ({ ...r, a: num(r.qty) * Math.PI * num(r.od) ** 2 / 4 })).filter((r) => r.a > 0);
    if (!lines.length) return null;
    const area = lines.reduce((s, r) => s + r.a, 0);
    const lim = num(sf) / 100 || 0.4;
    const opts = TRUNKING.map(([w, h]) => ({ w, h, fill: (area / (w * h)) * 100, ok: area <= lim * w * h }));
    const best = opts.filter((o) => o.ok).sort((a, b) => a.w * a.h - b.w * b.h)[0];
    return { lines, area, opts, best };
  }, [rows, sf]);

  return (
    <ToolPage lang={lang} setLang={setLang} title={t.title} intro={t.intro} reportTitle={t.report} notes={t.notes}>
      <Layout
        left={
          <>
            <Card title={t.cables} lang={lang} className="print:hidden">
              <div className="space-y-3">
                {rows.map((r) => (
                  <div key={r.id} className="grid grid-cols-[1fr_1fr_1fr_auto] gap-3 items-end rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                    <Field small label={t.size}>
                      <select className={inputCls} value={r.size} onChange={(e) => upd(r.id, { size: Number(e.target.value), od: String(SC_OD[e.target.value]) })} dir="ltr">
                        {Object.keys(SC_OD).map(Number).sort((a, b) => a - b).map((s) => <option key={s} value={s} className={optCls}>{s}</option>)}
                      </select>
                    </Field>
                    <Field small label={t.od}><input type="number" step="0.1" className={inputCls} value={r.od} onChange={(e) => upd(r.id, { od: e.target.value })} dir="ltr" /></Field>
                    <Field small label={c.qty}><input type="number" min="0" className={inputCls} value={r.qty} placeholder="0" onChange={(e) => upd(r.id, { qty: e.target.value })} dir="ltr" /></Field>
                    <div className="h-[50px] flex items-center"><RemoveButton label={c.remove} hidden={rows.length === 1} onClick={() => setRows((rs) => rs.filter((x) => x.id !== r.id))} /></div>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 mt-4 items-end">
                <AddButton label={c.add} onClick={() => setRows((rs) => [...rs, newTrk()])} />
                <div className="w-40"><Field small label={t.factor}><input type="number" min="1" max="100" className={inputCls} value={sf} onChange={(e) => setSf(e.target.value)} dir="ltr" /></Field></div>
              </div>
            </Card>
            {calc && (
              <Card title={t.cables} lang={lang} className="hidden print:block">
                <Table head={[t.size, t.od, c.qty, `${t.area} (mm²)`]} rows={[...calc.lines.map((r) => [r.size, r.od, r.qty, fmt(r.a)]), [<b>{c.total}</b>, "", "", <b>{fmt(calc.area)}</b>]]} />
              </Card>
            )}
          </>
        }
        right={
          <>
            <Card glow title={COMMON[lang].result} lang={lang}>
              {!calc ? (
                <p className="text-white/50">{t.empty}</p>
              ) : calc.best ? (
                <>
                  <BigResult label={t.rec} value={`${calc.best.w} × ${calc.best.h}`} unit="mm" lang={lang} />
                  <Bar pct={calc.best.fill} limit={num(sf)} />
                  <dl className="grid grid-cols-2 gap-3 mt-6">
                    <Stat label={t.area} value={`${fmt(calc.area)} mm²`} />
                    <Stat label={`${t.fill} (≤ ${sf}%)`} value={`${fmt(calc.best.fill, 1)} %`} accent />
                  </dl>
                  <PrintButton lang={lang} />
                </>
              ) : (
                <>
                  <BigResult label={t.rec} value="—" lang={lang} bad />
                  <p className="text-sm text-red-400">{t.none}</p>
                </>
              )}
            </Card>
            {calc && (
              <Card title={t.options} lang={lang}>
                <Table
                  dir="ltr"
                  head={[t.tsize, t.fill, t.status]}
                  highlight={calc.best ? calc.opts.indexOf(calc.best) : -1}
                  rows={calc.opts.map((o) => [`${o.w} × ${o.h}`, `${fmt(o.fill, 1)} %`, <span className={o.ok ? "text-emerald-400 print:text-black" : "text-red-400/80 print:text-black/60"}>{o.ok ? t.ok : t.over}</span>])}
                />
              </Card>
            )}
          </>
        }
      />
    </ToolPage>
  );
}