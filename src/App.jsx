import { useEffect, useState } from "react";
import watchStoreImage from "./assets/image.png";

const profile = {
  name: { en: "Ibrahim Hasan", ar: "إبراهيم حسن" },
  role: {
    ar: "مهندس برمجيات · مطور واجهات أمامية",
  },
  stack: { en: "React & Next.js", ar: "React و Next.js" },
  location: { en: "Latakia, Syria", ar: "اللاذقية، سوريا" },
  email: "iinformatic12e@gmail.com",
  phone: "+963 998 451 385",
  whatsapp: "https://wa.me/963998451385",
  linkedin:
    "https://www.linkedin.com/in/ibrahim-hasan-a52b643b5?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  github: "https://github.com/IbrahimHasan2026",
};

const projects = [
  {
    number: "01",
    title: { en: "Luxury Watch Store", ar: "متجر الساعات الفاخرة" },
    featuredLabel: "FEATURED PROJECT",
    label: "E-COMMERCE APP",
    description: {
      en: "A responsive e-commerce web application built with React and Firebase, featuring user authentication, product catalog browsing, per-account cart and wishlist management, and real-time cloud data synchronization.",
      ar: "تطبيق تجارة إلكترونية متجاوب مبني باستخدام React وFirebase، يوفّر تسجيل الدخول وتصفح المنتجات وإدارة سلة المشتريات وقائمة الأمنيات لكل حساب ومزامنة البيانات السحابية في الوقت الفعلي.",
    },
    tags: ["React", "Firebase", "React Router", "Bootstrap", "Framer Motion"],
    image: watchStoreImage,
    demo: "https://ibrahimhasan2026.github.io/ecommercewfire",
    repo: "https://github.com/IbrahimHasan2026/ecommercewfire",
  },
];

const copy = {
  en: {
    nav: ["About", "Skills", "Projects", "Contact"],
    available: "Available for opportunities",
    eyebrow: "I build thoughtful digital experiences",
    intro:
      "Recent graduate focused on clean, responsive interfaces and practical software engineering.",
    view: "View Projects",
    contact: "Contact Me",
    aboutTitle: "About & education",
    aboutLead:
      "A foundation in software engineering, built through curiosity and consistent practice.",
    aboutText:
      "Motivated entry-level front-end developer building practical skills in React and Next.js. I focus on clean interfaces, responsive behavior, and completing assigned work on time without delay. I continuously learn outside university and seek real-world projects to grow and contribute.",
    degree: "Bachelor's degree",
    field: "Information Engineering",
    specialty: "Specializing in Software Engineering",
    university: "Latakia University",
    grade: "Grade",
    skillsTitle: "Technical skills",
    skillsText:
      "Tools and foundations I use to turn ideas into reliable interfaces.",
    categories: ["Front-End & UI", "Back & Cloud", "Engineering & Core"],
    projectsTitle: "Selected projects",
    projectsText:
      "A featured e-commerce experience built for seamless shopping across devices.",
    demo: "Live demo",
    repo: "Source",
    contactTitle: "Let’s work together",
    contactText:
      "Have an opportunity or a project in mind? I’d be happy to hear from you.",
    emailLabel: "Email",
    phoneLabel: "Phone / WhatsApp",
    locationLabel: "Location",
    social: "Social",
    copy: "Copy",
    copied: "Copied",
    formName: "Name",
    formEmail: "Email",
    formMessage: "Tell me about your project",
    send: "Send message",
    sending: "Opening email…",
    sent: "Your email app should open with the message ready.",
  },
  ar: {
    nav: ["نبذة", "المهارات", "المشاريع", "التواصل"],
    available: "متاح لفرص عمل",
    eyebrow: "أصمم تجارب رقمية مدروسة",
    intro:
      "خريج حديث مهتم ببناء واجهات نظيفة ومتجاوبة وتطبيق مبادئ هندسة البرمجيات عملياً.",
    view: "عرض المشاريع",
    contact: "تواصل معي",
    aboutTitle: "نبذة وتعليم",
    aboutLead: "أساس في هندسة البرمجيات، بُني بالفضول والممارسة المستمرة.",
    aboutText:
      "مطور واجهات أمامية في مستوى الدخول، أبني مهاراتي عملياً في React و Next.js. أركز على واجهات نظيفة وتجاوب سلس وإنجاز المهام في موعدها دون تأخير. أتعلم باستمرار خارج الجامعة وأبحث عن مشاريع حقيقية للنمو والمساهمة.",
    degree: "درجة البكالوريوس",
    field: "هندسة المعلومات",
    specialty: "تخصص هندسة البرمجيات",
    university: "جامعة اللاذقية",
    grade: "التقدير",
    skillsTitle: "المهارات التقنية",
    skillsText:
      "الأدوات والأساسيات التي أستخدمها لتحويل الأفكار إلى واجهات موثوقة.",
    categories: ["الواجهات الأمامية", "الخلفية والسحابة", "الهندسة والأساسيات"],
    projectsTitle: "مشاريع مختارة",
    projectsText: "تجربة تجارة إلكترونية مميزة لتسوق سلس عبر مختلف الأجهزة.",
    demo: "عرض مباشر",
    repo: "الكود",
    contactTitle: "لنعمل معاً",
    contactText: "هل لديك فرصة أو فكرة مشروع؟ يسعدني أن أتواصل معك.",
    emailLabel: "البريد",
    phoneLabel: "الهاتف / واتساب",
    locationLabel: "الموقع",
    social: "روابط اجتماعية",
    copy: "نسخ",
    copied: "تم النسخ",
    formName: "الاسم",
    formEmail: "البريد الإلكتروني",
    formMessage: "اخبرني عن مشروعك",
    send: "إرسال الرسالة",
    sending: "جاري فتح البريد…",
    sent: "سيتم فتح تطبيق البريد مع تجهيز الرسالة.",
  },
};

