
import { useState } from "react";
import "./App.css";

const projects = [
  {
    number: "01",
    name: "Kamalamai Medical",
    type: "WEBSITE REFERENCE",
    description:
      "A healthcare website reference featuring clinic information, medical services and patient contact details.",
    tags: ["Healthcare", "Website Reference"],
    link: "https://kamalamai-medical-website.vercel.app",
    label: "Reference",
  },
  {
    number: "02",
    name: "The Modern Table",
    type: "WEBSITE CONCEPT",
    description:
      "A restaurant website concept focused on clean layouts, menu presentation and a simple browsing experience.",
    tags: ["Restaurant", "UI Design"],
    link: "",
    label: "Concept",
  },
  {
    number: "03",
    name: "Flowspace",
    type: "WEBSITE CONCEPT",
    description:
      "A modern SaaS landing page concept designed to present a digital product in a clear and organised way.",
    tags: ["SaaS", "Landing Page"],
    link: "",
    label: "Concept",
  },
  {
    number: "04",
    name: "Creative Profile",
    type: "WEBSITE CONCEPT",
    description:
      "A personal portfolio concept exploring typography, minimal design and structured content.",
    tags: ["Portfolio", "Frontend"],
    link: "",
    label: "Concept",
  },
];

const services = [
  {
    number: "01",
    name: "Frontend Development",
    description: "Responsive and functional websites built with modern frontend technologies.",
  },
  {
    number: "02",
    name: "Website Design",
    description: "Clean layouts, thoughtful typography and user-friendly interfaces.",
  },
  {
    number: "03",
    name: "AI-Assisted Development",
    description: "Using AI tools to explore ideas, improve workflows and support development.",
  },
  {
    number: "04",
    name: "Landing Pages",
    description: "Focused web pages that present products, services and ideas clearly.",
  },
];

const journey = [
  {
    number: "01",
    title: "The Beginning",
    description:
      "It started with curiosity about computers and technology. I wanted to understand how websites and digital products actually work.",
  },
  {
    number: "02",
    title: "Learning and Exploring",
    description:
      "I began exploring frontend development, programming and different AI tools. Every new project became an opportunity to learn something.",
  },
  {
    number: "03",
    title: "Turning Ideas into Projects",
    description:
      "I started creating website concepts and experimenting with layouts, code and digital experiences.",
  },
  {
    number: "04",
    title: "Building Creative Stack",
    description:
      "Creative Stack became a place to bring my ideas together and keep improving through real projects and continuous learning.",
  },
];

