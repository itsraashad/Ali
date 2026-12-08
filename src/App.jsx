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
import siraCertificate from "./assets/sira-certificate.pdf";
import profilePic from "./assets/Rashad_Photo.JPG";

/* ================================================================== */
/*  SETTINGS                                                          */
/* ================================================================== */

const EMAIL = "itsraashad@gmail.com";
const PHONE = "+971509438917";
const WHATSAPP = "https://wa.me/971509438917";
const LINKEDIN = "https://www.linkedin.com/in/itsraashad";

// CONTACT FORM
// Messages are sent to EMAIL (above) by FormSubmit — free, no account needed.
// IMPORTANT: the first time someone sends a message, FormSubmit emails you an "Activate Form" link.
// Click it once, and from then on every message arrives in your inbox.
// (Optional) If you prefer Web3Forms, paste your Access Key here and it will be used instead.
const WEB3FORMS_KEY = "66874603-599c-4bba-85d8-a890fbcc9038";

// CERTIFICATES (PDF files in src/assets)
const certificateFiles = {
  dmDewa: dmDewaCertificate,
  sira: siraCertificate,
};

// PROJECTS — details shown in the pop-up. Check the developer and scope, and add real numbers in "facts".
// Example fact:  { value: "180", en: "CCTV cameras", ar: "كاميرا مراقبة" }
const projects = [
  { title: "Ellington Beach House", image: ellingtonImg, developer: "Ellington Properties", type: "electrical", year: "", facts: [] },
  { title: "Pearl House III By Imtiaz", image: pearlImg, developer: "Imtiaz Developments", type: "electrical", year: "", facts: [] },
  { title: "Terrazzo Residences", image: terrazzoImg, developer: "Taraf", type: "electrical", year: "", facts: [] },
  { title: "Westwood Grande I", image: westwoodMainImg, developer: "Imtiaz Developments", type: "security", year: "", facts: [] },
  { title: "Westwood Grande II", image: westwoodGrandeImg, developer: "Imtiaz Developments", type: "security", year: "", facts: [] },
  { title: "Westwood By Imtiaz", image: westwoodImg, developer: "Imtiaz Developments", type: "smart", year: "", facts: [] },
];

// EDUCATION — the section appears automatically once you add at least one item (in BOTH en and ar below).
// Example:
//   { degree: "B.Sc. Electrical Engineering", school: "University name", year: "2018 — 2022", details: "Graduated with ..." }

/* ================================================================== */
/*  TEXT — English & Arabic                                           */
/* ================================================================== */

