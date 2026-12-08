import { useMemo, useState } from "react";
import {
  COMMON, fmt, num, inputCls, optCls, useLang, ToolPage, Card, Field, Stat, BigResult, Bar, PrintButton,
  AddButton, RemoveButton, Layout, Table, nextId,
} from "./ToolsUI.jsx";

/* ================================================================== */
/*  8. CCTV STORAGE & BANDWIDTH                                        */
/* ================================================================== */
/* Typical H.264 bitrate (Mbps) at 25 fps, good quality. Edit per camera if the manufacturer gives a value. */
const RES = {
  "2MP": { label: "2 MP · 1080p", base: 4 },
  "4MP": { label: "4 MP · 1440p", base: 6 },
  "5MP": { label: "5 MP", base: 8 },
  "8MP": { label: "8 MP · 4K", base: 12 },
  "12MP": { label: "12 MP", base: 16 },
};
const CODEC = {
  h264: { label: "H.264", k: 1 },
  h265: { label: "H.265", k: 0.5 },
  smart: { label: "H.265+ / Smart codec", k: 0.3 },
};
const HDD_TB = [4, 6, 8, 10, 12, 16, 20];

const TX_CCTV = {
  en: {
    title: "CCTV storage & bandwidth",
    intro: "Recording storage, number of hard disks and network bandwidth for an IP CCTV system. Set the retention days to the SIRA requirement for your building category.",
    report: "CCTV Storage Calculation",
    groups: "Camera groups",
    cams: "Cameras",
    res: "Resolution",
    codec: "Codec",
    fps: "FPS",
    bitrate: "Bitrate per camera (Mbps)",
    auto: "auto",
    record: "Recording",
    days: "Retention (days)",
    hours: "Recording hours / day",
    motion: "Activity (% of time recording)",
    motionHint: "100% = continuous recording",
    hdd: "Hard disk size (TB)",
    raid: "Disk protection",
    raid0: "No RAID",
    raid5: "RAID 5",
    raid6: "RAID 6",
    storage: "Storage required",
    bandwidth: "Total recording bandwidth",
    disks: "Hard disks needed",
    usable: "Usable capacity",
    perDay: "Storage per day",
    total: "Total cameras",
    empty: "Add cameras.",
    siraHint: "SIRA retention depends on the establishment category (commonly 31 days, and 90 or 180 days for some categories). Check the SIRA Preventive Systems Manual for your building.",
    notes:
      "Method: storage = Σ(bitrate × cameras) × hours/day × activity × days, +10% for file system and overhead. Bitrates are typical values (H.264 at 25 fps scaled by frame rate; H.265 ≈ 50%, smart codecs ≈ 30%). For accurate sizing, use the camera manufacturer's bitrate calculator and enter it per group. RAID 5 loses one disk and RAID 6 two disks to parity.",
  },
  ar: {
    title: "تخزين وعرض نطاق كاميرات المراقبة",
    intro: "مساحة التسجيل وعدد الأقراص الصلبة وعرض النطاق لنظام كاميرات IP. اضبط أيام الاحتفاظ حسب متطلبات SIRA لفئة المبنى.",
    report: "حساب تخزين كاميرات المراقبة",
    groups: "مجموعات الكاميرات",
    cams: "الكاميرات",
    res: "الدقة",
    codec: "الترميز",
    fps: "إطار/ث",
    bitrate: "معدل البت لكل كاميرا (ميجابت/ث)",
    auto: "تلقائي",
    record: "التسجيل",
    days: "مدة الاحتفاظ (يوم)",
    hours: "ساعات التسجيل / يوم",
    motion: "النشاط (% من وقت التسجيل)",
    motionHint: "100% = تسجيل مستمر",
    hdd: "سعة القرص الصلب (تيرابايت)",
    raid: "حماية الأقراص",
    raid0: "بدون RAID",
    raid5: "RAID 5",
    raid6: "RAID 6",
    storage: "المساحة المطلوبة",
    bandwidth: "إجمالي عرض نطاق التسجيل",
    disks: "عدد الأقراص المطلوبة",
    usable: "السعة القابلة للاستخدام",
    perDay: "التخزين لكل يوم",
    total: "إجمالي الكاميرات",
    empty: "أضف الكاميرات.",
    siraHint: "مدة الاحتفاظ لدى SIRA تعتمد على فئة المنشأة (عادة 31 يوماً، و90 أو 180 يوماً لبعض الفئات). راجع دليل الأنظمة الوقائية لـ SIRA لمبناك.",
    notes:
      "الطريقة: التخزين = مجموع(معدل البت × عدد الكاميرات) × ساعات التسجيل × النشاط × الأيام، +10% لنظام الملفات. معدلات البت قيم نموذجية (H.264 عند 25 إطار/ث مع التناسب مع عدد الإطارات؛ H.265 ≈ 50%، والترميز الذكي ≈ 30%). للدقة استخدم حاسبة الشركة المصنعة وأدخل القيمة لكل مجموعة. RAID 5 يفقد قرصاً واحداً و RAID 6 قرصين للحماية.",
  },
};

