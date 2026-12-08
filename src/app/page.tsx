"use client";

import Image from "next/image";
import { useState } from "react";

const content = {
  en: {
    nav: ["Home", "About", "Projects", "Experience", "Skills", "Contact"],
    eyebrow: "COMPUTER ENGINEER · AI & BACKEND",
    intro: "Hi, I’m Meryem Sıla Fidan.",
    titleStart: "I build",
    titleAccent: "AI-powered",
    titleEnd: "software solutions.",
    description:
      "I work on AI applications, backend systems, and automation, building practical software solutions to solve real-world problems.",
    projectsButton: "Explore my work",
    contactButton: "Get in touch",
    availability: "Open to opportunities",
    currently: "Currently focused on",
    focus: ["AI & LLM applications", "Backend engineering", "Workflow automation"],
    selected: "SELECTED WORK",
    projectsTitle: "Projects with a purpose.",
    projectsDescription:
      "A selection of projects exploring intelligent applications, reliable APIs, and useful automation.",
    viewProject: "Project overview",
    skillsLabel: "TOOLS I WORK WITH",
    contactTitle: "Have a good problem to solve?",
    contactText: "I’m open to junior engineering roles and opportunities to build useful products.",
    footer: "Designed and built with care.",
    projects: [
      {
        number: "01",
        type: "AI · WEB APPLICATION",
        name: "SmartHealth",
        subtitle: "AI-Powered Psychological Patient Tracking & Referral System",
        description:
          "A web-based undergraduate capstone project designed to support psychological symptom assessment and specialist referral. It combines AI-assisted conversations, rule-based risk analysis, psychological tests, and patient management features in a single platform.",
        url: "https://github.com/nezihakrgl/HastaTakipSistemiProje",
        stack: ["Python",
          "Flask",
          "SQLAlchemy",
          "SQLite",
          "n8n",
          "OpenAI API",],
        accent: "rose",
      },
      {
        number: "02",
        type: "BACKEND · API",
        name: "Digital Evidence",
        subtitle: "Investigation API",
        description:
          "A backend API for managing digital-evidence investigation records, built with FastAPI, PostgreSQL, and Docker.",
        url: "https://github.com/silafidan/digital-investigation-platform",
        stack: ["FastAPI", "PostgreSQL", "Docker", "SQLAlchemy"],
        accent: "wine",
      },
      {
        number: "03",
        type: "AUTOMATION · LLM",
        name: "",
        subtitle: "Content workflow automation",
        description:
          "An n8n workflow designed to collect, verify, and generate newsletter content with LLM-assisted steps.",
        stack: ["n8n", "LLM", "Automation", "APIs"],
        accent: "blush",
      },
    ],
  },
  tr: {
    nav: ["Ana Sayfa", "Hakkımda", "Projeler", "Deneyim", "Beceriler", "İletişim"],
    eyebrow: "BİLGİSAYAR MÜHENDİSİ · YAPAY ZEKÂ & BACKEND",
    titleStart: "Yapay zekâ",
    titleAccent: "ve yazılım",
    titleEnd: "çözümleri geliştiriyorum.",
    intro: "Merhaba, ben Meryem Sıla Fidan.",
    description:
      "Yapay zekâ uygulamaları, backend sistemleri ve otomasyonlar üzerine çalışıyor; gerçek problemlere yönelik işlevsel yazılımlar geliştiriyorum.",
    projectsButton: "Projelerimi keşfet",
    contactButton: "İletişime geç",
    availability: "Yeni fırsatlara açık",
    currently: "Odaklandığım alanlar",
    focus: ["AI ve LLM uygulamaları", "Backend geliştirme", "İş akışı otomasyonu"],
    selected: "SEÇİLMİŞ ÇALIŞMALAR",
    projectsTitle: "Amacı olan projeler.",
    projectsDescription:
      "Akıllı uygulamalar, güvenilir API’ler ve işlevsel otomasyonlar üzerine geliştirdiğim projelerden bir seçki.",
    viewProject: "Proje özeti",
    skillsLabel: "KULLANDIĞIM TEKNOLOJİLER",
    contactTitle: "Birlikte çözecek güzel bir problem mi var?",
    contactText: "Junior mühendislik pozisyonlarına ve faydalı ürünler geliştirebileceğim fırsatlara açığım.",
    footer: "Özenle tasarlandı ve geliştirildi.",
    projects: [
      {
        number: "01",
        type: "AI · PSİKOLOJİK SAĞLIK",
        name: "SmartHealth",
        subtitle: "Yapay Zekâ Destekli Psikolojik Hasta Takip ve Yönlendirme Sistemi",
        description:
          "Psikolojik belirtilerin değerlendirilmesini ve uygun uzmanlık alanlarına yönlendirmeyi desteklemek amacıyla geliştirilen web tabanlı bir lisans bitirme projesi. Yapay zekâ destekli sohbet, kural tabanlı risk analizi, psikolojik testler ve hasta takip modüllerini tek bir platformda birleştirir.",
        stack: ["Python",
          "Flask",
          "SQLAlchemy",
          "SQLite",
          "n8n",
          "OpenAI API",],
        accent: "rose",
      },

      {
        number: "02",
        type: "BACKEND · API · IN DEVELOPMENT",
        name: "Digital Evidence",
        subtitle: "Digital Evidence Investigation API",
        description:
          "A digital evidence investigation API currently under development. Built with FastAPI, PostgreSQL, SQLAlchemy, and Docker to manage investigation records and support structured evidence review workflows.",
        url: "https://github.com/silafidan/digital-investigation-platform",

        stack: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic", "Docker"],
        accent: "wine",
      },

      {
        number: "03",
        type: "OTOMASYON · LLM",
        name: "",
        subtitle: "İçerik iş akışı otomasyonu",
        description:
          "",
        stack: ["n8n", "LLM", "Otomasyon", "API"],
        accent: "blush",
      },
    ],
  },
};

