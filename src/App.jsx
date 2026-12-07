import { TypeAnimation } from "react-type-animation";
import { useState } from "react";
import { motion, useScroll } from "framer-motion";
import expertiseImg from "./assets/ex.png";
import westwoodImg from "./assets/westwood_by_imtiaz_1.jpg";
import ellingtonImg from "./assets/ellington.png";
import pearlImg from "./assets/pearl.jpg";
import terrazzoImg from "./assets/Terrazzo-Residences-by-Taraf.jpg";
import westwoodMainImg from "./assets/westwood.png";
import westwoodGrandeImg from "./assets/westwood-grande-by-imtiaz_mX7N7_xl.jpg";
import myCV from "./assets/Ali_Mohamed_Rashad_Resume.pdf";
import profilePic from "./assets/Rashad_Photo.JPG";

// Order matches the order of the sections on the page
const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

const skills = [
  "Leadership",
  "Electrical Engineering",
  "ELV Systems",
  "CCTV Systems",
  "Access Control",
  "Structured Cabling",
  "Power Distribution",
  "AutoCAD",
  "Testing & Commissioning",
  "Creative Strategy",
  "Project Management",
];

const technicalSkills = [
  { name: "Electrical Engineering", level: 95 },
  { name: "ELV Systems", level: 95 },
  { name: "CCTV Systems", level: 90 },
  { name: "Access Control", level: 88 },
  { name: "Structured Cabling", level: 92 },
  { name: "AutoCAD", level: 90 },
];