const T = {
  en: {
    dir: "ltr",
    switchTo: "عربي",
    logo: "Ali's Portfolio",
    nav: { home: "Home", about: "About", experience: "Experience", skills: "Skills", projects: "Projects", contact: "Contact" },
    tools: "Tools",
    hero: {
      based: "Based in Dubai, UAE",
      hi: "Hi, I'm",
      name: "Ali",
      typing: [
        "DM/DEWA-certified Electrical Engineer",
        "SIRA-certified Security Systems Engineer",
        "ELV Systems Specialist",
        "Electrical & ELV Project Engineer",
      ],
      text: "I'm Ali Mohamed Rashad, an Electrical & ELV Engineer in Dubai, delivering electrical and low-current systems — from power distribution to CCTV, access control and structured cabling — across high-end residential and infrastructure projects.",
      cv: "Download CV",
      contact: "Get in touch",
      photoName: "Ali Mohamed Rashad",
      photoRole: "Electrical & ELV Engineer",
      scroll: "SCROLL",
    },
    stats: [
      { value: 4, suffix: "+", label: "Years of experience" },
      { value: 6, suffix: "", label: "Major projects delivered" },
      { value: 2, suffix: "", label: "Authority certifications", showCertificates: true },
    ],
    certificates: [
      { key: "dmDewa", name: "DM/DEWA" },
      { key: "sira", name: "SIRA" },
    ],
    viewCertificate: "View certificate",
    about: {
      label: "About",
      title: "Electrical & ELV engineer driven by precision and innovation.",
      paragraphs: [
        "DM/DEWA-certified Electrical Engineer and SIRA-certified Security Systems Engineer passionate about delivering innovative, future-ready electrical and ELV solutions across complex construction and infrastructure projects.",
        "With extensive hands-on experience spanning underground works, installation, testing, commissioning, and final project handover, I specialize in the seamless integration of advanced electrical and low-current systems including power distribution, lighting, CCTV, access control, intercom systems, structured cabling, BGM, and enterprise networking solutions.",
        "Driven by precision, performance, and technical excellence, I am recognized for leading multidisciplinary teams, optimizing system performance, and delivering high-quality engineering solutions that combine reliability, efficiency, and modern technology standards.",
      ],
      highlights: ["Leadership", "Testing & Commissioning", "Project Management", "Creative Strategy"],
    },
    services: {
      label: "Services",
      title: "What I do",
      intro: "End-to-end delivery of electrical and low-current systems — from first drawing to final handover.",
      items: [
        { icon: "bolt", title: "Electrical Installations", text: "Power distribution, lighting and LV systems installed and tested to DEWA standards." },
        { icon: "camera", title: "CCTV & Surveillance", text: "IP camera systems, recording and full site coverage for residential and commercial buildings." },
        { icon: "lock", title: "Access Control & Intercom", text: "Door access, readers, locks and video intercom integrated into one security system." },
        { icon: "network", title: "Structured Cabling & Networks", text: "Copper and fiber cabling, racks and network infrastructure built for reliability." },
        { icon: "gauge", title: "Testing & Commissioning", text: "System testing, commissioning and documentation for authority approval and handover." },
        { icon: "users", title: "Project Coordination", text: "MEP coordination, site supervision and subcontractor management from start to finish." },
      ],
    },
    certs: {
      label: "Certifications",
      title: "Licensed & certified",
      intro: "Authority approvals that allow me to design, supervise and sign off electrical and security works in Dubai.",
      verified: "Authority certified",
      view: "View certificate",
      onRequest: "Available on request",
      items: [
        {
          key: "dmDewa",
          name: "DM/DEWA",
          title: "Engineering Practice Certificate",
          detail: "Electrical Fitting Contracting",
          issuer: "Dubai Municipality · Building Permits Department",
          year: "2025",
        },
        {
          key: "sira",
          name: "SIRA",
          title: "Security Systems Engineer",
          detail: "Security Professionals Training · Aman Security Training",
          issuer: "Security Industry Regulatory Agency · Dubai · City & Guilds accredited",
          year: "April 2026",
        },
      ],
    },
    experience: {
      label: "Experience",
      title: "Career journey",
      items: [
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
      ],
    },
    education: {
      label: "Education",
      title: "Education",
      items: [],
    },
    skills: {
      label: "Skills",
      title: "Technical expertise",
      intro: "Hands-on capability across the full lifecycle — design, installation, testing, commissioning and handover.",
      groups: [
        { title: "Electrical Systems", icon: "bolt", items: ["Power Distribution", "Lighting Systems", "DEWA Compliance", "Underground Works"] },
        { title: "ELV & Security", icon: "shield", items: ["CCTV Systems", "Access Control", "Intercom Systems", "BGM"] },
        { title: "Networks & Cabling", icon: "network", items: ["Structured Cabling", "Enterprise Networking", "System Integration"] },
        { title: "Design & Delivery", icon: "pen", items: ["AutoCAD", "Testing & Commissioning", "Project Management", "Team Leadership"] },
      ],
    },
    projects: {
      label: "Projects",
      title: "Completed projects",
      intro: "Recently completed projects delivered as the responsible Project Engineer across electrical and ELV systems. Click a project for details.",
      view: "View details",
      developer: "Developer",
      role: "My role",
      roleValue: "Project Engineer — Electrical & ELV",
      year: "Year",
      scope: "Scope of work",
      close: "Close",
      types: {
        electrical: {
          category: "Electrical & ELV Systems",
          scope: ["Power distribution & lighting", "CCTV & access control", "Structured cabling & networking", "Testing, commissioning & handover"],
        },
        security: {
          category: "CCTV & Access Control",
          scope: ["CCTV system installation", "Access control integration", "Security network cabling", "Testing & commissioning"],
        },
        smart: {
          category: "Smart Security Systems",
          scope: ["Integrated CCTV & access control", "Intercom systems", "Security network infrastructure", "Testing & commissioning"],
        },
      },
    },
    expertise: {
      label: "Engineering Expertise",
      title: "Specialized electrical & ELV systems",
      intro: "Comprehensive expertise across electrical infrastructure, low-current systems, security solutions, and smart building technologies.",
    },
    contact: {
      label: "Contact",
      title: "Let’s build something",
      highlight: "exceptional.",
      text: "Focused on precision, system integration, and high-performance electrical and ELV infrastructure projects.",
      direct: "Or reach me directly",
      email: "Email",
      whatsapp: "WhatsApp",
      linkedin: "LinkedIn",
      form: {
        name: "Your name",
        email: "Your email",
        message: "Your message",
        send: "Send message",
        sending: "Sending…",
        success: "Thank you! Your message was sent — I’ll get back to you soon.",
        error: "Something went wrong. Please try again or email me directly.",
        subject: "New message from alirashad.com",
      },
    },
    footer: {
      role: "Electrical & ELV Engineer · Dubai, UAE",
      email: "Email",
      linkedin: "LinkedIn",
      call: "Call",
      rights: "All rights reserved.",
      name: "Ali Mohamed Rashad",
    },
  },

  ar: {
    dir: "rtl",
    switchTo: "EN",
    logo: "ملف علي المهني",
    nav: { home: "الرئيسية", about: "نبذة", experience: "الخبرات", skills: "المهارات", projects: "المشاريع", contact: "تواصل" },
    tools: "الأدوات",
    hero: {
      based: "مقيم في دبي، الإمارات",
      hi: "مرحباً، أنا",
      name: "علي",
      typing: [
        "مهندس كهرباء معتمد من DM/DEWA",
        "مهندس أنظمة أمنية معتمد من SIRA",
        "مهندس كهرباء وتيار منخفض",
        "متخصص في أنظمة التيار المنخفض ELV",
      ],
      text: "أنا علي محمد رشاد، مهندس كهرباء وتيار منخفض في دبي، أنفّذ أنظمة الكهرباء والتيار المنخفض — من توزيع الطاقة إلى كاميرات المراقبة والتحكم في الدخول والكابلات الهيكلية — في المشاريع السكنية الفاخرة ومشاريع البنية التحتية.",
      cv: "تحميل السيرة الذاتية",
      contact: "تواصل معي",
      photoName: "علي محمد رشاد",
      photoRole: "مهندس كهرباء وأنظمة التيار الخفيف",
      scroll: "مرّر",
    },
    stats: [
      { value: 4, suffix: "+", label: "سنوات من الخبرة" },
      { value: 6, suffix: "", label: "مشاريع رئيسية منفّذة" },
      { value: 2, suffix: "", label: "شهادات اعتماد رسمية", showCertificates: true },
    ],
    certificates: [
      { key: "dmDewa", name: "DM/DEWA" },
      { key: "sira", name: "SIRA" },
    ],
    viewCertificate: "عرض الشهادة",
    about: {
      label: "نبذة",
      title: "مهندس كهرباء وأنظمة التيار الخفيف يقوده الإتقان والابتكار.",
      paragraphs: [
        "مهندس كهرباء معتمد من بلدية دبي وهيئة كهرباء ومياه دبي (DM/DEWA)، ومهندس أنظمة أمنية معتمد من SIRA، شغوف بتقديم حلول كهربائية وأنظمة تيار منخفض مبتكرة وجاهزة للمستقبل في مشاريع الإنشاءات والبنية التحتية المعقدة.",
        "بخبرة عملية واسعة تشمل الأعمال تحت الأرض والتركيب والاختبار والتشغيل والتسليم النهائي للمشاريع، أتخصص في الدمج المتكامل لأنظمة الكهرباء والتيار المنخفض المتقدمة، بما في ذلك توزيع الطاقة والإنارة وكاميرات المراقبة والتحكم في الدخول وأنظمة الإنتركم والكابلات الهيكلية وأنظمة الموسيقى الخلفية (BGM) وحلول الشبكات للمؤسسات.",
        "مدفوعاً بالدقة والأداء والتميّز التقني، أُعرف بقيادة الفرق متعددة التخصصات، وتحسين أداء الأنظمة، وتقديم حلول هندسية عالية الجودة تجمع بين الموثوقية والكفاءة ومعايير التكنولوجيا الحديثة.",
      ],
      highlights: ["القيادة", "الاختبار والتشغيل", "إدارة المشاريع", "التفكير الإبداعي"],
    },
    services: {
      label: "الخدمات",
      title: "ماذا أقدّم",
      intro: "تنفيذ متكامل لأنظمة الكهرباء والتيار الخفيف — من أول مخطط حتى التسليم النهائي.",
      items: [
        { icon: "bolt", title: "التمديدات الكهربائية", text: "توزيع الطاقة والإنارة وأنظمة الجهد المنخفض، مركّبة ومختبرة وفق معايير هيئة كهرباء ومياه دبي." },
        { icon: "camera", title: "كاميرات المراقبة", text: "أنظمة كاميرات IP والتسجيل وتغطية كاملة للمباني السكنية والتجارية." },
        { icon: "lock", title: "التحكم في الدخول والإنتركم", text: "أنظمة دخول الأبواب والقارئات والأقفال والإنتركم المرئي ضمن نظام أمني واحد متكامل." },
        { icon: "network", title: "الكابلات الهيكلية والشبكات", text: "كابلات نحاسية وألياف ضوئية وخزائن شبكات وبنية تحتية موثوقة." },
        { icon: "gauge", title: "الاختبار والتشغيل", text: "اختبار الأنظمة وتشغيلها وإعداد المستندات لاعتماد الجهات الرسمية والتسليم." },
        { icon: "users", title: "تنسيق المشاريع", text: "تنسيق أعمال MEP والإشراف على الموقع وإدارة المقاولين من البداية حتى النهاية." },
      ],
    },
    certs: {
      label: "الشهادات",
      title: "مرخّص ومعتمد",
      intro: "اعتمادات رسمية تؤهلني لتصميم أعمال الكهرباء والأنظمة الأمنية والإشراف عليها واعتمادها في دبي.",
      verified: "معتمد رسمياً",
      view: "عرض الشهادة",
      onRequest: "متاحة عند الطلب",
      items: [
        {
          key: "dmDewa",
          name: "DM/DEWA",
          title: "شهادة سجل مزاولة المهن الهندسية",
          detail: "أعمال التمديدات الكهربائية",
          issuer: "بلدية دبي · إدارة ترخيص البناء",
          year: "2025",
        },
        {
          key: "sira",
          name: "SIRA",
          title: "مهندس أنظمة أمنية",
          detail: "دورة تدريب المهنيين الأمنيين · أمان للتدريب الأمني",
          issuer: "مؤسسة تنظيم الصناعة الأمنية · دبي · معتمدة من City & Guilds",
          year: "أبريل 2026",
        },
      ],
    },
    experience: {
      label: "الخبرات",
      title: "المسيرة المهنية",
      items: [
        {
          role: "مهندس كهرباء وأنظمة التيار الخفيف",
          company: "Dove Contracting LLC",
          year: "2023 — حتى الآن",
          current: true,
          description:
            "أقود تنفيذ أنظمة الكهرباء والتيار المنخفض في المشاريع السكنية الفاخرة ومشاريع البنية التحتية، بما يشمل كاميرات المراقبة والتحكم في الدخول والكابلات الهيكلية والإنارة وأنظمة الطاقة، مع ضمان الالتزام بمعايير هيئة كهرباء ومياه دبي والمعايير الصناعية.",
        },
        {
          role: "مهندس كهرباء متدرّب",
          company: "Noor Al Baheya Electromechanical Works",
          year: "2022 — 2023",
          description:
            "عملت على تصميم وتركيب واختبار وتنسيق أنظمة الكهرباء والتيار المنخفض في مشاريع MEP متعددة التخصصات، بما في ذلك التكامل مع أنظمة مكافحة الحريق والتكييف والسباكة.",
        },
      ],
    },
    education: {
      label: "التعليم",
      title: "التعليم",
      items: [],
    },
    skills: {
      label: "المهارات",
      title: "الخبرات التقنية",
      intro: "قدرات عملية تغطي دورة المشروع بالكامل — التصميم والتركيب والاختبار والتشغيل والتسليم.",
      groups: [
        { title: "الأنظمة الكهربائية", icon: "bolt", items: ["توزيع الطاقة", "أنظمة الإنارة", "الالتزام بمعايير DEWA", "الأعمال تحت الأرض"] },
        { title: "التيار المنخفض والأنظمة الأمنية", icon: "shield", items: ["كاميرات المراقبة CCTV", "التحكم في الدخول", "أنظمة الإنتركم", "أنظمة الموسيقى الخلفية BGM"] },
        { title: "الشبكات والكابلات", icon: "network", items: ["الكابلات الهيكلية", "شبكات المؤسسات", "تكامل الأنظمة"] },
        { title: "التصميم والتنفيذ", icon: "pen", items: ["AutoCAD", "الاختبار والتشغيل", "إدارة المشاريع", "قيادة الفرق"] },
      ],
    },
    projects: {
      label: "المشاريع",
      title: "المشاريع المنجزة",
      intro: "أحدث المشاريع التي نفّذتها بصفتي مهندس المشروع المسؤول عن أنظمة الكهرباء والتيار المنخفض. اضغط على أي مشروع لعرض التفاصيل.",
      view: "عرض التفاصيل",
      developer: "المطوّر",
      role: "دوري",
      roleValue: "مهندس المشروع — الكهرباء و ELV",
      year: "السنة",
      scope: "نطاق العمل",
      close: "إغلاق",
      types: {
        electrical: {
          category: "أنظمة الكهرباء و ELV",
          scope: ["توزيع الطاقة والإنارة", "كاميرات المراقبة والتحكم في الدخول", "الكابلات الهيكلية والشبكات", "الاختبار والتشغيل والتسليم"],
        },
        security: {
          category: "المراقبة والتحكم في الدخول",
          scope: ["تركيب أنظمة كاميرات المراقبة", "تكامل أنظمة التحكم في الدخول", "كابلات شبكات الأنظمة الأمنية", "الاختبار والتشغيل"],
        },
        smart: {
          category: "الأنظمة الأمنية الذكية",
          scope: ["تكامل المراقبة والتحكم في الدخول", "أنظمة الإنتركم", "البنية التحتية لشبكات الأمن", "الاختبار والتشغيل"],
        },
      },
    },
    expertise: {
      label: "الخبرة الهندسية",
      title: "أنظمة الكهرباء و ELV المتخصصة",
      intro: "خبرة شاملة في البنية التحتية الكهربائية وأنظمة التيار المنخفض والحلول الأمنية وتقنيات المباني الذكية.",
    },
    contact: {
      label: "تواصل",
      title: "لنبنِ معاً شيئاً",
      highlight: "استثنائياً.",
      text: "أركّز على الدقة وتكامل الأنظمة ومشاريع البنية التحتية الكهربائية وأنظمة التيار المنخفض عالية الأداء.",
      direct: "أو تواصل معي مباشرة",
      email: "البريد",
      whatsapp: "واتساب",
      linkedin: "لينكدإن",
      form: {
        name: "اسمك",
        email: "بريدك الإلكتروني",
        message: "رسالتك",
        send: "إرسال الرسالة",
        sending: "جارٍ الإرسال…",
        success: "شكراً لك! تم إرسال رسالتك وسأرد عليك قريباً.",
        error: "حدث خطأ. حاول مرة أخرى أو راسلني مباشرة عبر البريد.",
        subject: "رسالة جديدة من alirashad.com",
      },
    },
    footer: {
      role: "مهندس كهرباء وأنظمة التيار الخفيف · دبي، الإمارات",
      email: "البريد",
      linkedin: "لينكدإن",
      call: "اتصال",
      rights: "جميع الحقوق محفوظة.",
      name: "علي محمد رشاد",
    },
  },
};

