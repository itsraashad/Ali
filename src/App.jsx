import { TypeAnimation } from "react-type-animation";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  MotionConfig,
  animate,
  useInView,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import expertiseImg from "./assets/ex.png";
import westwoodImg from "./assets/westwood_by_imtiaz_1.jpg";
import ellingtonImg from "./assets/ellington.png";
import pearlImg from "./assets/pearl.jpg";
import terrazzoImg from "./assets/Terrazzo-Residences-by-Taraf.jpg";
import westwoodMainImg from "./assets/westwood.png";
import westwoodGrandeImg from "./assets/westwood-grande-by-imtiaz_mX7N7_xl.jpg";
import myCV from "./assets/Ali_Mohamed_Rashad_Resume.pdf";
import dmDewaCertificate from "./assets/dm-dewa-certificate.pdf";
import profilePic from "./assets/Rashad_Photo.JPG";

/* ------------------------------------------------------------------ */
/*  Content — edit text here                                          */
/* ------------------------------------------------------------------ */

const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

// Check these numbers and change them if needed
const stats = [
  { value: 4, suffix: "+", label: "Years of experience" },
  { value: 6, suffix: "", label: "Major projects delivered" },
  { value: 2, suffix: "", label: "Authority certifications", showCertificates: true },
];

// Certificates open in a new tab. The PDF files are in src/assets/
// To add SIRA later: put sira-certificate.pdf in src/assets, add
//   import siraCertificate from "./assets/sira-certificate.pdf";
// at the top, and change file: null to file: siraCertificate
const certificates = [
  { name: "DM/DEWA", file: dmDewaCertificate },
  { name: "SIRA", file: null },
];

const aboutParagraphs = [
  "DM/DEWA-certified Electrical Engineer and SIRA-certified Security Systems Engineer passionate about delivering innovative, future-ready electrical and ELV solutions across complex construction and infrastructure projects.",
  "With extensive hands-on experience spanning underground works, installation, testing, commissioning, and final project handover, I specialize in the seamless integration of advanced electrical and low-current systems including power distribution, lighting, CCTV, access control, intercom systems, structured cabling, BGM, and enterprise networking solutions.",
  "Driven by precision, performance, and technical excellence, I am recognized for leading multidisciplinary teams, optimizing system performance, and delivering high-quality engineering solutions that combine reliability, efficiency, and modern technology standards.",
];

const highlights = [
  "Leadership",
  "Testing & Commissioning",
  "Project Management",
  "Creative Strategy",
];

const skillGroups = [
  {
    title: "Electrical Systems",
    icon: "bolt",
    items: ["Power Distribution", "Lighting Systems", "DEWA Compliance", "Underground Works"],
  },
  {
    title: "ELV & Security",
    icon: "shield",
    items: ["CCTV Systems", "Access Control", "Intercom Systems", "BGM"],
  },
  {
    title: "Networks & Cabling",
    icon: "network",
    items: ["Structured Cabling", "Enterprise Networking", "System Integration"],
  },
  {
    title: "Design & Delivery",
    icon: "pen",
    items: ["AutoCAD", "Testing & Commissioning", "Project Management", "Team Leadership"],
  },
];

const experiences = [
  {
    role: "Electrical & ELV Engineer",
    company: "Dove Contracting LLC",
    year: "2023 — Present",
    current: true,
    description:
      "Leading electrical and ELV system implementation across high-end residential and infrastructure projects, including CCTV, access control, structured cabling, lighting, and power systems while ensuring compliance with DEWA and industry standards.",
  },
  {
    role: "Electrical Engineer Intern",
    company: "Noor Al Baheya Electromechanical Works",
    year: "2022 — 2023",
    description:
      "Worked on electrical and low-current systems design, installation, testing, and coordination across multidisciplinary MEP projects including firefighting, HVAC, and plumbing integration.",
  },
];