const newCam = () => ({ id: nextId(), qty: "", res: "2MP", codec: "h265", fps: "25", br: "" });

export function CctvStorageTool() {
  const [lang, setLang] = useLang({ en: TX_CCTV.en.title, ar: TX_CCTV.ar.title });
  const t = TX_CCTV[lang];
  const c = COMMON[lang];
  const [rows, setRows] = useState(() => [newCam()]);
  const [days, setDays] = useState("31");
  const [hours, setHours] = useState("24");
  const [motion, setMotion] = useState("100");
  const [hdd, setHdd] = useState(8);
  const [raid, setRaid] = useState("5");
  const upd = (id, patch) => setRows((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  const autoBr = (r) => RES[r.res].base * CODEC[r.codec].k * (num(r.fps) / 25);

  const calc = useMemo(() => {
    const lines = rows.map((r) => ({ ...r, n: num(r.qty), mbps: num(r.br) > 0 ? num(r.br) : autoBr(r) })).filter((r) => r.n > 0);
    if (!lines.length) return null;
    const bw = lines.reduce((s, r) => s + r.n * r.mbps, 0);
    const perDayTB = (bw * 3600 * num(hours) * (num(motion) / 100)) / 8 / 1e6;
    const tb = perDayTB * num(days) * 1.1;
    const parity = raid === "5" ? 1 : raid === "6" ? 2 : 0;
    const data = Math.max(1, Math.ceil(tb / hdd));
    const disks = data + parity;
    return { lines, bw, perDayTB, tb, disks, usable: data * hdd, cams: lines.reduce((s, r) => s + r.n, 0) };
  }, [rows, days, hours, motion, hdd, raid]);

  return (
    <ToolPage lang={lang} setLang={setLang} title={t.title} intro={t.intro} reportTitle={t.report} notes={t.notes}
      extraPrintLine={`${t.days}: ${days} · ${t.hours}: ${hours} · ${t.motion}: ${motion}% · ${t.raid}: ${raid === "0" ? t.raid0 : `RAID ${raid}`} · ${hdd} TB`}>
      <Layout
        left={
          <>
            <Card title={t.groups} lang={lang} className="print:hidden">
              <div className="space-y-3">
                {rows.map((r, i) => (
                  <div key={r.id} className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                    <div className="flex justify-between mb-3 text-xs text-white/40">
                      <span dir="ltr">#{String(i + 1).padStart(2, "0")}</span>
                      <RemoveButton label={c.remove} hidden={rows.length === 1} onClick={() => setRows((rs) => rs.filter((x) => x.id !== r.id))} />
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                      <Field small label={t.cams}><input type="number" min="0" className={inputCls} value={r.qty} placeholder="0" onChange={(e) => upd(r.id, { qty: e.target.value })} dir="ltr" /></Field>
                      <Field small label={t.res}>
                        <select className={inputCls} value={r.res} onChange={(e) => upd(r.id, { res: e.target.value })} dir="ltr">
                          {Object.entries(RES).map(([k, v]) => <option key={k} value={k} className={optCls}>{v.label}</option>)}
                        </select>
                      </Field>
                      <Field small label={t.codec}>
                        <select className={inputCls} value={r.codec} onChange={(e) => upd(r.id, { codec: e.target.value })} dir="ltr">
                          {Object.entries(CODEC).map(([k, v]) => <option key={k} value={k} className={optCls}>{v.label}</option>)}
                        </select>
                      </Field>
                      <Field small label={t.fps}><input type="number" min="1" max="60" className={inputCls} value={r.fps} onChange={(e) => upd(r.id, { fps: e.target.value })} dir="ltr" /></Field>
                      <div className="col-span-2 sm:col-span-1">
                        <Field small label={t.bitrate}>
                          <input type="number" min="0" step="0.1" className={inputCls} value={r.br} placeholder={`${t.auto} ${fmt(autoBr(r), 1)}`} onChange={(e) => upd(r.id, { br: e.target.value })} dir="ltr" />
                        </Field>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4"><AddButton label={c.add} onClick={() => setRows((rs) => [...rs, newCam()])} /></div>
            </Card>
            <Card title={t.record} lang={lang} className="print:hidden">
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label={t.days}>
                  <div className="flex gap-2">
                    <input type="number" min="1" className={inputCls} value={days} onChange={(e) => setDays(e.target.value)} dir="ltr" />
                    {["31", "90", "180"].map((d) => (
                      <button key={d} onClick={() => setDays(d)} className={`px-3 rounded-xl border text-sm ${days === d ? "border-cyan-400 text-cyan-300" : "border-white/10 text-white/60 hover:border-cyan-400/60"}`}>{d}</button>
                    ))}
                  </div>
                </Field>
                <Field label={t.hours}><input type="number" min="1" max="24" className={inputCls} value={hours} onChange={(e) => setHours(e.target.value)} dir="ltr" /></Field>
                <Field label={`${t.motion} — ${t.motionHint}`}><input type="number" min="1" max="100" className={inputCls} value={motion} onChange={(e) => setMotion(e.target.value)} dir="ltr" /></Field>
                <Field label={t.hdd}>
                  <select className={inputCls} value={hdd} onChange={(e) => setHdd(Number(e.target.value))} dir="ltr">
                    {HDD_TB.map((h) => <option key={h} value={h} className={optCls}>{h} TB</option>)}
                  </select>
                </Field>
                <Field label={t.raid}>
                  <select className={inputCls} value={raid} onChange={(e) => setRaid(e.target.value)}>
                    <option value="0" className={optCls}>{t.raid0}</option>
                    <option value="5" className={optCls}>{t.raid5}</option>
                    <option value="6" className={optCls}>{t.raid6}</option>
                  </select>
                </Field>
              </div>
              <p className="mt-4 text-xs text-white/40 leading-relaxed">{t.siraHint}</p>
            </Card>
            {calc && (
              <Card title={t.groups} lang={lang} className="hidden print:block">
                <Table dir="ltr" head={[t.cams, t.res, t.codec, t.fps, "Mbps"]}
                  rows={calc.lines.map((r) => [r.n, RES[r.res].label, CODEC[r.codec].label, r.fps, fmt(r.mbps, 2)])} />
              </Card>
            )}
          </>
        }
        right={
          <Card glow title={COMMON[lang].result} lang={lang}>
            {!calc ? (
              <p className="text-white/50">{t.empty}</p>
            ) : (
              <>
                <BigResult label={t.storage} value={fmt(calc.tb, 1)} unit="TB" lang={lang} />
                <dl className="grid grid-cols-2 gap-3">
                  <Stat label={t.disks} value={`${calc.disks} × ${hdd} TB`} accent />
                  <Stat label={t.usable} value={`${fmt(calc.usable)} TB`} />
                  <Stat label={t.bandwidth} value={`${fmt(calc.bw, 1)} Mbps`} accent />
                  <Stat label={t.perDay} value={`${fmt(calc.perDayTB * 1000, 0)} GB`} />
                  <Stat label={t.total} value={calc.cams} />
                  <Stat label={t.days} value={days} />
                </dl>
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
/*  9. PoE SWITCH BUDGET                                               */
/* ================================================================== */
const POE_DEVICES = {
  cam: { w: 7, en: "IP camera (fixed / dome)", ar: "كاميرا IP (ثابتة / قبة)" },
  camIr: { w: 13, en: "IP camera with long-range IR", ar: "كاميرا IP بأشعة تحت حمراء بعيدة" },
  ptz: { w: 25, en: "PTZ camera", ar: "كاميرا PTZ" },
  ap: { w: 15, en: "Wi-Fi access point", ar: "نقطة وصول Wi-Fi" },
  phone: { w: 6, en: "IP phone", ar: "هاتف IP" },
  intercom: { w: 12, en: "Video intercom panel", ar: "لوحة إنتركم مرئي" },
  reader: { w: 10, en: "Access control reader / controller", ar: "قارئ / وحدة تحكم دخول" },
  other: { w: 0, en: "Other device", ar: "جهاز آخر" },
};
const POE_STD = (w) => (w <= 15.4 ? "802.3af (PoE)" : w <= 30 ? "802.3at (PoE+)" : w <= 60 ? "802.3bt Type 3" : w <= 90 ? "802.3bt Type 4" : "—");
const SWITCHES = [[8, 65], [8, 120], [16, 190], [24, 190], [24, 370], [48, 370], [48, 740]];

const TX_POE = {
  en: {
    title: "PoE switch power budget",
    intro: "Total PoE power and ports for cameras, access points, phones and access control, with the PoE standard each device needs.",
    report: "PoE Power Budget",
    devices: "Devices",
    device: "Device",
    watts: "Watts each (max)",
    std: "PoE standard",
    margin: "Safety margin (%)",
    spare: "Spare ports (%)",
    power: "PoE budget required",
    load: "Device load",
    ports: "PoE ports needed",
    sw: "Suggested switch",
    swNone: "More than one 48-port switch needed — split across switches.",
    empty: "Add devices with quantity.",
    notes:
      "Method: budget = Σ(device max power × qty) × (1 + margin). Ports = devices × (1 + spare). Device watts are typical maximum values — use the data sheet value where known. PoE standards (power at the switch port): 802.3af up to 15.4 W, 802.3at up to 30 W, 802.3bt up to 60 W (Type 3) / 90 W (Type 4). Keep PoE cable runs within 100 m.",
  },
  ar: {
    title: "ميزانية طاقة سويتش PoE",
    intro: "إجمالي طاقة PoE وعدد المنافذ للكاميرات ونقاط الوصول والهواتف وأنظمة الدخول، مع معيار PoE المطلوب لكل جهاز.",
    report: "ميزانية طاقة PoE",
    devices: "الأجهزة",
    device: "الجهاز",
    watts: "الواط لكل جهاز (أقصى)",
    std: "معيار PoE",
    margin: "هامش أمان (%)",
    spare: "منافذ احتياطية (%)",
    power: "ميزانية PoE المطلوبة",
    load: "حمل الأجهزة",
    ports: "منافذ PoE المطلوبة",
    sw: "السويتش المقترح",
    swNone: "يلزم أكثر من سويتش 48 منفذ — وزّع الأجهزة على عدة سويتشات.",
    empty: "أضف الأجهزة مع العدد.",
    notes:
      "الطريقة: الميزانية = مجموع(أقصى قدرة للجهاز × العدد) × (1 + الهامش). المنافذ = الأجهزة × (1 + الاحتياطي). قيم الواط نموذجية — استخدم قيمة جدول البيانات إن وُجدت. معايير PoE (القدرة عند منفذ السويتش): 802.3af حتى 15.4 واط، 802.3at حتى 30 واط، 802.3bt حتى 60 واط (Type 3) / 90 واط (Type 4). لا تتجاوز أطوال كابلات PoE مسافة 100 م.",
  },
};

const newDev = () => ({ id: nextId(), type: "cam", qty: "", w: String(POE_DEVICES.cam.w) });

export function PoeBudgetTool() {
  const [lang, setLang] = useLang({ en: TX_POE.en.title, ar: TX_POE.ar.title });
  const t = TX_POE[lang];
  const c = COMMON[lang];
  const [rows, setRows] = useState(() => [newDev()]);
  const [margin, setMargin] = useState("20");
  const [spare, setSpare] = useState("20");
  const upd = (id, patch) => setRows((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r)));

  const calc = useMemo(() => {
    const lines = rows.map((r) => ({ ...r, n: num(r.qty), wn: num(r.w) })).filter((r) => r.n > 0);
    if (!lines.length) return null;
    const load = lines.reduce((s, r) => s + r.n * r.wn, 0);
    const budget = load * (1 + num(margin) / 100);
    const devs = lines.reduce((s, r) => s + r.n, 0);
    const ports = Math.ceil(devs * (1 + num(spare) / 100));
    const sw = SWITCHES.find(([p, w]) => p >= ports && w >= budget);
    return { lines, load, budget, ports, devs, sw };
  }, [rows, margin, spare]);

  return (
    <ToolPage lang={lang} setLang={setLang} title={t.title} intro={t.intro} reportTitle={t.report} notes={t.notes}>
      <Layout
        left={
          <>
            <Card title={t.devices} lang={lang} className="print:hidden">
              <div className="space-y-3">
                {rows.map((r) => (
                  <div key={r.id} className="grid grid-cols-2 sm:grid-cols-[2fr_1fr_1fr_auto] gap-3 items-end rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                    <div className="col-span-2 sm:col-span-1">
                      <Field small label={t.device}>
                        <select className={inputCls} value={r.type} onChange={(e) => upd(r.id, { type: e.target.value, w: POE_DEVICES[e.target.value].w ? String(POE_DEVICES[e.target.value].w) : "" })}>
                          {Object.entries(POE_DEVICES).map(([k, v]) => <option key={k} value={k} className={optCls}>{v[lang]}</option>)}
                        </select>
                      </Field>
                    </div>
                    <Field small label={c.qty}><input type="number" min="0" className={inputCls} value={r.qty} placeholder="0" onChange={(e) => upd(r.id, { qty: e.target.value })} dir="ltr" /></Field>
                    <Field small label={t.watts}><input type="number" min="0" step="0.5" className={inputCls} value={r.w} onChange={(e) => upd(r.id, { w: e.target.value })} dir="ltr" /></Field>
                    <div className="h-[50px] flex items-center"><RemoveButton label={c.remove} hidden={rows.length === 1} onClick={() => setRows((rs) => rs.filter((x) => x.id !== r.id))} /></div>
                    <p className="col-span-2 sm:col-span-4 text-xs text-white/40" dir="ltr">{num(r.w) > 0 && `${t.std}: ${POE_STD(num(r.w))}`}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 mt-4 items-end">
                <AddButton label={c.add} onClick={() => setRows((rs) => [...rs, newDev()])} />
                <div className="w-36"><Field small label={t.margin}><input type="number" min="0" className={inputCls} value={margin} onChange={(e) => setMargin(e.target.value)} dir="ltr" /></Field></div>
                <div className="w-36"><Field small label={t.spare}><input type="number" min="0" className={inputCls} value={spare} onChange={(e) => setSpare(e.target.value)} dir="ltr" /></Field></div>
              </div>
            </Card>
            {calc && (
              <Card title={t.devices} lang={lang} className="hidden print:block">
                <Table head={[t.device, c.qty, t.watts, t.std, "W"]}
                  rows={[...calc.lines.map((r) => [POE_DEVICES[r.type][lang], r.n, r.wn, POE_STD(r.wn), fmt(r.n * r.wn, 1)]), [<b>{c.total}</b>, calc.devs, "", "", <b>{fmt(calc.load, 1)}</b>]]} />
              </Card>
            )}
          </>
        }
        right={
          <Card glow title={COMMON[lang].result} lang={lang}>
            {!calc ? (
              <p className="text-white/50">{t.empty}</p>
            ) : (
              <>
                <BigResult label={t.power} value={fmt(calc.budget, 0)} unit="W" lang={lang} />
                <dl className="grid grid-cols-2 gap-3">
                  <Stat label={t.load} value={`${fmt(calc.load, 1)} W`} />
                  <Stat label={t.ports} value={calc.ports} accent />
                  <Stat wide label={t.sw} value={calc.sw ? `${calc.sw[0]}-port · ≥ ${calc.sw[1]} W PoE` : t.swNone} accent />
                </dl>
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
/*  10. UPS BACKUP TIME / BATTERY SIZING                               */
/* ================================================================== */
const AH_STD = [7, 9, 12, 18, 26, 40, 55, 65, 75, 100, 120, 150, 200];

const TX_UPS = {
  en: {
    title: "UPS & battery sizing",
    intro: "UPS rating and battery capacity for the backup time you need — for CCTV, access control, network and fire alarm panels.",
    report: "UPS & Battery Sizing",
    loads: "Loads",
    device: "Equipment",
    watts: "Watts each",
    backup: "Required backup time (minutes)",
    pf: "UPS output power factor",
    margin: "Growth margin (%)",
    vdc: "Battery bank voltage (V DC)",
    eff: "Inverter efficiency (%)",
    dod: "Usable depth of discharge (%)",
    ups: "UPS rating",
    load: "Total load",
    ah: "Battery capacity needed",
    stdAh: "Suggested battery",
    blocks: "12 V batteries in series",
    strings: "Parallel strings",
    empty: "Add the equipment and its watts.",
    notes:
      "Method: UPS VA = load × (1 + margin) ÷ output PF, rounded up to the next standard rating. Battery Ah = load × hours ÷ (V DC × inverter efficiency × usable depth of discharge). Battery capacity falls at high discharge rates and high temperature — check the battery manufacturer's constant-power discharge table, especially for runtimes under 1 hour. For fire alarm panels, follow the standby/alarm duration required by Civil Defence.",
  },
  ar: {
    title: "تحديد مقاس UPS والبطاريات",
    intro: "قدرة UPS وسعة البطاريات لزمن الاحتياط المطلوب — لكاميرات المراقبة وأنظمة الدخول والشبكات ولوحات إنذار الحريق.",
    report: "تحديد مقاس UPS والبطاريات",
    loads: "الأحمال",
    device: "المعدة",
    watts: "الواط لكل وحدة",
    backup: "زمن الاحتياط المطلوب (دقيقة)",
    pf: "معامل القدرة لخرج UPS",
    margin: "هامش التوسع (%)",
    vdc: "جهد مجموعة البطاريات (فولت مستمر)",
    eff: "كفاءة العاكس (%)",
    dod: "عمق التفريغ المستخدم (%)",
    ups: "قدرة UPS",
    load: "إجمالي الحمل",
    ah: "سعة البطاريات المطلوبة",
    stdAh: "البطارية المقترحة",
    blocks: "بطاريات 12 فولت على التوالي",
    strings: "مجموعات على التوازي",
    empty: "أضف المعدات وقدرتها بالواط.",
    notes:
      "الطريقة: قدرة UPS (VA) = الحمل × (1 + الهامش) ÷ معامل قدرة الخرج، مقربة لأعلى قدرة قياسية. سعة البطارية (Ah) = الحمل × الساعات ÷ (جهد البطاريات × كفاءة العاكس × عمق التفريغ). تقل سعة البطارية عند معدلات التفريغ العالية والحرارة العالية — راجع جداول التفريغ لدى المصنّع خاصة لأزمنة أقل من ساعة. للوحات إنذار الحريق اتبع أزمنة الاحتياط التي يطلبها الدفاع المدني.",
  },
};
const UPS_VA = [600, 1000, 1500, 2000, 3000, 6000, 10000, 15000, 20000, 30000, 40000, 60000, 80000, 100000];
const newUps = () => ({ id: nextId(), name: "", qty: "", w: "" });

export function UpsTool() {
  const [lang, setLang] = useLang({ en: TX_UPS.en.title, ar: TX_UPS.ar.title });
  const t = TX_UPS[lang];
  const c = COMMON[lang];
  const [rows, setRows] = useState(() => [newUps()]);
  const [mins, setMins] = useState("30");
  const [pf, setPf] = useState("0.9");
  const [margin, setMargin] = useState("25");
  const [vdc, setVdc] = useState("48");
  const [eff, setEff] = useState("90");
  const [dod, setDod] = useState("80");
  const upd = (id, patch) => setRows((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r)));

  const calc = useMemo(() => {
    const lines = rows.map((r) => ({ ...r, n: num(r.qty), wn: num(r.w) })).filter((r) => r.n > 0 && r.wn > 0);
    if (!lines.length) return null;
    const load = lines.reduce((s, r) => s + r.n * r.wn, 0);
    const va = (load * (1 + num(margin) / 100)) / (num(pf) || 0.9);
    const ups = UPS_VA.find((x) => x >= va);
    const V = num(vdc) || 48;
    const ah = (load * (num(mins) / 60)) / (V * (num(eff) / 100 || 0.9) * (num(dod) / 100 || 0.8));
    const strings = Math.max(1, Math.ceil(ah / AH_STD[AH_STD.length - 1]));
    const per = AH_STD.find((x) => x >= ah / strings);
    return { lines, load, va, ups, ah, per, strings, blocks: Math.ceil(V / 12) };
  }, [rows, mins, pf, margin, vdc, eff, dod]);

  return (
    <ToolPage lang={lang} setLang={setLang} title={t.title} intro={t.intro} reportTitle={t.report} notes={t.notes}
      extraPrintLine={`${t.backup}: ${mins} · ${t.vdc}: ${vdc} · ${t.eff}: ${eff}% · ${t.dod}: ${dod}%`}>
      <Layout
        left={
          <>
            <Card title={t.loads} lang={lang} className="print:hidden">
              <div className="space-y-3">
                {rows.map((r) => (
                  <div key={r.id} className="grid grid-cols-2 sm:grid-cols-[2fr_1fr_1fr_auto] gap-3 items-end rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                    <div className="col-span-2 sm:col-span-1"><Field small label={t.device}><input className={inputCls} value={r.name} placeholder={c.optional} onChange={(e) => upd(r.id, { name: e.target.value })} /></Field></div>
                    <Field small label={c.qty}><input type="number" min="0" className={inputCls} value={r.qty} placeholder="0" onChange={(e) => upd(r.id, { qty: e.target.value })} dir="ltr" /></Field>
                    <Field small label={t.watts}><input type="number" min="0" className={inputCls} value={r.w} placeholder="0" onChange={(e) => upd(r.id, { w: e.target.value })} dir="ltr" /></Field>
                    <div className="h-[50px] flex items-center"><RemoveButton label={c.remove} hidden={rows.length === 1} onClick={() => setRows((rs) => rs.filter((x) => x.id !== r.id))} /></div>
                  </div>
                ))}
              </div>
              <div className="mt-4"><AddButton label={c.add} onClick={() => setRows((rs) => [...rs, newUps()])} /></div>
            </Card>
            <Card lang={lang} className="print:hidden">
              <div className="grid sm:grid-cols-3 gap-4">
                <Field small label={t.backup}><input type="number" min="1" className={inputCls} value={mins} onChange={(e) => setMins(e.target.value)} dir="ltr" /></Field>
                <Field small label={t.vdc}>
                  <select className={inputCls} value={vdc} onChange={(e) => setVdc(e.target.value)} dir="ltr">
                    {["12", "24", "36", "48", "72", "96", "192", "240"].map((v) => <option key={v} value={v} className={optCls}>{v} V</option>)}
                  </select>
                </Field>
                <Field small label={t.margin}><input type="number" min="0" className={inputCls} value={margin} onChange={(e) => setMargin(e.target.value)} dir="ltr" /></Field>
                <Field small label={t.pf}><input type="number" min="0.5" max="1" step="0.05" className={inputCls} value={pf} onChange={(e) => setPf(e.target.value)} dir="ltr" /></Field>
                <Field small label={t.eff}><input type="number" min="50" max="100" className={inputCls} value={eff} onChange={(e) => setEff(e.target.value)} dir="ltr" /></Field>
                <Field small label={t.dod}><input type="number" min="10" max="100" className={inputCls} value={dod} onChange={(e) => setDod(e.target.value)} dir="ltr" /></Field>
              </div>
            </Card>
            {calc && (
              <Card title={t.loads} lang={lang} className="hidden print:block">
                <Table head={[t.device, c.qty, t.watts, "W"]} rows={[...calc.lines.map((r) => [r.name || "—", r.n, r.wn, fmt(r.n * r.wn)]), [<b>{c.total}</b>, "", "", <b>{fmt(calc.load)}</b>]]} />
              </Card>
            )}
          </>
        }
        right={
          <Card glow title={COMMON[lang].result} lang={lang}>
            {!calc ? (
              <p className="text-white/50">{t.empty}</p>
            ) : (
              <>
                <BigResult label={t.ups} value={calc.ups ? fmt(calc.ups / 1000, calc.ups < 1000 ? 1 : 0) : fmt(calc.va / 1000, 1)} unit="kVA" lang={lang} />
                <dl className="grid grid-cols-2 gap-3">
                  <Stat label={t.load} value={`${fmt(calc.load)} W`} />
                  <Stat label={t.ah} value={`${fmt(calc.ah, 1)} Ah @ ${vdc} V`} accent />
                  <Stat wide label={t.stdAh} value={`${calc.blocks} × 12 V ${calc.per} Ah${calc.strings > 1 ? ` × ${calc.strings} ${t.strings}` : ""}`} accent />
                </dl>
                <PrintButton lang={lang} />
              </>
            )}
          </Card>
        }
      />
    </ToolPage>
  );
}