const SEO = {
  en: {
    title: "Ali Mohamed Rashad | Electrical & ELV Engineer in Dubai",
    description:
      "Ali Mohamed Rashad (Ali Rashad) — DM/DEWA-certified Electrical Engineer and SIRA-certified Security Systems Engineer in Dubai. Electrical & ELV engineering: power distribution, CCTV, access control and structured cabling.",
  },
  ar: {
    title: "علي محمد رشاد | مهندس كهرباء وتيار منخفض في دبي",
    description:
      "علي محمد رشاد (علي رشاد) — مهندس كهرباء معتمد من بلدية دبي وهيئة كهرباء ومياه دبي، ومهندس أنظمة أمنية معتمد من SIRA في دبي. مهندس كهرباء وتيار منخفض: توزيع الطاقة، كاميرات المراقبة، التحكم في الدخول والكابلات الهيكلية.",
  },
};

const NAV_IDS = ["home", "about", "experience", "skills", "projects", "contact"];

/* ================================================================== */
/*  Helpers                                                           */
/* ================================================================== */

const EASE = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };

function fontsFor(lang) {
  if (lang === "ar") {
    const arabic = { fontFamily: "'IBM Plex Sans Arabic', Tahoma, sans-serif" };
    return { display: arabic, mono: arabic, body: arabic, name: { ...arabic, fontWeight: 700 }, isAr: true };
  }
  return {
    // Font for your name (photo card + footer)
    name: { fontFamily: "'Sora', 'Space Grotesk', system-ui, sans-serif", fontWeight: 600, letterSpacing: "-0.02em" },
    display: { fontFamily: "'Space Grotesk', Inter, system-ui, sans-serif" },
    mono: { fontFamily: "'JetBrains Mono', ui-monospace, monospace" },
    body: { fontFamily: "Inter, system-ui, sans-serif" },
    isAr: false,
  };
}