const projects = [
  { title: "Ellington Beach House", category: "Electrical & ELV Systems", image: ellingtonImg },
  { title: "Pearl House III By Imtiaz", category: "Electrical & ELV Systems", image: pearlImg },
  { title: "Terrazzo Residences", category: "Electrical & ELV Systems", image: terrazzoImg },
  { title: "Westwood Grande I", category: "CCTV & Access Control", image: westwoodMainImg },
  { title: "Westwood Grande II", category: "CCTV & Access Control", image: westwoodGrandeImg },
  { title: "Westwood By Imtiaz", category: "Smart Security Systems", image: westwoodImg },
];

const EMAIL = "itsraashad@gmail.com";
const PHONE = "+971505023439";
const WHATSAPP = "https://wa.me/971509438917";
const LINKEDIN = "https://www.linkedin.com/in/itsraashad";

/* ------------------------------------------------------------------ */
/*  Fonts & animation helpers                                         */
/* ------------------------------------------------------------------ */

const DISPLAY = { fontFamily: "'Space Grotesk', Inter, system-ui, sans-serif" };
const MONO = { fontFamily: "'JetBrains Mono', ui-monospace, monospace" };
const BODY = { fontFamily: "Inter, system-ui, sans-serif" };

const EASE = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

function Reveal({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: { opacity: 0, y: 28 },
        show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE, delay } },
      }}
    >
      {children}
    </motion.div>
  );
}

function CountUp({ to }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to]);

  return <span ref={ref}>{value}</span>;
}

const iconPaths = {
  bolt: <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z" />,
  shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  network: (
    <>
      <rect x="9" y="2" width="6" height="5" rx="1" />
      <rect x="2" y="17" width="6" height="5" rx="1" />
      <rect x="16" y="17" width="6" height="5" rx="1" />
      <path d="M12 7v5M5 17v-5h14v5" />
    </>
  ),
  pen: (
    <>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </>
  ),
  moon: <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />,
  arrow: <path d="M7 17 17 7M8 7h9v9" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
};