const process = [
  {
    number: "01",
    title: "Understand",
    description: "Start by understanding the idea, its purpose and the people it is for.",
  },
  {
    number: "02",
    title: "Plan",
    description: "Organise the content, structure and direction of the website.",
  },
  {
    number: "03",
    title: "Create",
    description: "Build the experience using frontend technologies and AI-assisted tools.",
  },
  {
    number: "04",
    title: "Improve",
    description: "Test the result, fix issues and make the experience better.",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell" id="top">
      <header className="navbar">
        <a href="#top" className="brand" onClick={closeMenu}>
          <img
            src="/logo.png"
            alt="Creative Stack logo"
            className="brand-logo"
          />
          <span>creative<span className="brand-light">stack</span></span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#journey" onClick={closeMenu}>Journey</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#contact" className="nav-contact" onClick={closeMenu}>
            Let's talk <span>↗</span>
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot"></span>
              FOUNDED BY MD AYAAN
            </div>

            <h1>
              Ideas into
              <br />
              digital <span>experiences.</span>
            </h1>

            <p className="hero-description">
              Creative Stack is my space for exploring frontend development,
              technology and AI-assisted creativity — turning ideas into
              thoughtful digital experiences.
            </p>

            <div className="hero-actions">
              <a href="#work" className="button button-primary">
                Explore projects <span>↗</span>
              </a>
              <a href="#about" className="text-link">
                Discover my story <span>→</span>
              </a>
            </div>
          </div>

          <div className="hero-side">
            <span className="hero-index">INDEPENDENT CREATIVE PROJECT</span>
            <div className="hero-note">
              <span className="note-line"></span>
              <p>BUILD.<br />CREATE.<br />INNOVATE.</p>
            </div>
            <span className="hero-bottom-note">A JOURNEY IN PROGRESS</span>
          </div>

          <div className="hero-footer">
            <span>FRONTEND DEVELOPMENT</span>
            <span>DESIGN & TECHNOLOGY</span>
            <a href="#work">SCROLL TO EXPLORE ↓</a>
          </div>
        </section>

        <section className="banner-section section-wrap">
          <img
            src="/banner.png"
            alt="Creative Stack brand banner"
            className="brand-banner"
          />
        </section>

        <section className="intro-strip">
          <div className="intro-inner section-wrap">
            <p>IDEAS INTO DIGITAL EXPERIENCES.</p>
            <p>BUILD. CREATE. INNOVATE.</p>
            <p>FOUNDED BY MD AYAAN.</p>
          </div>
        </section>

        <section className="section-block section-wrap" id="work">
          <div className="section-heading">
            <div>
              <span className="section-label">01 / SELECTED WORK</span>
              <h2>Projects & <span>experiments.</span></h2>
            </div>
            <p className="section-aside">
              A collection of website concepts, learning projects and
              references from my development journey.
            </p>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className={`project-visual visual-${project.number}`}>
                  <div className="visual-top">
                    <span>CREATIVE STACK</span>
                    <span>{project.number}</span>
                  </div>
                  <div className="visual-center">
                    <span className="visual-small">{project.type}</span>
                    <h3>{project.name}</h3>
                    <span className="visual-arrow">↗</span>
                  </div>
                  <div className="visual-bottom">
                    <span>PROJECT PREVIEW</span>
                    <span>{project.label.toUpperCase()}</span>
                  </div>
                </div>

                <div className="project-info">
                  <div className="project-title-row">
                    <div>
                      <span className="project-type">{project.type}</span>
                      <h3>{project.name}</h3>
                    </div>
                    <span className="reference-label">{project.label}</span>
                  </div>

                  <p>{project.description}</p>

                  <div className="tag-row">
                    {project.tags.map((tag) => (
                      <span className="tag" key={tag}>{tag}</span>
                    ))}
                  </div>

                  {project.link && (
                    <a
                      className="project-link"
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Visit website <span>↗</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          <p className="work-note">
            Note: Concepts are independent practice projects. Kamalamai
            Medical is included as a website reference and is not presented
            as a Creative Stack client project.
          </p>
        </section>

        <section className="section-block services-section" id="services">
          <div className="section-wrap">
            <div className="section-heading">
              <div>
                <span className="section-label">02 / WHAT I EXPLORE</span>
                <h2>Areas of <span>focus.</span></h2>
              </div>
              <p className="section-aside">
                The skills and areas I am learning and developing through
                hands-on projects.
              </p>
            </div>

            <div className="services-list">
              {services.map((service) => (
                <article className="service-row" key={service.number}>
                  <span className="service-number">{service.number}</span>
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                  <span className="service-arrow">↗</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-block journey-section" id="journey">
          <div className="section-wrap">
            <div className="section-heading">
              <div>
                <span className="section-label">03 / THE STORY</span>
                <h2>A journey of <span>curiosity.</span></h2>
              </div>
            </div>

            <div className="journey-intro">
              <p>
                Creative Stack did not begin as a big company idea. It began
                with a simple interest in computers, a desire to learn and
                the excitement of creating something of my own.
              </p>
            </div>

            <div className="journey-list">
              {journey.map((item) => (
                <article className="journey-item" key={item.number}>
                  <span className="journey-number">{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>

            <div className="journey-ending">
              <span>THIS IS JUST THE BEGINNING</span>
              <p>Keep learning. Keep building. Keep creating.</p>
            </div>
          </div>
        </section>

        <section className="section-block about-section section-wrap" id="about">
          <div className="about-left">
            <span className="section-label">04 / ABOUT THE FOUNDER</span>
            <h2>Curious mind.<br /><span>Creative approach.</span></h2>
          </div>

          <div className="about-right">
            <p className="about-name">MD AYAAN</p>
            <p className="about-role">FOUNDER · CREATIVE STACK</p>
            <p>
              I am a student interested in computers, technology, frontend
              development and artificial intelligence. I enjoy exploring
              how digital products are made and experimenting with ideas
              through code.
            </p>
            <p>
              Creative Stack is my personal learning and creation space.
              It represents my journey of developing skills, building
              projects and discovering what technology can make possible.
            </p>
          </div>
        </section>

        <section className="section-block process-section">
          <div className="section-wrap">
            <div className="section-heading">
              <div>
                <span className="section-label">05 / MY APPROACH</span>
                <h2>From thought <span>to build.</span></h2>
              </div>
            </div>

            <div className="process-grid">
              {process.map((item) => (
                <article key={item.number}>
                  <span>{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <span className="section-label">06 / GET IN TOUCH</span>
          <h2>Have an idea?<br /><span>Let's connect.</span></h2>
          <p>
            Have a question, suggestion or an interesting idea?
            You can reach out by email.
          </p>
          <a
            href="mailto:creativestackofficial@gmail.com"
            className="button button-primary contact-button"
          >
            creativestackofficial@gmail.com <span>↗</span>
          </a>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-inner section-wrap">
          <a href="#top" className="brand footer-brand">
            <img src="/logo.png" alt="" className="brand-logo" />
            <span>creative<span className="brand-light">stack</span></span>
          </a>

          <p>Ideas into Digital Experiences.</p>

          <a href="#top" className="back-top">BACK TO TOP ↑</a>

          <span className="copyright">
            © {new Date().getFullYear()} CREATIVE STACK · MD AYAAN
          </span>
        </div>
      </footer>
    </div>
  );
}

export default App;