function safeStorage(type) {
  try {
    return window[type];
  } catch {
    return null;
  }
}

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
  cap: (
    <>
      <path d="M22 10 12 5 2 10l10 5 10-5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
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
  check: <path d="M20 6 9 17l-5-5" />,
  camera: (
    <>
      <path d="m22 8-6 4 6 4V8z" />
      <rect x="2" y="6" width="14" height="12" rx="2" />
    </>
  ),
  lock: (
    <>
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </>
  ),
  gauge: (
    <>
      <path d="M12 14l4-4" />
      <path d="M3.34 19a10 10 0 1 1 17.32 0" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  badge: (
    <>
      <circle cx="12" cy="9" r="6" />
      <path d="m9 9 2 2 4-4" />
      <path d="M8.2 14 7 22l5-3 5 3-1.2-8" />
    </>
  ),
  file: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
    </>
  ),
  send: <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z" />,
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
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  );
}

// Glow that follows the mouse on cards
function trackSpotlight(e) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`);
}

function Spotlight() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      style={{
        background: "radial-gradient(420px circle at var(--x, 50%) var(--y, 50%), rgba(34,211,238,0.13), transparent 45%)",
      }}
    />
  );
}

function Label({ children, t, f }) {
  return (
    <p style={f.mono} className={`text-xs mb-5 ${f.isAr ? "text-sm" : "uppercase tracking-[0.25em]"} ${t.accent}`}>
      {children}
    </p>
  );
}

function SectionTitle({ index, label, title, intro, t, f }) {
  return (
    <Reveal className="mb-14">
      <Label t={t} f={f}>
        {index} / {label}
      </Label>
      <h2 style={f.display} className="text-4xl md:text-5xl font-semibold tracking-tight leading-tight max-w-3xl">
        {title}
      </h2>
      {intro && <p className={`mt-6 max-w-2xl text-lg ${t.text60}`}>{intro}</p>}
    </Reveal>
  );
}

/* ---------------------------- Intro loader ------------------------- */

function Loader({ t }) {
  return (
    <motion.div
      key="loader"
      initial={{ y: 0 }}
      exit={{ y: "-100%" }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      className={`fixed inset-0 z-[300] flex flex-col items-center justify-center ${t.page}`}
    >
      <svg viewBox="0 0 64 64" className="w-24 h-24">
        <defs>
          <linearGradient id="loader-g" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="64" y2="64">
            <stop offset="0" stopColor="#67e8f9" />
            <stop offset=".55" stopColor="#38bdf8" />
            <stop offset="1" stopColor="#2563eb" />
          </linearGradient>
        </defs>
        <motion.path
          d="M14 50 L32 12 L50 50"
          fill="none"
          stroke="url(#loader-g)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
        />
        <motion.path
          d="M21.5 36.5 H42.5"
          stroke="url(#loader-g)"
          strokeWidth="4.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.4, delay: 0.8 }}
        />
        <motion.circle
          cx="32"
          cy="12"
          r="3"
          fill="#ecfeff"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0, 1.6, 1], opacity: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
        />
      </svg>

      <div className={`mt-8 w-40 h-px overflow-hidden ${t.track}`}>
        <motion.div
          className="h-full bg-gradient-to-r from-cyan-400 to-blue-500"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
        />
      </div>
    </motion.div>
  );
}

/* ---------------------------- Project pop-up ----------------------- */

function ProjectModal({ project, index, c, lang, t, f, onClose }) {
  const type = c.projects.types[project.type];

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center p-0 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={onClose} />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        initial={{ y: 60, opacity: 0, scale: 0.97 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 40, opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.5, ease: EASE }}
        className={`relative w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-t-[32px] sm:rounded-[32px] border ${t.modal}`}
      >
        <div className="relative h-56 sm:h-80 overflow-hidden">
          <motion.img
            layoutId={`project-image-${index}`}
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
          <button
            onClick={onClose}
            aria-label={c.projects.close}
            className="absolute top-4 end-4 w-11 h-11 grid place-items-center rounded-full bg-black/50 backdrop-blur border border-white/20 text-white hover:bg-black/70 transition"
          >
            <Icon name="close" />
          </button>
          <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 text-white">
            <p style={f.mono} className={`text-[11px] text-cyan-300 mb-2 ${f.isAr ? "text-xs" : "uppercase tracking-[0.2em]"}`}>
              {type.category}
            </p>
            <h3 style={f.display} className="text-3xl sm:text-4xl font-semibold" dir="ltr">
              {project.title}
            </h3>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <div className={`grid sm:grid-cols-3 gap-4 pb-8 mb-8 border-b ${t.border}`}>
            <InfoItem label={c.projects.developer} value={project.developer} t={t} />
            <InfoItem label={c.projects.role} value={c.projects.roleValue} t={t} />
            {project.year && <InfoItem label={c.projects.year} value={project.year} t={t} />}
          </div>

          {project.facts.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              {project.facts.map((fact) => (
                <div key={fact.en} className={`p-4 rounded-2xl border ${t.card}`}>
                  <p style={f.display} className="text-2xl font-semibold text-cyan-400">
                    {fact.value}
                  </p>
                  <p className={`text-sm mt-1 ${t.text60}`}>{fact[lang]}</p>
                </div>
              ))}
            </div>
          )}

          <h4 style={f.display} className="text-lg font-semibold mb-4">
            {c.projects.scope}
          </h4>
          <ul className="grid sm:grid-cols-2 gap-3">
            {type.scope.map((item) => (
              <li key={item} className={`flex items-center gap-3 ${t.text70}`}>
                <span className="w-6 h-6 grid place-items-center rounded-full bg-cyan-400/10 text-cyan-400 shrink-0">
                  <Icon name="check" className="w-3.5 h-3.5" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </motion.div>
  );
}

function InfoItem({ label, value, t }) {
  return (
    <div>
      <p className={`text-xs mb-1 ${t.text50}`}>{label}</p>
      <p className="font-medium">{value}</p>
    </div>
  );
}

/* ---------------------------- Contact form ------------------------- */

function ContactForm({ c, t, f }) {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [detail, setDetail] = useState("");
  const form = c.contact.form;

  async function handleSubmit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = data.get("name");
    const email = data.get("email");
    const message = data.get("message");

    setStatus("sending");
    try {
      const res = WEB3FORMS_KEY
        ? await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ access_key: WEB3FORMS_KEY, subject: form.subject, from_name: name, name, email, message }),
          })
        : await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ name, email, message, _subject: form.subject, _replyto: email, _template: "table", _captcha: "false" }),
          });
      const json = await res.json();
      if (String(json.success) === "true") {
        setStatus("success");
        setDetail("");
        e.target.reset();
      } else {
        setStatus("error");
        setDetail(json.message || "");
      }
    } catch (err) {
      setStatus("error");
      setDetail(err?.message || "");
    }
  }

  const field = `w-full rounded-2xl border px-5 py-4 outline-none transition ${t.input}`;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <input name="name" required placeholder={form.name} className={field} style={f.body} />
        <input name="email" type="email" required placeholder={form.email} className={field} style={f.body} dir="ltr" />
      </div>
      <textarea name="message" required rows={5} placeholder={form.message} className={`${field} resize-none`} style={f.body} />

      <button
        type="submit"
        disabled={status === "sending"}
        className={`group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-medium transition-all duration-300 disabled:opacity-60 ${t.primaryBtn}`}
      >
        {status === "sending" ? form.sending : form.send}
        <Icon name="send" className="w-4 h-4 rtl:-scale-x-100 transition-transform group-hover:translate-x-0.5" />
      </button>

      <AnimatePresence>
        {(status === "success" || status === "error") && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`text-sm ${status === "success" ? "text-emerald-400" : "text-red-400"}`}
          >
            {status === "success" ? form.success : form.error}
            {status === "error" && detail && <span className="block mt-1 text-xs opacity-80" dir="ltr">({detail})</span>}
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}

/* ---------------------------- Small buttons ------------------------ */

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

function LanguageToggle({ lang, setLang, c, t }) {
  return (
    <button
      onClick={() => setLang(lang === "en" ? "ar" : "en")}
      aria-label="Switch language"
      style={{ fontFamily: lang === "en" ? "'IBM Plex Sans Arabic', Tahoma, sans-serif" : "Inter, system-ui, sans-serif" }}
      className={`h-10 min-w-10 px-3 grid place-items-center rounded-full border text-sm font-medium transition hover:border-cyan-400 hover:text-cyan-400 ${t.borderStrong}`}
    >
      {c.switchTo}
    </button>
  );
}

/* ================================================================== */
/*  Page                                                              */
/* ================================================================== */

export default function ModernCVWebsite() {
  const [darkMode, setDarkMode] = useState(true);
  const [lang, setLang] = useState(() => {
    // alirashad.com/ar always opens in Arabic (so Google can index the Arabic page)
    if (window.location.pathname.startsWith("/ar")) return "ar";
    const saved = safeStorage("localStorage")?.getItem("lang");
    return saved === "ar" ? "ar" : "en";
  });
  const [loading, setLoading] = useState(() => !safeStorage("sessionStorage")?.getItem("introSeen"));
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [isDesktop, setIsDesktop] = useState(false);
  const [openProject, setOpenProject] = useState(null);

  const c = T[lang];
  const f = fontsFor(lang);

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const heroY = useTransform(scrollY, [0, 600], [0, 120]);
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0.15]);

  // Intro loader (shown once per visit)
  useEffect(() => {
    if (!loading) return;
    const timer = setTimeout(() => {
      setLoading(false);
      safeStorage("sessionStorage")?.setItem("introSeen", "1");
    }, 1700);
    return () => clearTimeout(timer);
  }, [loading]);

  // Language: direction, page language, remember choice
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = c.dir;
    safeStorage("localStorage")?.setItem("lang", lang);

    // Separate address, title, description and canonical link for each language
    const path = lang === "ar" ? "/ar" : "/";
    if (window.location.pathname !== path) window.history.replaceState(null, "", path + window.location.hash);
    document.title = SEO[lang].title;
    const setMeta = (sel, attr, val) => {
      let el = document.head.querySelector(sel);
      if (!el) {
        el = document.createElement(sel.startsWith("link") ? "link" : "meta");
        if (sel.startsWith("link")) el.rel = "canonical";
        else el.name = "description";
        document.head.appendChild(el);
      }
      el.setAttribute(attr, val);
    };
    setMeta('meta[name="description"]', "content", SEO[lang].description);
    setMeta('link[rel="canonical"]', "href", `https://www.alirashad.com${path}`);
  }, [lang, c.dir]);

  // Hero parallax only on large screens
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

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
    NAV_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [lang]);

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
        track: "bg-white/10",
        modal: "bg-[#0b0f14] border-white/10 text-white",
        input: "bg-white/[0.04] border-white/10 text-white placeholder:text-white/35 focus:border-cyan-400",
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
        track: "bg-black/10",
        modal: "bg-white border-black/10 text-slate-900",
        input: "bg-white border-black/10 text-slate-900 placeholder:text-slate-400 focus:border-cyan-600",
      };

  // Section numbers (Education only counts when it has items)
  const showEducation = c.education.items.length > 0;
  const order = ["about", "services", "experience", "certifications", ...(showEducation ? ["education"] : []), "skills", "projects", "expertise", "contact"];
  const num = (key) => String(order.indexOf(key) + 1).padStart(2, "0");

  const heroVisible = loading ? "hidden" : "show";

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{loading && <Loader t={t} />}</AnimatePresence>

      {/* Scroll progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-400 to-blue-500 z-[150]"
        style={{ scaleX: progress, transformOrigin: c.dir === "rtl" ? "100%" : "0%" }}
      />

      <div dir={c.dir} style={f.body} className={`min-h-screen overflow-hidden transition-colors duration-500 ${t.page}`}>
        {/* ============================ NAVBAR ============================ */}
        <motion.nav
          initial={{ y: -80 }}
          animate={{ y: loading ? -80 : 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: loading ? 0 : 0.3 }}
          style={{ transform: "translateZ(0)" }}
          className={`fixed top-0 inset-x-0 z-[100] isolate border-b transition-colors duration-500 ${t.navText} ${
            scrolled || menuOpen ? `backdrop-blur-xl ${t.nav}` : `backdrop-blur-md md:backdrop-blur-0 border-transparent ${t.navTop}`
          }`}
        >
          <div
            className={`max-w-7xl mx-auto px-6 md:px-8 flex justify-between items-center transition-all duration-500 ${
              scrolled ? "py-3" : "py-5"
            }`}
          >
            <a href="#home" style={f.display} className="font-semibold text-lg tracking-tight">
              {c.logo}
            </a>

            <div className="hidden md:flex items-center gap-8 text-sm">
              {NAV_IDS.map((id) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className={`relative py-1 transition-colors ${active === id ? t.accent : `${t.text70} hover:text-cyan-400`}`}
                >
                  {c.nav[id]}
                  {active === id && (
                    <motion.span layoutId="nav-underline" className="absolute left-0 right-0 -bottom-1 h-[2px] rounded-full bg-cyan-400" />
                  )}
                </a>
              ))}
              <a
                href="/tools"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-cyan-400/40 text-cyan-300 hover:bg-cyan-400/10 transition"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                {c.tools}
              </a>
              <div className="flex items-center gap-2">
                <LanguageToggle lang={lang} setLang={setLang} c={c} t={t} />
                <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} t={t} />
              </div>
            </div>

            <div className="flex md:hidden items-center gap-2">
              <LanguageToggle lang={lang} setLang={setLang} c={c} t={t} />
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
                  {NAV_IDS.map((id) => (
                    <a
                      key={id}
                      href={`#${id}`}
                      onClick={() => setMenuOpen(false)}
                      style={f.display}
                      className={`text-2xl ${active === id ? t.accent : ""}`}
                    >
                      {c.nav[id]}
                    </a>
                  ))}
                  <a href="/tools" style={f.display} className="text-2xl text-cyan-400">
                    {c.tools} →
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>

        {/* Page content fades in again when the language changes */}
        <motion.main key={lang} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
          {/* ============================= HERO ============================= */}
          <section id="home" className="relative min-h-screen flex items-center px-6 md:px-20 pt-32 pb-24">
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: `linear-gradient(${t.grid} 1px, transparent 1px), linear-gradient(90deg, ${t.grid} 1px, transparent 1px)`,
                  backgroundSize: "56px 56px",
                  maskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, black 20%, transparent 75%)",
                  WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, black 20%, transparent 75%)",
                }}
              />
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
              <motion.div variants={stagger} initial="hidden" animate={heroVisible}>
                <motion.div variants={fadeUp} className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-full border text-sm mb-8 ${t.pill}`}>
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  {c.hero.based}
                </motion.div>

                <motion.h1
                  variants={fadeUp}
                  style={f.display}
                  className="text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight leading-[1.15] mb-6"
                >
                  {c.hero.hi}{" "}
                  <span className={`bg-gradient-to-r ${t.gradient} bg-clip-text text-transparent`}>{c.hero.name}</span>
                </motion.h1>

                <motion.p variants={fadeUp} style={f.mono} className={`text-sm md:text-base mb-6 min-h-[1.5rem] ${t.accent}`}>
                  {"> "}
                  <TypeAnimation
                    key={lang}
                    sequence={c.hero.typing.flatMap((line) => [line, 2000])}
                    wrapper="span"
                    speed={50}
                    repeat={Infinity}
                  />
                </motion.p>

                <motion.p variants={fadeUp} className={`text-lg leading-relaxed max-w-xl mb-10 ${t.text70}`}>
                  {c.hero.text}
                </motion.p>

                <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
                  <a
                    href={myCV}
                    download
                    className={`group inline-flex items-center gap-2 px-7 py-4 rounded-full font-medium transition-all duration-300 ${t.primaryBtn}`}
                  >
                    {c.hero.cv}
                    <Icon name="arrow" className="w-4 h-4 rtl:-scale-x-100 transition-transform group-hover:-translate-y-0.5" />
                  </a>
                  <a href="#contact" className={`px-7 py-4 rounded-full border font-medium transition-all duration-300 ${t.ghostBtn}`}>
                    {c.hero.contact}
                  </a>
                </motion.div>
              </motion.div>

              {/* Profile photo with camera-viewfinder frame */}
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={loading ? { opacity: 0, scale: 0.94 } : { opacity: 1, scale: 1 }}
                transition={{ duration: 1.1, ease: EASE, delay: 0.3 }}
                className="relative mx-auto w-full max-w-[380px]"
              >
                <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="relative">
                  <div className="absolute -inset-6 rounded-[40px] bg-gradient-to-br from-cyan-400/25 to-blue-600/10 blur-2xl" />
                  <div className={`relative aspect-[4/5] rounded-[28px] overflow-hidden border ${t.borderStrong}`}>
                    <img src={profilePic} alt={c.hero.photoName} className="w-full h-full object-cover" />
                    <div
                      style={{ fontFamily: "'JetBrains Mono', ui-monospace, monospace" }}
                      dir="ltr"
                      className="absolute top-4 left-4 flex items-center gap-2 px-2.5 py-1 rounded-md bg-black/50 backdrop-blur text-[10px] tracking-widest text-white"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                      REC · CAM 01
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/90 via-black/40 to-transparent text-white">
                      <p style={f.name} className="text-2xl">
                        {c.hero.photoName}
                      </p>
                      <p className={`mt-1 text-xs text-cyan-300/90 ${f.isAr ? "text-sm" : "uppercase tracking-[0.18em]"}`}>{c.hero.photoRole}</p>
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

            <motion.a
              href="#about"
              initial={{ opacity: 0 }}
              animate={{ opacity: loading ? 0 : 1 }}
              transition={{ delay: 1.2 }}
              style={f.mono}
              className={`absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-[10px] ${f.isAr ? "" : "tracking-[0.3em]"} ${t.text50}`}
            >
              <span className={`w-6 h-10 rounded-full border-2 flex justify-center pt-2 ${t.borderStrong}`}>
                <motion.span
                  animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-1 h-2 rounded-full bg-cyan-400"
                />
              </span>
              {c.hero.scroll}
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
              {c.stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  variants={fadeUp}
                  className={`px-6 md:px-10 py-10 ${i > 0 ? `border-t sm:border-t-0 sm:border-s ${t.border}` : ""}`}
                >
                  <p style={f.display} className="text-4xl md:text-5xl font-semibold tracking-tight">
                    <CountUp to={s.value} />
                    <span className="text-cyan-400">{s.suffix}</span>
                  </p>
                  <p className={`mt-2 text-sm ${t.text60}`}>
                    {s.label}
                    {s.showCertificates && (
                      <>
                        {" — "}
                        {c.certificates.map((cert, ci) => {
                          const file = certificateFiles[cert.key];
                          return (
                            <span key={cert.key}>
                              {ci > 0 && " · "}
                              {file ? (
                                <a
                                  href={file}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  title={c.viewCertificate}
                                  className={`inline-flex items-center gap-1 font-medium underline underline-offset-4 hover:opacity-80 transition ${t.accent}`}
                                >
                                  {cert.name}
                                  <Icon name="arrow" className="w-3 h-3 rtl:-scale-x-100" />
                                </a>
                              ) : (
                                cert.name
                              )}
                            </span>
                          );
                        })}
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
              <SectionTitle index={num("about")} label={c.about.label} title={c.about.title} t={t} f={f} />
              <div>
                <div className="space-y-5 mb-10">
                  {c.about.paragraphs.map((text, i) => (
                    <Reveal key={i} delay={i * 0.1}>
                      <p className={`leading-relaxed text-lg ${t.text70}`}>{text}</p>
                    </Reveal>
                  ))}
                </div>
                <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="flex flex-wrap gap-3">
                  {c.about.highlights.map((h) => (
                    <motion.span key={h} variants={fadeUp} className={`px-4 py-2 rounded-full border text-sm ${t.pill}`}>
                      {h}
                    </motion.span>
                  ))}
                </motion.div>
              </div>
            </div>
          </section>

          {/* ============================ SERVICES ========================== */}
          <section id="services" className={`scroll-mt-20 px-6 md:px-20 py-28 border-b ${t.border}`}>
            <div className="max-w-7xl mx-auto">
              <SectionTitle index={num("services")} label={c.services.label} title={c.services.title} intro={c.services.intro} t={t} f={f} />
              <motion.div
                variants={stagger}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.1 }}
                className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {c.services.items.map((item, i) => (
                  <motion.div
                    key={item.title}
                    variants={fadeUp}
                    whileHover={{ y: -6 }}
                    onMouseMove={trackSpotlight}
                    className={`group relative overflow-hidden p-8 rounded-3xl border transition-colors duration-500 hover:border-cyan-400/50 ${t.card}`}
                  >
                    <Spotlight />
                    <div className="relative flex items-start justify-between mb-8">
                      <span className="w-14 h-14 grid place-items-center rounded-2xl bg-gradient-to-br from-cyan-400/20 to-blue-600/10 text-cyan-400 ring-1 ring-cyan-400/20 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                        <Icon name={item.icon} className="w-6 h-6" />
                      </span>
                      <span style={{ fontFamily: "'JetBrains Mono', ui-monospace, monospace" }} className={`text-xs ${t.text40}`}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 style={f.display} className="relative text-xl font-semibold mb-3">
                      {item.title}
                    </h3>
                    <p className={`relative leading-relaxed ${t.text60}`}>{item.text}</p>
                    <span className="absolute bottom-0 start-0 h-[2px] w-0 bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-700 group-hover:w-full" />
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>

          {/* =========================== EXPERIENCE ========================= */}
          <section id="experience" className={`scroll-mt-20 px-6 md:px-20 py-28 border-b ${t.border}`}>
            <div className="max-w-5xl mx-auto">
              <SectionTitle index={num("experience")} label={c.experience.label} title={c.experience.title} t={t} f={f} />
              <Timeline items={c.experience.items} t={t} f={f} />
            </div>
          </section>

          {/* ========================= CERTIFICATIONS ======================= */}
          <section id="certifications" className={`scroll-mt-20 px-6 md:px-20 py-28 border-b ${t.border}`}>
            <div className="max-w-6xl mx-auto">
              <SectionTitle index={num("certifications")} label={c.certs.label} title={c.certs.title} intro={c.certs.intro} t={t} f={f} />
              <div className="grid md:grid-cols-2 gap-6">
                {c.certs.items.map((cert, i) => {
                  const file = certificateFiles[cert.key];
                  return (
                    <Reveal key={cert.key} delay={i * 0.12}>
                      <div
                        onMouseMove={trackSpotlight}
                        className={`group relative overflow-hidden h-full p-8 md:p-10 rounded-[32px] border transition-colors duration-500 hover:border-cyan-400/50 ${t.card}`}
                      >
                        <Spotlight />
                        <div className="absolute -top-20 -end-20 w-56 h-56 rounded-full bg-cyan-400/10 blur-3xl pointer-events-none" />

                        <div className="relative flex items-center justify-between mb-10">
                          <span className="w-16 h-16 grid place-items-center rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 text-[#05070a] shadow-[0_10px_40px_-10px_rgba(34,211,238,0.6)]">
                            <Icon name="badge" className="w-8 h-8" />
                          </span>
                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-emerald-400/10 text-emerald-400 ring-1 ring-emerald-400/20">
                            <Icon name="check" className="w-3.5 h-3.5" />
                            {c.certs.verified}
                          </span>
                        </div>

                        <p style={f.display} className="relative text-4xl md:text-5xl font-semibold tracking-tight mb-3" dir="ltr">
                          <span className={`bg-gradient-to-r ${t.gradient} bg-clip-text text-transparent`}>{cert.name}</span>
                        </p>
                        <h3 style={f.display} className="relative text-xl font-semibold">
                          {cert.title}
                        </h3>
                        <p className={`relative mt-1 ${t.text60}`}>{cert.detail}</p>

                        <div className={`relative mt-8 pt-6 border-t flex flex-wrap items-center justify-between gap-4 ${t.border}`}>
                          <div>
                            <p className={`text-sm ${t.text70}`}>{cert.issuer}</p>
                            {cert.year && <p className={`text-xs mt-1 ${t.text50}`}>{cert.year}</p>}
                          </div>
                          {file ? (
                            <a
                              href={file}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`group/btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${t.primaryBtn}`}
                            >
                              <Icon name="file" className="w-4 h-4" />
                              {c.certs.view}
                            </a>
                          ) : (
                            <span className={`text-sm px-5 py-2.5 rounded-full border ${t.pill}`}>{c.certs.onRequest}</span>
                          )}
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>

          {/* =========================== EDUCATION ========================== */}
          {showEducation && (
            <section id="education" className={`scroll-mt-20 px-6 md:px-20 py-28 border-b ${t.border}`}>
              <div className="max-w-5xl mx-auto">
                <SectionTitle index={num("education")} label={c.education.label} title={c.education.title} t={t} f={f} />
                <div className="grid gap-6">
                  {c.education.items.map((item, i) => (
                    <Reveal key={item.degree} delay={i * 0.1}>
                      <div
                        onMouseMove={trackSpotlight}
                        className={`group relative overflow-hidden p-8 rounded-3xl border flex flex-col sm:flex-row gap-6 transition-colors duration-500 hover:border-cyan-400/50 ${t.card}`}
                      >
                        <Spotlight />
                        <span className="w-14 h-14 shrink-0 grid place-items-center rounded-2xl bg-cyan-400/10 text-cyan-400">
                          <Icon name="cap" className="w-7 h-7" />
                        </span>
                        <div className="relative flex-1">
                          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                            <div>
                              <h3 style={f.display} className="text-2xl font-semibold">
                                {item.degree}
                              </h3>
                              <p className={`mt-1 ${t.text60}`}>{item.school}</p>
                            </div>
                            {item.year && (
                              <span style={f.mono} className={`text-xs tracking-wider px-3 py-1.5 rounded-full border self-start ${t.pill}`}>
                                {item.year}
                              </span>
                            )}
                          </div>
                          {item.details && <p className={`mt-4 leading-relaxed ${t.text70}`}>{item.details}</p>}
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* ============================= SKILLS =========================== */}
          <section id="skills" className={`scroll-mt-20 px-6 md:px-20 py-28 border-b ${t.border}`}>
            <div className="max-w-6xl mx-auto">
              <SectionTitle index={num("skills")} label={c.skills.label} title={c.skills.title} intro={c.skills.intro} t={t} f={f} />
              <motion.div
                variants={stagger}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.15 }}
                className="grid sm:grid-cols-2 gap-6"
              >
                {c.skills.groups.map((group) => (
                  <motion.div
                    key={group.title}
                    variants={fadeUp}
                    whileHover={{ y: -4 }}
                    onMouseMove={trackSpotlight}
                    className={`group relative overflow-hidden p-8 rounded-3xl border transition-colors duration-500 hover:border-cyan-400/50 ${t.card}`}
                  >
                    <Spotlight />
                    <div className="relative flex items-center gap-4 mb-6">
                      <span className="w-11 h-11 grid place-items-center rounded-2xl bg-cyan-400/10 text-cyan-400 transition-transform duration-500 group-hover:scale-110">
                        <Icon name={group.icon} />
                      </span>
                      <h3 style={f.display} className="text-xl font-semibold">
                        {group.title}
                      </h3>
                    </div>
                    <ul className="relative space-y-3">
                      {group.items.map((item) => (
                        <li key={item} className={`flex items-center gap-3 ${t.text70}`}>
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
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
              <SectionTitle index={num("projects")} label={c.projects.label} title={c.projects.title} intro={c.projects.intro} t={t} f={f} />
              <motion.div
                variants={stagger}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.1 }}
                className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {projects.map((project, i) => (
                  <motion.button
                    type="button"
                    key={project.title}
                    variants={fadeUp}
                    whileHover={{ y: -6 }}
                    onClick={() => setOpenProject(i)}
                    onMouseMove={trackSpotlight}
                    aria-label={`${c.projects.view}: ${project.title}`}
                    className={`group relative overflow-hidden rounded-3xl border h-[360px] text-start transition-shadow duration-500 hover:shadow-[0_20px_60px_-15px_rgba(34,211,238,0.35)] ${t.border}`}
                  >
                    <motion.img
                      layoutId={`project-image-${i}`}
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10" />
                    <Spotlight />

                    <div className="absolute top-5 inset-x-5 flex justify-between items-center text-white">
                      <span style={{ fontFamily: "'JetBrains Mono', ui-monospace, monospace" }} className="text-xs tracking-widest text-white/70">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="w-10 h-10 grid place-items-center rounded-full bg-white/10 backdrop-blur border border-white/20 opacity-0 -translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                        <Icon name="arrow" className="w-4 h-4 rtl:-scale-x-100" />
                      </span>
                    </div>

                    <div className="absolute bottom-0 inset-x-0 p-7 text-white">
                      <p style={f.mono} className={`text-[11px] text-cyan-300 mb-2 ${f.isAr ? "text-xs" : "uppercase tracking-[0.2em]"}`}>
                        {c.projects.types[project.type].category}
                      </p>
                      <h3 style={f.display} className="text-2xl font-semibold" dir="ltr">
                        {project.title}
                      </h3>
                      <span className="flex items-center gap-2 mt-4 text-sm text-white/70 opacity-0 translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                        {c.projects.view}
                        <Icon name="arrow" className="w-3.5 h-3.5 rtl:-scale-x-100" />
                      </span>
                    </div>
                  </motion.button>
                ))}
              </motion.div>
            </div>
          </section>

          {/* ============================ EXPERTISE ========================= */}
          <section id="expertise" className={`scroll-mt-20 px-6 md:px-20 py-28 border-b ${t.border}`}>
            <div className="max-w-7xl mx-auto">
              <SectionTitle index={num("expertise")} label={c.expertise.label} title={c.expertise.title} intro={c.expertise.intro} t={t} f={f} />
              <Reveal>
                <div className={`relative overflow-hidden rounded-[32px] border ${t.border}`}>
                  <motion.img
                    src={expertiseImg}
                    alt={c.expertise.title}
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
            <Reveal className="max-w-6xl mx-auto">
              <div onMouseMove={trackSpotlight} className={`group relative overflow-hidden rounded-[40px] border px-6 py-14 md:p-16 ${t.card}`}>
                <Spotlight />
                <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-cyan-400/20 blur-[120px] pointer-events-none" />

                <div className="relative grid lg:grid-cols-2 gap-12">
                  <div>
                    <Label t={t} f={f}>
                      {num("contact")} / {c.contact.label}
                    </Label>
                    <h2 style={f.display} className="text-4xl md:text-5xl font-semibold tracking-tight leading-tight mb-6">
                      {c.contact.title}{" "}
                      <span className={`bg-gradient-to-r ${t.gradient} bg-clip-text text-transparent`}>{c.contact.highlight}</span>
                    </h2>
                    <p className={`text-lg mb-10 ${t.text70}`}>{c.contact.text}</p>

                    <p className={`text-sm mb-4 ${t.text50}`}>{c.contact.direct}</p>
                    <div className="flex flex-wrap gap-3">
                      <a href={`mailto:${EMAIL}`} className={`px-6 py-3 rounded-full border font-medium transition-all duration-300 ${t.ghostBtn}`}>
                        {c.contact.email}
                      </a>
                      <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={`px-6 py-3 rounded-full border font-medium transition-all duration-300 ${t.ghostBtn}`}>
                        {c.contact.whatsapp}
                      </a>
                      <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className={`px-6 py-3 rounded-full border font-medium transition-all duration-300 ${t.ghostBtn}`}>
                        {c.contact.linkedin}
                      </a>
                    </div>
                  </div>

                  <ContactForm c={c} t={t} f={f} />
                </div>
              </div>
            </Reveal>
          </section>

          {/* ============================= FOOTER =========================== */}
          <footer className={`border-t py-10 ${t.border}`}>
            <div className="max-w-7xl mx-auto px-6 md:px-20 flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="text-center md:text-start">
                <p style={f.name} className="text-xl">
                  {c.footer.name}
                </p>
                <p className={`mt-1 text-sm ${t.text50}`}>{c.footer.role}</p>
              </div>

              <div className={`flex items-center gap-6 text-sm ${t.text70}`}>
                <a href={`mailto:${EMAIL}`} className="hover:text-cyan-400 transition">
                  {c.footer.email}
                </a>
                <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition">
                  {c.footer.linkedin}
                </a>
                <a href={`tel:${PHONE}`} className="hover:text-cyan-400 transition">
                  {c.footer.call}
                </a>
                <a
                  href="#home"
                  aria-label="Back to top"
                  className={`w-10 h-10 grid place-items-center rounded-full border transition hover:border-cyan-400 hover:text-cyan-400 ${t.borderStrong}`}
                >
                  <Icon name="arrow" className="w-4 h-4 -rotate-45 rtl:rotate-45 rtl:-scale-x-100" />
                </a>
              </div>
            </div>
            <p className={`text-center text-xs mt-8 ${t.text40}`}>
              © {new Date().getFullYear()} {c.footer.name}. {c.footer.rights}
            </p>
          </footer>
        </motion.main>

        <AnimatePresence>
          {openProject !== null && (
            <ProjectModal
              key="project-modal"
              project={projects[openProject]}
              index={openProject}
              c={c}
              lang={lang}
              t={t}
              f={f}
              onClose={() => setOpenProject(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

/* ---------------------------- Experience timeline ------------------ */

function Timeline({ items, t, f }) {
  return (
    <div className="relative">
      <motion.div
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.4, ease: EASE }}
        style={{ transformOrigin: "top" }}
        className="absolute start-[7px] top-3 bottom-3 w-px bg-gradient-to-b from-cyan-400 via-cyan-400/40 to-transparent"
      />
      <div className="space-y-10">
        {items.map((item, i) => (
          <Reveal key={item.company} delay={i * 0.15} className="relative ps-10 md:ps-14">
            <span className={`absolute start-0 top-3 w-4 h-4 rounded-full border-2 border-cyan-400 ${t.dot}`}>
              {item.current && <span className="absolute inset-[3px] rounded-full bg-cyan-400 animate-pulse" />}
            </span>
            <div
              onMouseMove={trackSpotlight}
              className={`group relative overflow-hidden p-8 rounded-3xl border transition-colors duration-500 hover:border-cyan-400/50 ${t.card}`}
            >
              <Spotlight />
              <div className="relative flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-5">
                <div>
                  <h3 style={f.display} className="text-2xl font-semibold">
                    {item.role}
                  </h3>
                  <p className={`mt-1 ${t.text60}`}>{item.company}</p>
                </div>
                <span style={f.mono} className={`text-xs tracking-wider px-3 py-1.5 rounded-full border self-start whitespace-nowrap ${t.pill}`}>
                  {item.year}
                </span>
              </div>
              <p className={`relative leading-relaxed ${t.text70}`}>{item.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}