function Icon({ name, className = "w-5 h-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {iconPaths[name]}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                              */
/* ------------------------------------------------------------------ */

export default function ModernCVWebsite() {
  const [darkMode, setDarkMode] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [isDesktop, setIsDesktop] = useState(false);

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const heroY = useTransform(scrollY, [0, 600], [0, 120]);
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0.15]);

  // Parallax/fade on the hero only on large screens (on phones the photo is below the text)
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Smooth scrolling for the nav links
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  // Navbar gets a background once you scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlights the nav link of the section on screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const t = darkMode
    ? {
        page: "bg-[#05070a] text-white",
        dot: "bg-[#05070a]",
        nav: "bg-[#05070a]/75 border-white/10",
        navTop: "bg-[#05070a]/40 md:bg-transparent",
        navText: "text-white",
        text70: "text-white/70",
        text60: "text-white/60",
        text50: "text-white/50",
        text40: "text-white/40",
        border: "border-white/10",
        borderStrong: "border-white/20",
        card: "bg-white/[0.03] border-white/10",
        pill: "bg-white/5 border-white/10 text-white/80",
        accent: "text-cyan-400",
        gradient: "from-cyan-300 via-sky-400 to-blue-500",
        primaryBtn: "bg-white text-black hover:bg-cyan-300",
        ghostBtn: "border-white/20 hover:border-cyan-400 hover:text-cyan-300",
        grid: "rgba(255,255,255,0.05)",
      }
    : {
        page: "bg-[#f7f9fb] text-slate-900",
        dot: "bg-[#f7f9fb]",
        nav: "bg-[#f7f9fb]/80 border-black/10",
        navTop: "bg-[#f7f9fb]/50 md:bg-transparent",
        navText: "text-slate-900",
        text70: "text-slate-700",
        text60: "text-slate-600",
        text50: "text-slate-500",
        text40: "text-slate-400",
        border: "border-black/10",
        borderStrong: "border-black/20",
        card: "bg-white border-black/10 shadow-sm",
        pill: "bg-white border-black/10 text-slate-700",
        accent: "text-cyan-700",
        gradient: "from-cyan-600 via-sky-600 to-blue-700",
        primaryBtn: "bg-slate-900 text-white hover:bg-cyan-700",
        ghostBtn: "border-black/20 hover:border-cyan-600 hover:text-cyan-700",
        grid: "rgba(15,23,42,0.06)",
      };

  const Label = ({ children }) => (
    <p style={MONO} className={`text-xs uppercase tracking-[0.25em] mb-5 ${t.accent}`}>
      {children}
    </p>
  );

  const SectionTitle = ({ index, label, title, intro }) => (
    <Reveal className="mb-14">
      <Label>
        {index} / {label}
      </Label>
      <h2 style={DISPLAY} className="text-4xl md:text-5xl font-semibold tracking-tight leading-tight max-w-3xl">
        {title}
      </h2>
      {intro && <p className={`mt-6 max-w-2xl text-lg ${t.text60}`}>{intro}</p>}
    </Reveal>
  );

  return (
    <MotionConfig reducedMotion="user">
      {/* Scroll progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-400 to-blue-500 z-[9999]"
        style={{ scaleX: progress, transformOrigin: "0%" }}
      />

      <div style={BODY} className={`min-h-screen overflow-hidden transition-colors duration-500 ${t.page}`}>
        {/* ============================ NAVBAR ============================ */}
        <motion.nav
          initial={{ y: -80 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
          style={{ transform: "translateZ(0)" }}
          className={`fixed top-0 inset-x-0 z-[100] isolate border-b ${t.navText} transition-all duration-500 ${
            scrolled || menuOpen
              ? `backdrop-blur-xl ${t.nav}`
              : `backdrop-blur-md md:backdrop-blur-0 border-transparent ${t.navTop}`
          }`}
        >
          <div
            className={`max-w-7xl mx-auto px-6 md:px-8 flex justify-between items-center transition-all duration-500 ${
              scrolled ? "py-3" : "py-5"
            }`}
          >
            <a href="#home" style={DISPLAY} className="font-semibold text-lg tracking-tight">
              Ali's Portfolio
            </a>

            <div className="hidden md:flex items-center gap-8 text-sm">
              {navLinks.map(({ id, label }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className={`relative py-1 transition-colors ${
                    active === id ? t.accent : `${t.text70} hover:text-cyan-400`
                  }`}
                >
                  {label}
                  {active === id && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute left-0 right-0 -bottom-1 h-[2px] rounded-full bg-cyan-400"
                    />
                  )}
                </a>
              ))}
              <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} t={t} />
            </div>

            <div className="flex md:hidden items-center gap-3">
              <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} t={t} />
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
                className={`w-10 h-10 grid place-items-center rounded-full border ${t.borderStrong}`}
              >
                <Icon name={menuOpen ? "close" : "menu"} />
              </button>
            </div>
          </div>

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="md:hidden overflow-hidden"
              >
                <div className={`px-6 py-6 flex flex-col gap-5 border-t ${t.border}`}>
                  {navLinks.map(({ id, label }) => (
                    <a
                      key={id}
                      href={`#${id}`}
                      onClick={() => setMenuOpen(false)}
                      style={DISPLAY}
                      className={`text-2xl ${active === id ? t.accent : ""}`}
                    >
                      {label}
                    </a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>

        {/* ============================= HERO ============================= */}
        <section id="home" className="relative min-h-screen flex items-center px-6 md:px-20 pt-32 pb-24">
          <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
            {/* Blueprint grid */}
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `linear-gradient(${t.grid} 1px, transparent 1px), linear-gradient(90deg, ${t.grid} 1px, transparent 1px)`,
                backgroundSize: "56px 56px",
                maskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, black 20%, transparent 75%)",
                WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, black 20%, transparent 75%)",
              }}
            />
            {/* Slow glowing lights */}
            <motion.div
              animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
              transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-cyan-500/20 blur-[160px]"
            />
            <motion.div
              animate={{ x: [0, -40, 0], y: [0, -25, 0] }}
              transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-48 -right-40 w-[560px] h-[560px] rounded-full bg-blue-600/20 blur-[180px]"
            />
            {/* Scanning line */}
            <motion.div
              animate={{ top: ["8%", "92%", "8%"] }}
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent"
            />
          </div>

          <motion.div
            style={isDesktop ? { y: heroY, opacity: heroOpacity } : undefined}
            className="relative z-10 max-w-7xl mx-auto w-full grid lg:grid-cols-[1.2fr_1fr] gap-16 items-center"
          >
            <motion.div variants={stagger} initial="hidden" animate="show">
              <motion.div
                variants={fadeUp}
                className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-full border text-sm mb-8 ${t.pill}`}
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Based in Dubai, UAE
              </motion.div>

              <motion.h1
                variants={fadeUp}
                style={DISPLAY}
                className="text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight leading-[1.05] mb-6"
              >
                Hi, I'm{" "}
                <span className={`bg-gradient-to-r ${t.gradient} bg-clip-text text-transparent`}>Ali</span>
              </motion.h1>

              <motion.p variants={fadeUp} style={MONO} className={`text-sm md:text-base mb-6 min-h-[1.5rem] ${t.accent}`}>
                {"> "}
                <TypeAnimation
                  sequence={[
                    "DM/DEWA-certified Electrical Engineer",
                    2000,
                    "SIRA-certified Security Systems Engineer",
                    2000,
                    "ELV Systems Specialist",
                    2000,
                    "Electrical & ELV Project Engineer",
                    2000,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                />
              </motion.p>

              <motion.p variants={fadeUp} className={`text-lg leading-relaxed max-w-xl mb-10 ${t.text70}`}>
                Delivering electrical and low-current systems — from power distribution to CCTV, access control and
                structured cabling — across high-end residential and infrastructure projects.
              </motion.p>

              <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
                <a
                  href={myCV}
                  download
                  className={`group inline-flex items-center gap-2 px-7 py-4 rounded-full font-medium transition-all duration-300 ${t.primaryBtn}`}
                >
                  Download CV
                  <Icon name="arrow" className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href="#contact"
                  className={`px-7 py-4 rounded-full border font-medium transition-all duration-300 ${t.ghostBtn}`}
                >
                  Get in touch
                </a>
              </motion.div>
            </motion.div>

            {/* Profile photo with camera-viewfinder frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, ease: EASE, delay: 0.3 }}
              className="relative mx-auto w-full max-w-[380px]"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative"
              >
                <div className="absolute -inset-6 rounded-[40px] bg-gradient-to-br from-cyan-400/25 to-blue-600/10 blur-2xl" />

                <div className={`relative aspect-[4/5] rounded-[28px] overflow-hidden border ${t.borderStrong}`}>
                  <img src={profilePic} alt="Ali Mohamed Rashad" className="w-full h-full object-cover" />

                  <div
                    style={MONO}
                    className="absolute top-4 left-4 flex items-center gap-2 px-2.5 py-1 rounded-md bg-black/50 backdrop-blur text-[10px] tracking-widest text-white"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                    REC · CAM 01
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/90 via-black/40 to-transparent text-white">
                    <p style={DISPLAY} className="text-xl font-semibold">
                      Ali Mohamed Rashad
                    </p>
                    <p className="text-sm text-white/70">Electrical & ELV Engineer</p>
                  </div>
                </div>

                {[
                  "-top-3 -left-3 border-t-2 border-l-2 rounded-tl-xl",
                  "-top-3 -right-3 border-t-2 border-r-2 rounded-tr-xl",
                  "-bottom-3 -left-3 border-b-2 border-l-2 rounded-bl-xl",
                  "-bottom-3 -right-3 border-b-2 border-r-2 rounded-br-xl",
                ].map((pos) => (
                  <span key={pos} className={`absolute w-9 h-9 border-cyan-400 ${pos}`} />
                ))}
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Scroll hint */}
          <motion.a
            href="#about"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6 }}
            style={MONO}
            className={`absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-[10px] tracking-[0.3em] ${t.text50}`}
          >
            <span className={`w-6 h-10 rounded-full border-2 flex justify-center pt-2 ${t.borderStrong}`}>
              <motion.span
                animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1 h-2 rounded-full bg-cyan-400"
              />
            </span>
            SCROLL
          </motion.a>
        </section>

        {/* ============================= STATS ============================ */}
        <section className={`border-y ${t.border}`}>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3"
          >
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                variants={fadeUp}
                className={`px-6 md:px-10 py-10 ${i > 0 ? `border-t sm:border-t-0 sm:border-l ${t.border}` : ""}`}
              >
                <p style={DISPLAY} className="text-4xl md:text-5xl font-semibold tracking-tight">
                  <CountUp to={s.value} />
                  <span className="text-cyan-400">{s.suffix}</span>
                </p>
                <p className={`mt-2 text-sm ${t.text60}`}>
                  {s.label}
                  {s.showCertificates && (
                    <>
                      {" — "}
                      {certificates.map((c, ci) => (
                        <span key={c.name}>
                          {ci > 0 && " · "}
                          {c.file ? (
                            <a
                              href={c.file}
                              target="_blank"
                              rel="noopener noreferrer"
                              title={`View ${c.name} certificate`}
                              className={`inline-flex items-center gap-1 font-medium underline underline-offset-4 decoration-current/40 hover:decoration-current transition ${t.accent}`}
                            >
                              {c.name}
                              <Icon name="arrow" className="w-3 h-3" />
                            </a>
                          ) : (
                            c.name
                          )}
                        </span>
                      ))}
                    </>
                  )}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* ============================= ABOUT ============================ */}
        <section id="about" className={`scroll-mt-20 px-6 md:px-20 py-28 border-b ${t.border}`}>
          <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_1.3fr] gap-14">
            <SectionTitle
              index="01"
              label="About"
              title="Electrical & ELV engineer driven by precision and innovation."
            />

            <div>
              <div className="space-y-5 mb-10">
                {aboutParagraphs.map((text, i) => (
                  <Reveal key={i} delay={i * 0.1}>
                    <p className={`leading-relaxed text-lg ${t.text70}`}>{text}</p>
                  </Reveal>
                ))}
              </div>

              <motion.div
                variants={stagger}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="flex flex-wrap gap-3"
              >
                {highlights.map((h) => (
                  <motion.span
                    key={h}
                    variants={fadeUp}
                    className={`px-4 py-2 rounded-full border text-sm ${t.pill}`}
                  >
                    {h}
                  </motion.span>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* =========================== EXPERIENCE ========================= */}
        <section id="experience" className={`scroll-mt-20 px-6 md:px-20 py-28 border-b ${t.border}`}>
          <div className="max-w-5xl mx-auto">
            <SectionTitle index="02" label="Experience" title="Career journey" />

            <div className="relative">
              <motion.div
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1.4, ease: EASE }}
                style={{ transformOrigin: "top" }}
                className="absolute left-[7px] top-3 bottom-3 w-px bg-gradient-to-b from-cyan-400 via-cyan-400/40 to-transparent"
              />

              <div className="space-y-10">
                {experiences.map((item, i) => (
                  <Reveal key={item.company} delay={i * 0.15} className="relative pl-10 md:pl-14">
                    <span
                      className={`absolute left-0 top-3 w-4 h-4 rounded-full border-2 border-cyan-400 ${t.dot}`}
                    >
                      {item.current && (
                        <span className="absolute inset-[3px] rounded-full bg-cyan-400 animate-pulse" />
                      )}
                    </span>

                    <div
                      className={`p-8 rounded-3xl border transition-all duration-500 hover:border-cyan-400/50 ${t.card}`}
                    >
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-5">
                        <div>
                          <h3 style={DISPLAY} className="text-2xl font-semibold">
                            {item.role}
                          </h3>
                          <p className={`mt-1 ${t.text60}`}>{item.company}</p>
                        </div>
                        <span
                          style={MONO}
                          className={`text-xs tracking-wider px-3 py-1.5 rounded-full border self-start ${t.pill}`}
                        >
                          {item.year}
                        </span>
                      </div>
                      <p className={`leading-relaxed ${t.text70}`}>{item.description}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============================= SKILLS =========================== */}
        <section id="skills" className={`scroll-mt-20 px-6 md:px-20 py-28 border-b ${t.border}`}>
          <div className="max-w-6xl mx-auto">
            <SectionTitle
              index="03"
              label="Skills"
              title="Technical expertise"
              intro="Hands-on capability across the full lifecycle — design, installation, testing, commissioning and handover."
            />

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
              className="grid sm:grid-cols-2 gap-6"
            >
              {skillGroups.map((group) => (
                <motion.div
                  key={group.title}
                  variants={fadeUp}
                  whileHover={{ y: -4 }}
                  className={`group p-8 rounded-3xl border transition-colors duration-500 hover:border-cyan-400/50 ${t.card}`}
                >
                  <div className="flex items-center gap-4 mb-6">
                    <span className="w-11 h-11 grid place-items-center rounded-2xl bg-cyan-400/10 text-cyan-400 transition-transform duration-500 group-hover:scale-110">
                      <Icon name={group.icon} />
                    </span>
                    <h3 style={DISPLAY} className="text-xl font-semibold">
                      {group.title}
                    </h3>
                  </div>
                  <ul className="space-y-3">
                    {group.items.map((item) => (
                      <li key={item} className={`flex items-center gap-3 ${t.text70}`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ============================ PROJECTS ========================== */}
        <section id="projects" className={`scroll-mt-20 px-6 md:px-20 py-28 border-b ${t.border}`}>
          <div className="max-w-7xl mx-auto">
            <SectionTitle
              index="04"
              label="Projects"
              title="Completed projects"
              intro="Recently completed projects delivered as the responsible Project Engineer across electrical and ELV systems."
            />

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.1 }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {projects.map((project, i) => (
                <motion.article
                  key={project.title}
                  variants={fadeUp}
                  whileHover={{ y: -6 }}
                  className={`group relative overflow-hidden rounded-3xl border h-[360px] transition-shadow duration-500 hover:shadow-[0_20px_60px_-15px_rgba(34,211,238,0.35)] ${t.border}`}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10" />

                  <div className="absolute top-5 left-5 right-5 flex justify-between items-center text-white">
                    <span style={MONO} className="text-xs tracking-widest text-white/70">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="w-10 h-10 grid place-items-center rounded-full bg-white/10 backdrop-blur border border-white/20 opacity-0 -translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                      <Icon name="arrow" className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-7 text-white">
                    <p style={MONO} className="text-[11px] uppercase tracking-[0.2em] text-cyan-300 mb-2">
                      {project.category}
                    </p>
                    <h3 style={DISPLAY} className="text-2xl font-semibold">
                      {project.title}
                    </h3>
                    <span className="block h-px mt-4 w-0 bg-cyan-400 transition-all duration-700 group-hover:w-full" />
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ============================ EXPERTISE ========================= */}
        <section id="expertise" className={`scroll-mt-20 px-6 md:px-20 py-28 border-b ${t.border}`}>
          <div className="max-w-7xl mx-auto">
            <SectionTitle
              index="05"
              label="Engineering Expertise"
              title="Specialized electrical & ELV systems"
              intro="Comprehensive expertise across electrical infrastructure, low-current systems, security solutions, and smart building technologies."
            />

            <Reveal>
              <div className={`relative overflow-hidden rounded-[32px] border ${t.border}`}>
                <motion.img
                  src={expertiseImg}
                  alt="Electrical and ELV systems expertise"
                  loading="lazy"
                  initial={{ scale: 1.15 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.8, ease: EASE }}
                  className="w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>
            </Reveal>
          </div>
        </section>

        {/* ============================= CONTACT ========================== */}
        <section id="contact" className="scroll-mt-20 px-6 md:px-20 py-28">
          <Reveal className="max-w-5xl mx-auto">
            <div className={`relative overflow-hidden rounded-[40px] border px-8 py-20 md:px-16 text-center ${t.card}`}>
              <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-cyan-400/20 blur-[120px] pointer-events-none" />

              <div className="relative">
                <Label>06 / Contact</Label>
                <h2 style={DISPLAY} className="text-4xl md:text-6xl font-semibold tracking-tight leading-tight mb-6">
                  Let’s build something{" "}
                  <span className={`bg-gradient-to-r ${t.gradient} bg-clip-text text-transparent`}>exceptional.</span>
                </h2>
                <p className={`text-lg max-w-2xl mx-auto mb-12 ${t.text70}`}>
                  Focused on precision, system integration, and high-performance electrical and ELV infrastructure
                  projects.
                </p>

                <div className="flex flex-wrap justify-center gap-4">
                  <a
                    href={`mailto:${EMAIL}`}
                    className={`px-7 py-4 rounded-full font-medium transition-all duration-300 ${t.primaryBtn}`}
                  >
                    Email Me
                  </a>
                  <a
                    href={WHATSAPP}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`px-7 py-4 rounded-full border font-medium transition-all duration-300 ${t.ghostBtn}`}
                  >
                    WhatsApp
                  </a>
                  <a
                    href={LINKEDIN}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`px-7 py-4 rounded-full border font-medium transition-all duration-300 ${t.ghostBtn}`}
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ============================= FOOTER =========================== */}
        <footer className={`border-t py-10 ${t.border}`}>
          <div className="max-w-7xl mx-auto px-6 md:px-20 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <p style={DISPLAY} className="font-semibold text-lg">
                Ali Mohamed Rashad<span className="text-cyan-400">.</span>
              </p>
              <p className={`text-sm ${t.text50}`}>Electrical & ELV Engineer · Dubai, UAE</p>
            </div>

            <div className={`flex items-center gap-6 text-sm ${t.text70}`}>
              <a href={`mailto:${EMAIL}`} className="hover:text-cyan-400 transition">
                Email
              </a>
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition">
                LinkedIn
              </a>
              <a href={`tel:${PHONE}`} className="hover:text-cyan-400 transition">
                Call
              </a>
              <a
                href="#home"
                aria-label="Back to top"
                className={`w-10 h-10 grid place-items-center rounded-full border transition hover:border-cyan-400 hover:text-cyan-400 ${t.borderStrong}`}
              >
                <Icon name="arrow" className="w-4 h-4 -rotate-45" />
              </a>
            </div>
          </div>

          <p className={`text-center text-xs mt-8 ${t.text40}`}>
            © {new Date().getFullYear()} Ali Mohamed Rashad. All rights reserved.
          </p>
        </footer>
      </div>
    </MotionConfig>
  );
}

function ThemeToggle({ darkMode, setDarkMode, t }) {
  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      aria-label="Toggle light and dark mode"
      className={`w-10 h-10 grid place-items-center rounded-full border transition hover:border-cyan-400 hover:text-cyan-400 ${t.borderStrong}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={darkMode ? "sun" : "moon"}
          initial={{ rotate: -90, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          exit={{ rotate: 90, opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <Icon name={darkMode ? "sun" : "moon"} className="w-[18px] h-[18px]" />
        </motion.span>
      </AnimatePresence>
    </button>
  );
}