function Icon({ name, size = 18 }) {
  const paths = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    github: (
      <>
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.2-.35 6.5-1.55 6.5-7A5.4 5.4 0 0 0 19 3.8 5 5 0 0 0 18.9.1S17.8-.3 15 1.3a13.4 13.4 0 0 0-7 0C5.2-.3 4.1.1 4.1.1A5 5 0 0 0 4 3.8a5.4 5.4 0 0 0-1.5 3.7c0 5.4 3.3 6.6 6.5 7A4.8 4.8 0 0 0 8 18v4" />
        <path d="M8 19c-3 .92-3-1.5-4-2" />
      </>
    ),
    linkedin: (
      <>
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M8 11v5M8 8v.01M12 16v-5M12 13c0-2 5-2.2 5 0v3" />
      </>
    ),
    mail: (
      <>
        <rect width="18" height="14" x="3" y="5" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    pin: (
      <>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2" />
      </>
    ),
    phone: (
      <>
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.63 2.63a2 2 0 0 1-.45 2.11L8 9.75a16 16 0 0 0 6 6l1.29-1.29a2 2 0 0 1 2.11-.45c.85.3 1.73.51 2.63.63A2 2 0 0 1 22 16.92Z" />
      </>
    ),
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41" />
      </>
    ),
    moon: <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />,
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

export default function App() {
  const [lang, setLang] = useState("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState("");
  const [formStatus, setFormStatus] = useState("");
  const [theme, setTheme] = useState(
    () => localStorage.getItem("portfolio-theme") || "dark",
  );
  const t = copy[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#0b0f17" : "#f4f7f6");
  }, [theme]);

  const copyText = async (value, key) => {
    await navigator.clipboard.writeText(value);
    setCopied(key);
    setTimeout(() => setCopied(""), 1800);
  };

  const submitForm = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(
      `Portfolio message from ${data.get("name")}`,
    );
    const body = encodeURIComponent(
      `${data.get("message")}\n\nFrom: ${data.get("name")}\nEmail: ${data.get("email")}`,
    );
    setFormStatus(t.sent);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const skills = [
    ["HTML5", "CSS3", "JavaScript", "React.js", "Next.js", "Bootstrap"],
    ["Firebase"],
    ["Java", "Design Patterns"],
  ];

  return (
    <>
      <header className="nav-shell">
        <nav className="nav container" aria-label="Primary navigation">
          <a className="brand" href="#top" aria-label="Ibrahim Hasan home">
            <span className="brand-mark">IH</span>
          </a>
          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
          >
            <span />
            <span />
          </button>
          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            {t.nav.map((item, index) => (
              <a
                key={item}
                href={["#about", "#skills", "#projects", "#contact"][index]}
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>
          <div className="nav-controls">
            <button
              className="theme-switch"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              title={`${theme === "dark" ? "Light" : "Dark"} mode`}
            >
              <Icon name={theme === "dark" ? "sun" : "moon"} size={16} />
            </button>
            <button
              className="language-switch"
              onClick={() => setLang(lang === "en" ? "ar" : "en")}
              aria-label="Switch language"
            >
              <span className={lang === "en" ? "active" : ""}>EN</span>
              <i />
              <span className={lang === "ar" ? "active" : ""}>AR</span>
            </button>
          </div>
        </nav>
      </header>

      <main id="top">
        <section className="hero-section container">
          <div className="hero-copy">
            <div className="availability">
              <span />
              {t.available}
            </div>
            <p className="eyebrow">{t.eyebrow}</p>
            <h1>
              {profile.name[lang]}
              <span>.</span>
            </h1>
            <h2>
              {profile.role[lang]}
              <br />
              <em>{profile.stack[lang]}</em>
            </h2>
            <p className="hero-intro">{t.intro}</p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">
                {t.view}
                <Icon name="arrow" />
              </a>
              <a className="button secondary" href="#contact">
                {t.contact}
              </a>
            </div>
          </div>
          <div className="hero-aside">
            <span className="location-index">01</span>
            <div className="social-rail">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Icon name="github" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Icon name="linkedin" />
              </a>
            </div>
            <p>{profile.location[lang]}</p>
          </div>
        </section>

        <section id="about" className="section container">
          <div className="section-heading">
            <p className="section-number">02 / {t.aboutTitle}</p>
            <h2>{t.aboutLead}</h2>
          </div>
          <div className="about-grid">
            <div className="about-copy">
              <p>{t.aboutText}</p>
              <div className="language-tags">
                <span>العربية — Native</span>
                <span>English — Fluent</span>
              </div>
            </div>
            <div className="education-card">
              <div className="education-top">
                <span>{t.degree}</span>
                <span>2020 — 2026</span>
              </div>
              <h3>{t.field}</h3>
              <p>{t.specialty}</p>
              <div className="education-bottom">
                <span>{t.university}</span>
                <span>
                  <small>{t.grade}</small>74%
                </span>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section container">
          <div className="section-heading split">
            <div>
              <p className="section-number">03 / {t.skillsTitle}</p>
              <h2>{t.skillsText}</h2>
            </div>
          </div>
          <div className="skills-grid">
            {skills.map((items, index) => (
              <article className="skill-card" key={index}>
                <span className="skill-index">0{index + 1}</span>
                <h3>{t.categories[index]}</h3>
                <div className="skill-list">
                  {items.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section container">
          <div className="section-heading split">
            <div>
              <p className="section-number">04 / {t.projectsTitle}</p>
              <h2>{t.projectsText}</h2>
            </div>
          </div>
          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-visual">
                  <span>{project.number}</span>
                  <img
                    className="project-preview"
                    src={project.image}
                    alt={`${project.title[lang]} preview`}
                  />
                </div>
                <div className="project-content">
                  <div className="project-meta">
                    <span>{project.featuredLabel}</span>
                    <span>{project.label}</span>
                  </div>
                  <h3>{project.title[lang]}</h3>
                  <p>{project.description[lang]}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Live demo"
                    >
                      {t.demo}
                      <Icon name="arrow" size={15} />
                    </a>
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="View source code"
                    >
                      {t.repo}
                      <Icon name="arrow" size={15} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="container contact-grid">
            <div className="contact-copy">
              <p className="section-number">05 / {t.contactTitle}</p>
              <h2>
                {t.contactTitle}
                <span>.</span>
              </h2>
              <p>{t.contactText}</p>
            </div>
            <form className="contact-form" onSubmit={submitForm}>
              <div className="form-row">
                <label>
                  <span>{t.formName}</span>
                  <input name="name" required />
                </label>
                <label>
                  <span>{t.formEmail}</span>
                  <input name="email" type="email" required />
                </label>
              </div>
              <label>
                <span>{t.formMessage}</span>
                <textarea name="message" rows="4" required />
              </label>
              <button className="button primary" type="submit">
                {t.send}
                <Icon name="arrow" />
              </button>
              {formStatus && (
                <p className="form-status" role="status">
                  {formStatus}
                </p>
              )}
            </form>
          </div>
          <footer className="footer container">
            <div>
              <span>{t.emailLabel}</span>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <button onClick={() => copyText(profile.email, "email")}>
                {copied === "email" ? t.copied : t.copy}
              </button>
            </div>
            <div>
              <span>{t.phoneLabel}</span>
              <a href={profile.whatsapp} target="_blank" rel="noreferrer">
                {profile.phone}
              </a>
            </div>
            <div>
              <span>{t.locationLabel}</span>
              <p>{profile.location[lang]}</p>
            </div>
            <div>
              <span>{t.social}</span>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </div>
          </footer>
        </section>
      </main>
    </>
  );
}