const skills = ["Python", "FastAPI", "Flask", "PostgreSQL", "Docker", "SQLAlchemy", "LLMs", "Prompt Engineering", "n8n", "TypeScript"];

export default function Home() {
  const [language, setLanguage] = useState<"en" | "tr">("en");
  const t = content[language];

  return (
    <main className="min-h-screen overflow-hidden bg-[#fffdfb] text-[#211516]">
      <header className="site-header">
        <a href="#home" className="wordmark">Meryem Sıla Fidan<span>•</span></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {t.nav.map((item, i) => (
            <a key={item} href={["#home", "#about", "#projects", "#about", "#skills", "#contact"][i]}>{item}</a>
          ))}
        </nav>
        <div className="header-actions">
          <div className="language-switch" aria-label="Language">
            <button className={language === "en" ? "active" : ""} onClick={() => setLanguage("en")}>EN</button>
            <button className={language === "tr" ? "active" : ""} onClick={() => setLanguage("tr")}>TR</button>
          </div>
          <a className="header-contact" href="#contact">{t.contactButton} <span>↗</span></a>
        </div>
      </header>

      <section id="home" className="hero-section">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" />{t.eyebrow}</div>
          <p className="hero-intro">{t.intro}</p>
          <h1>{t.titleStart}<br /><em>{t.titleAccent}</em> {t.titleEnd}</h1>
          <p className="hero-description">{t.description}</p>
          <div className="hero-buttons">
            <a className="button-primary" href="#projects">{t.projectsButton}<span>↗</span></a>
            <a className="button-secondary" href="#contact">{t.contactButton}</a>
          </div>
          <div className="social-line">
            <span className="social-label">FIND ME ONLINE</span>
            <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href="mailto:silafidan40@gmail.com">Email ↗</a>
          </div>
        </div>

        <div className="hero-art" aria-label="Illustrated avatar">
          <div className="avatar-halo" />
          <div className="avatar-frame">
            <Image src="/avatar.png" alt="Illustrated portrait avatar of Meryem Sıla Fidan" width={520} height={520} priority />
          </div>
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="floating-note"><span className="note-dot" />{t.availability}</div>
          <div className="hero-index"><span>01</span> / ENGINEERING WITH INTENT</div>
          <div className="hero-side-note">Turning ideas<br />into impact.</div>
        </div>
      </section>

      <section className="focus-strip" aria-label="Areas of focus">
        {t.focus.map((item, i) => (
          <div className="focus-item" key={item}>
            <span className="focus-number">0{i + 1}</span>
            <span>{item}</span>
            <span className="focus-arrow">↗</span>
          </div>
        ))}
      </section>

      <section id="projects" className="projects-section">
        <div className="section-heading">
          <div>
            <p className="section-kicker">{t.selected}</p>
            <h2>{t.projectsTitle}</h2>
          </div>
          <p className="section-description">{t.projectsDescription}</p>
        </div>
        <div className="project-grid">
          {t.projects.map((project) => (
            <article className={`project-card ${project.accent}`} key={project.number}>
              <div className="project-visual">
                <div className="visual-topline"><span>{project.number} / CASE STUDY</span><span>↗</span></div>
                <div className="visual-window">
                  <div className="window-sidebar"><i /><i /><i /><i /></div>
                  <div className="window-content">
                    <div className="window-heading" />
                    <div className="window-row wide" />
                    <div className="window-row" />
                    <div className="window-stats"><b /><b /><b /></div>
                    <div className="window-chart"><i /><i /><i /><i /><i /><i /></div>
                  </div>
                </div>
                <span className="project-type">{project.type}</span>
              </div>
              <div className="project-copy">
                <div className="project-title-line"><span className="project-number">{project.number}</span><span className="project-open">↗</span></div>
                <h3>{project.name}</h3>
                <h4>{project.subtitle}</h4>
                <p>{project.description}</p>
                <div className="tag-list">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <a
                  className="project-link"
                  href={
                    project.number === "01"
                      ? "/projects/smarthealth"
                      : project.number === "02"
                        ? "/projects/digital-evidence"
                        : project.url || "#"
                  }
                  target={project.number === "03" ? "_blank" : undefined}
                  rel={project.number === "03" ? "noreferrer" : undefined}
                >
                  {t.viewProject}
                  <span>↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
        <p className="project-note">* Project descriptions and links can be refined to match the final public repositories.</p>
      </section>


      <section id="skills" className="skills-section">
        <p className="section-kicker">{t.skillsLabel}</p>
        <div className="skills-list">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
      </section>

      <section id="contact" className="contact-section">
        <div className="contact-orb" />
        <p className="section-kicker">LET’S BUILD SOMETHING USEFUL</p>
        <h2>{t.contactTitle}</h2>
        <p>{t.contactText}</p>
        <a className="button-light" href="mailto:hello@example.com">silafidan40@gmail.com <span>↗</span></a>
      </section>

      <footer className="site-footer">
        <a href="#home" className="wordmark">Meryem Sıla Fidan<span>•</span></a>
        <p>© 2026 · {t.footer}</p>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}