const experiences = [
  {
    role: "Electrical & Low Current Engineer",
    company: "Dove Contracting LLC",
    year: "2023 — Present",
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
  { title: "Westwood Grande I", category: "CCTV & Access Control Systems", image: westwoodMainImg },
  { title: "Westwood Grande II", category: "CCTV & Access Control Systems", image: westwoodGrandeImg },
  { title: "Westwood By Imtiaz", category: "Smart Security Systems", image: westwoodImg },
];

const aboutParagraphs = [
  "DM/DEWA-certified Electrical Engineer and SIRA-certified Security Systems Engineer passionate about delivering innovative, future-ready electrical and ELV solutions across complex construction and infrastructure projects.",
  "With extensive hands-on experience spanning underground works, installation, testing, commissioning, and final project handover, I specialize in the seamless integration of advanced electrical and low-current systems including power distribution, lighting, CCTV, access control, intercom systems, structured cabling, BGM, and enterprise networking solutions.",
  "Driven by precision, performance, and technical excellence, I am recognized for leading multidisciplinary teams, optimizing system performance, and delivering high-quality engineering solutions that combine reliability, efficiency, and modern technology standards.",
];

const linkClass =
  "relative hover:text-cyan-400 transition duration-300 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-cyan-400 after:transition-all after:duration-300 hover:after:w-full";

export default function ModernCVWebsite() {
  const [darkMode, setDarkMode] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();

  // Theme-aware classes so Light mode stays readable everywhere
  const t = darkMode
    ? {
        page: "bg-black text-white",
        nav: "bg-black/70 border-white/10",
        text70: "text-white/70",
        text60: "text-white/60",
        text50: "text-white/50",
        text40: "text-white/40",
        border: "border-white/10",
        card: "bg-white/5 border-white/10 hover:bg-white/[0.07]",
        chip: "bg-white/5 border-white/10 hover:bg-white/10",
        track: "bg-white/10",
        primaryBtn: "bg-white text-black",
        ghostBtn: "border-white/20 hover:bg-white/10",
      }
    : {
        page: "bg-white text-black",
        nav: "bg-white/80 border-black/10",
        text70: "text-black/70",
        text60: "text-black/60",
        text50: "text-black/50",
        text40: "text-black/40",
        border: "border-black/10",
        card: "bg-black/[0.03] border-black/10 hover:bg-black/[0.06]",
        chip: "bg-black/[0.03] border-black/10 hover:bg-black/10",
        track: "bg-black/10",
        primaryBtn: "bg-black text-white",
        ghostBtn: "border-black/20 hover:bg-black/5",
      };

  const themeButton = (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="px-4 py-2 rounded-xl border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition"
    >
      {darkMode ? "☀️ Light" : "🌙 Dark"}
    </button>
  );

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-cyan-400 z-[9999]"
        style={{ scaleX: scrollYProgress, transformOrigin: "0%" }}
      />

      <div className={`min-h-screen font-sans overflow-hidden transition-all duration-500 ${t.page}`}>
        {/* Navbar */}
        <nav className={`fixed top-0 left-0 w-full z-50 backdrop-blur-md border-b transition-all duration-500 ${t.nav}`}>
          <div className="max-w-7xl mx-auto px-6 md:px-8 py-4 flex justify-between items-center">
            <h1 className="font-bold text-xl">Ali's Portfolio</h1>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-8 text-sm">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} className={linkClass}>
                  {link.label}
                </a>
              ))}
              {themeButton}
            </div>

            {/* Mobile controls */}
            <div className="flex md:hidden items-center gap-3">
              {themeButton}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
                className={`px-3 py-2 rounded-xl border text-lg leading-none ${t.ghostBtn}`}
              >
                {menuOpen ? "✕" : "☰"}
              </button>
            </div>
          </div>

          {/* Mobile menu */}
          {menuOpen && (
            <div className={`md:hidden border-t px-6 py-4 flex flex-col gap-4 text-sm ${t.border}`}>
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="hover:text-cyan-400 transition"
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </nav>

        {/* Hero Section */}
        <motion.section
          id="home"
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className={`relative scroll-mt-20 px-6 md:px-20 pt-32 pb-24 border-b ${t.border}`}
        >
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[-150px] left-[-150px] w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[180px]"
            />
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-[-200px] right-[-150px] w-[550px] h-[550px] bg-cyan-400/20 rounded-full blur-[200px]"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent" />
            <div className="absolute top-[20%] left-[15%] w-3 h-3 bg-cyan-400 rounded-full animate-ping opacity-70" />
            <div className="absolute top-[40%] right-[20%] w-2 h-2 bg-blue-400 rounded-full animate-pulse opacity-60" />
            <div className="absolute bottom-[25%] left-[30%] w-4 h-4 bg-cyan-200 rounded-full animate-bounce opacity-40" />
            <div className="absolute top-[60%] right-[35%] w-2 h-2 bg-cyan-300 rounded-full animate-ping opacity-50" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <p className={`uppercase tracking-[0.3em] text-sm mb-6 ${t.text60}`}>Personal Portfolio</p>

              <h1 className="text-5xl md:text-7xl font-black leading-tight mb-8">
                Hi, I'm{" "}
                <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-cyan-500 bg-clip-text text-transparent">
                  Ali
                </span>
              </h1>

              <p className={`text-lg leading-relaxed max-w-xl mb-10 min-h-[3.5rem] ${t.text70}`}>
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
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href={myCV}
                  download
                  className={`px-7 py-4 rounded-2xl font-semibold hover:scale-105 transition-all duration-300 ${t.primaryBtn}`}
                >
                  DOWNLOAD CV
                </a>
                <a
                  href="tel:+971505023439"
                  className={`px-7 py-4 rounded-2xl border transition-all duration-300 ${t.ghostBtn}`}
                >
                  CONTACT ME
                </a>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end">
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-full max-w-[360px] h-[450px] rounded-[40px] overflow-hidden border border-white/20 bg-gradient-to-br from-white/15 to-white/5 shadow-[0_0_60px_rgba(6,182,212,0.15)] backdrop-blur-2xl"
              >
                <img
                  src={profilePic}
                  alt="Ali Mohamed Rashad"
                  className="w-full h-full object-cover transition duration-1000 hover:scale-110"
                />
                {/* Text sits on a dark gradient, so it stays white in both modes */}
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent text-white">
                  <h2 className="text-2xl font-bold">Ali Mohamed Rashad</h2>
                  <p className="text-white/70">Electrical & ELV Engineer</p>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* About Section */}
        <motion.section
          id="about"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className={`scroll-mt-20 px-6 md:px-20 py-24 border-b ${t.border}`}
        >
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-14">
            <div>
              <p className={`uppercase tracking-[0.25em] text-sm mb-5 ${t.text50}`}>About Me</p>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
                ELECTRICAL & ELV ENGINEER DRIVEN BY PRECISION AND INNOVATION.
              </h2>
            </div>

            <div>
              <div className="space-y-5 mb-8">
                {aboutParagraphs.map((text, i) => (
                  <p key={i} className={`leading-relaxed text-lg ${t.text70}`}>
                    {text}
                  </p>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <span key={skill} className={`px-5 py-3 rounded-full border text-sm transition ${t.chip}`}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        {/* Experience */}
        <motion.section
          id="experience"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className={`scroll-mt-20 px-6 md:px-20 py-24 border-b ${t.border}`}
        >
          <div className="max-w-6xl mx-auto">
            <p className={`uppercase tracking-[0.25em] text-sm mb-5 ${t.text50}`}>Experience</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-14">Career Journey</h2>

            <div className="space-y-8">
              {experiences.map((item) => (
                <div
                  key={item.company}
                  className={`p-8 rounded-3xl border transition-all duration-300 ${t.card}`}
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">
                    <div>
                      <h3 className="text-2xl font-bold">{item.role}</h3>
                      <p className={t.text60}>{item.company}</p>
                    </div>
                    <span className={t.text50}>{item.year}</span>
                  </div>
                  <p className={`leading-relaxed ${t.text70}`}>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Skills */}
        <motion.section
          id="skills"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className={`scroll-mt-20 px-6 md:px-20 py-24 border-b ${t.border}`}
        >
          <div className="max-w-6xl mx-auto">
            <p className={`uppercase tracking-[0.25em] text-sm mb-5 ${t.text50}`}>Skills</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-12">TECHNICAL EXPERTISE</h2>

            <div className="space-y-6">
              {technicalSkills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2">
                    <span>{skill.name}</span>
                    <span className={t.text60}>{skill.level}%</span>
                  </div>
                  <div className={`w-full rounded-full h-3 ${t.track}`}>
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1.2 }}
                      viewport={{ once: true }}
                      className="bg-cyan-400 h-3 rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Projects */}
        <section id="projects" className={`scroll-mt-20 px-6 md:px-20 py-24 border-b ${t.border}`}>
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
              <div>
                <p className={`uppercase tracking-[0.25em] text-sm mb-5 ${t.text50}`}>Projects</p>
                <h2 className="text-4xl md:text-5xl font-bold">COMPLETED PROJECTS</h2>
              </div>
              <p className={`max-w-md ${t.text60}`}>
                Latest completed projects delivered as a responsible Project Engineer across electrical and ELV
                systems.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project) => (
                <motion.div
                  key={project.title}
                  whileHover={{ y: -15, scale: 1.05, rotateX: 4 }}
                  transition={{ duration: 0.4 }}
                  style={{ transformStyle: "preserve-3d" }}
                  className={`group relative overflow-hidden rounded-[32px] border h-[320px] hover:shadow-[0_0_40px_rgba(34,211,238,0.25)] transition-all duration-500 ${t.border}`}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  {/* Dark gradient keeps titles readable on bright photos */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition" />

                  <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                    <p className="text-sm text-white/70 mb-2">{project.category}</p>
                    <h3 className="text-2xl font-bold transition duration-300 group-hover:text-cyan-300">
                      {project.title}
                    </h3>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Engineering Expertise */}
        <motion.section
          id="expertise"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className={`scroll-mt-20 px-6 md:px-20 py-24 border-b ${t.border}`}
        >
          <div className="max-w-7xl mx-auto">
            <div className="mb-14">
              <p className={`uppercase tracking-[0.25em] text-sm mb-5 ${t.text50}`}>Engineering Expertise</p>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Specialized Electrical & ELV Systems</h2>
              <p className={`max-w-3xl text-lg ${t.text60}`}>
                Comprehensive expertise across electrical infrastructure, low-current systems, security solutions,
                and smart building technologies.
              </p>
            </div>

            <div className={`group relative overflow-hidden rounded-[40px] border ${t.border}`}>
              <img
                src={expertiseImg}
                alt="Electrical and ELV systems expertise"
                loading="lazy"
                className="w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-80" />
            </div>
          </div>
        </motion.section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-20 px-6 md:px-20 py-24">
          <div className="max-w-5xl mx-auto text-center">
            <p className={`uppercase tracking-[0.25em] text-sm mb-5 ${t.text50}`}>Contact</p>
            <h2 className="text-4xl md:text-6xl font-black leading-tight mb-8">Let’s build something exceptional.</h2>
            <p className={`text-lg max-w-2xl mx-auto mb-12 ${t.text70}`}>
              Focused on precision, system integration, and high-performance electrical and ELV infrastructure
              projects.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="mailto:itsraashad@gmail.com"
                className={`px-7 py-4 rounded-2xl font-semibold hover:scale-105 transition-all duration-300 ${t.primaryBtn}`}
              >
                Email Me
              </a>
              <a
                href="https://www.linkedin.com/in/itsraashad"
                target="_blank"
                rel="noopener noreferrer"
                className={`px-7 py-4 rounded-2xl border transition-all duration-300 ${t.ghostBtn}`}
              >
                LinkedIn
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className={`border-t py-8 mt-20 ${t.border}`}>
          <div className="max-w-7xl mx-auto px-6 md:px-20 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <h3 className="font-bold text-lg">Ali Mohamed Rashad</h3>
              <p className={`text-sm ${t.text50}`}>Electrical & ELV Engineer</p>
            </div>

            <div className={`flex gap-6 text-sm ${t.text70}`}>
              <a href="mailto:itsraashad@gmail.com" className="hover:text-cyan-400 transition">
                Email
              </a>
              <a
                href="https://www.linkedin.com/in/itsraashad"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cyan-400 transition"
              >
                LinkedIn
              </a>
              <a href="tel:+971505023439" className="hover:text-cyan-400 transition">
                Call
              </a>
            </div>
          </div>

          <div className={`text-center text-sm mt-6 ${t.text40}`}>
            © {new Date().getFullYear()} Ali Mohamed Rashad. All Rights Reserved.
          </div>
        </footer>
      </div>
    </>
  );
}