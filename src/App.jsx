import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Award,
  Check,
  Code2,
  Database,
  FileText,
  Github,
  GraduationCap,
  Image,
  Languages,
  Linkedin,
  MapPin,
  Menu,
  Monitor,
  Moon,
  MousePointer2,
  Phone,
  Send,
  Sun,
  Terminal,
  Wrench,
  X,
} from "lucide-react";
import {
  certification,
  education,
  experience,
  featuredProject,
  languages,
  navigation,
  profile,
  projectFilters,
  seminars,
  skillGroups,
  strengths,
} from "./data.js";

const iconMap = {
  code: Code2,
  terminal: Terminal,
  monitor: Monitor,
  database: Database,
  file: FileText,
  image: Image,
};

function useReveal(refreshKey) {
  useEffect(() => {
    const targets = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [refreshKey]);
}

function Header({ theme, onThemeToggle }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#home" aria-label={`${profile.name}, home`} onClick={closeMenu}>
          <span className="brand-mark">{profile.initials}</span>
        <span className="brand-name">{profile.firstName}<span>.</span></span>
        </a>

        <button
          className="menu-toggle icon-button"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav className={`main-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
          {navigation.map((item) => (
            <a href={item.href} key={item.href} onClick={closeMenu}>{item.label}</a>
          ))}
          <button
            className="theme-toggle"
            type="button"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            onClick={onThemeToggle}
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            <span>{theme === "dark" ? "Light" : "Dark"}</span>
          </button>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section-shell" id="home">
      <div className="hero-grid">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> {profile.status}</div>
          <h1>
            Hi, I’m <span className="name-highlight">{profile.firstName}</span>
            <span className="hero-period">.</span>
            <br />
            <span className="hero-subtitle">Keeping tech reliable.<br className="desktop-break" /> Building useful things.</span>
          </h1>
          <p className="hero-role">{profile.title}</p>
          <p className="hero-intro">{profile.summary}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Featured project <ArrowDownRight size={17} />
            </a>
            <a className="button button-quiet" href="#experience">
              My experience <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="hero-location"><MapPin size={14} /> {profile.location}</div>
          <div className="hero-footnote">
            <span className="mono">IT SUPPORT × WEB DEVELOPMENT</span>
            <ArrowDown size={15} />
            <span className="footnote-line" />
          </div>
        </div>

        <div className="hero-art" role="img" aria-label={`Abstract geometric portrait illustration representing ${profile.name}`}>
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-dot dot-one" />
          <div className="art-dot dot-two" />
          <div className="art-cross">+</div>
          <div className="art-grid" />
          <div className="portrait-card">
            <div className="portrait-topline"><span>SUPPORT × SYSTEMS</span><span>01 — 02</span></div>
            <div className="portrait-figure">
              <div className="figure-sun" />
              <div className="figure-halo" />
              <div className="figure-head" />
              <div className="figure-neck" />
              <div className="figure-body" />
              <div className="figure-detail" />
            </div>
            <div className="portrait-caption">
              <span className="caption-mark">✳</span>
              <span>Keep systems running.<br /><strong>Make them more useful.</strong></span>
              <ArrowUpRight size={17} />
            </div>
          </div>
          <div className="art-label label-top mono">TROUBLESHOOT / BUILD</div>
          <div className="art-label label-bottom mono">PEOPLE × TECHNOLOGY</div>
        </div>
      </div>
      <div className="hero-bottom-line">
        <span>BASED IN {profile.location.toUpperCase()}</span>
        <span className="hero-bottom-center">IT SUPPORT · WEB · DATABASES</span>
        <span>AVAILABLE FOR OPPORTUNITIES</span>
      </div>
    </section>
  );
}

function ProjectAction({ href, label, icon: Icon, primary = false }) {
  const className = `button project-action${primary ? " button-primary" : " button-outline"}`;

  if (!href) {
    return (
      <button
        className={className}
        type="button"
        disabled
        title={`Add the ${label.toLowerCase()} URL in src/data.js`}
      >
        {label} <Icon size={15} />
      </button>
    );
  }

  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {label} <Icon size={15} />
    </a>
  );
}

function FeaturedProject() {
  const projectUrl = featuredProject.demo || featuredProject.github;

  return (
    <article className="featured-project reveal">
      <div className="featured-project-copy">
        <div className="project-meta">
          <span className="project-category mono">FEATURED PROJECT · {featuredProject.category.toUpperCase()}</span>
          <span className="project-number mono">WEB-BASED SYSTEM</span>
        </div>
        <h3>{featuredProject.title}</h3>
        <p className="featured-project-type">{featuredProject.type}</p>
        <p className="project-description">{featuredProject.description}</p>
        <div className="tag-list">
          {featuredProject.technologies.map((technology) => (
            <span className="tag" key={technology}>{technology}</span>
          ))}
        </div>
        <h4 className="feature-list-heading">System features</h4>
        <ul className="feature-list">
          {featuredProject.features.map((feature) => (
            <li key={feature}><Check size={14} /> {feature}</li>
          ))}
        </ul>
        <div className="project-actions">
          <ProjectAction href={projectUrl} label="View Project" icon={ArrowUpRight} primary />
          <ProjectAction href={featuredProject.github} label="GitHub" icon={Github} />
          <ProjectAction href={featuredProject.demo} label="Live Demo" icon={ArrowUpRight} />
        </div>
      </div>
      <div className="featured-project-visual">
        {featuredProject.screenshots.length > 0 ? (
          <div className="project-screenshots">
            {featuredProject.screenshots.map((screenshot) => (
              <img
                key={screenshot.src}
                src={screenshot.src}
                alt={screenshot.alt || `${featuredProject.title} screenshot`}
              />
            ))}
          </div>
        ) : (
          <div className="project-screenshot-placeholder" role="img" aria-label={`${featuredProject.title} screenshot placeholder`}>
            <div className="preview-toolbar">
              <span /><span /><span />
              <span className="preview-address">malanday-edutrack / dashboard</span>
            </div>
            <div className="preview-content">
              <div className="preview-sidebar">
                <span className="preview-monogram">ME</span>
                <span /><span /><span /><span />
              </div>
              <div className="preview-dashboard">
                <span className="preview-label mono">SCREENSHOT PLACEHOLDER</span>
                <strong>Malanday EduTrack</strong>
                <span className="preview-copy">Add your project screenshots to <code>featuredProject.screenshots</code> in <code>src/data.js</code>.</span>
                <div className="preview-stat-row"><i /><i /><i /></div>
                <div className="preview-table"><i /><i /><i /><i /></div>
              </div>
            </div>
          </div>
        )}
        <span className="preview-caption mono">
          {featuredProject.screenshots.length > 0 ? "PROJECT SCREENSHOTS" : "PREVIEW PLACEHOLDER · ADD REAL SCREENSHOTS"}
        </span>
      </div>
    </article>
  );
}

function Projects() {
  const [activeFilter, setActiveFilter] = useState(projectFilters[0]);
  useReveal(activeFilter);
  const isProjectVisible = activeFilter === projectFilters[0] || activeFilter === featuredProject.category;

  return (
    <section className="projects-section section-shell section-space" id="projects">
      <div className="section-heading reveal">
        <div>
          <span className="section-index mono">02 — SELECTED WORK</span>
          <h2>Built to <span className="serif-italic">be useful.</span></h2>
        </div>
        <p>A student records system bringing document requests, scheduling, and verification together.</p>
      </div>
      <div className="project-toolbar">
        <div className="filter-list" role="group" aria-label="Filter projects by category">
          {projectFilters.map((filter) => (
            <button
              className={`filter-button${activeFilter === filter ? " active" : ""}`}
              type="button"
              key={filter}
              aria-pressed={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
        <span className="project-count mono">{isProjectVisible ? "01" : "00"} PROJECTS</span>
      </div>
      {isProjectVisible ? (
        <FeaturedProject />
      ) : (
        <p className="empty-projects" role="status">No projects in this category yet. More verified work will be added here.</p>
      )}
    </section>
  );
}

function Experience() {
  return (
    <section className="experience-section section-space" id="experience">
      <div className="section-shell">
        <div className="section-heading reveal">
          <div>
            <span className="section-index mono">01 — EXPERIENCE & EDUCATION</span>
            <h2>Reliable support.<br /><span className="serif-italic">Real-world systems.</span></h2>
          </div>
          <p>Open to opportunities including {profile.targetRoles.join(", ")}.</p>
        </div>
        <div className="experience-layout">
          <article className="experience-card reveal">
            <div className="experience-card-top">
              <span className="experience-icon"><Wrench size={19} /></span>
              <span className="mono">IT EXPERIENCE</span>
              <span className="experience-period mono">{experience.period}</span>
            </div>
            <h3>{experience.role}</h3>
            <p className="experience-organization">{experience.organization}</p>
            <ul className="responsibility-list">
              {experience.responsibilities.map((responsibility) => (
                <li key={responsibility}>{responsibility}</li>
              ))}
            </ul>
          </article>
          <div className="education-column">
            <div className="education-heading">
              <GraduationCap size={19} />
              <h3>Education</h3>
            </div>
            <div className="education-list">
              {education.map((item, index) => (
                <article className="education-item reveal" key={item.institution}>
                  <span className="education-marker">{index === 0 ? "01" : `0${index + 1}`}</span>
                  <div>
                    <span className="education-period mono">{item.period}</span>
                    <h4>{item.qualification}</h4>
                    <p>{item.institution}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="skills-section section-space" id="skills">
      <div className="section-shell">
        <div className="section-heading reveal">
          <div>
            <span className="section-index mono">03 — TECHNICAL SKILLS</span>
            <h2>Support the system.<br /><span className="serif-italic">Build what’s next.</span></h2>
          </div>
          <p>My skills span hands-on support, computer systems servicing, web development, and database tools.</p>
        </div>
        <div className="skills-layout">
          <div className="skills-aside reveal">
            <div className="skills-aside-mark"><Wrench size={24} strokeWidth={1.4} /></div>
            <span className="mono">TWO COMPLEMENTARY STRENGTHS</span>
            <p>IT support and computer systems servicing keep technology reliable. Web development and database management help make it useful.</p>
            <a href="#contact">Discuss an opportunity <ArrowUpRight size={15} /></a>
          </div>
          <div className="skill-groups">
            {skillGroups.map((group, index) => {
              const Icon = iconMap[group.icon];
              return (
                <article className="skill-group reveal" key={group.title}>
                  <div className="skill-group-title">
                    <span className="skill-group-icon"><Icon size={18} strokeWidth={1.6} /></span>
                    <h3>{group.title}</h3>
                    <span className="skill-group-index mono">0{index + 1}</span>
                  </div>
                  <div className="skill-tags">
                    {group.skills.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Credentials() {
  return (
    <section className="credentials-section section-space" id="credentials">
      <div className="section-shell">
        <div className="section-heading reveal">
          <div>
            <span className="section-index mono">04 — CERTIFICATION & LEARNING</span>
            <h2>Learning that<br /><span className="serif-italic">keeps moving.</span></h2>
          </div>
          <p>Formal certification, professional seminars, and strengths I bring to a team.</p>
        </div>
        <div className="credentials-layout">
          <div className="credentials-main">
            <article className="certification-card reveal">
              <span className="certification-icon"><Award size={23} /></span>
              <span className="mono">CERTIFICATION · {certification.year}</span>
              <h3>{certification.title}</h3>
              <p>{certification.issuer} — Technical Education and Skills Development Authority</p>
            </article>
            <article className="seminars-card reveal">
              <div className="credential-subheading">
                <span className="credential-icon"><FileText size={17} /></span>
                <h3>Seminars & learning</h3>
              </div>
              <ul className="seminar-list">
                {seminars.map((seminar) => (
                  <li key={seminar}><ArrowUpRight size={14} /> {seminar}</li>
                ))}
              </ul>
            </article>
          </div>
          <aside className="credentials-aside reveal">
            <div className="credential-subheading">
              <span className="credential-icon"><Languages size={17} /></span>
              <h3>Languages</h3>
            </div>
            <div className="language-list">
              {languages.map((language) => (
                <div className="language-item" key={language.name}>
                  <span>{language.name}</span>
                  <span className="mono">{language.proficiency}</span>
                </div>
              ))}
            </div>
            <div className="strengths-divider" />
            <div className="credential-subheading">
              <span className="credential-icon"><Check size={17} /></span>
              <h3>Additional strengths</h3>
            </div>
            <ul className="strength-list">
              {strengths.map((strength) => <li key={strength}>{strength}</li>)}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const socialLinks = [
    { label: "LinkedIn", href: profile.links.linkedin, icon: Linkedin },
    { label: "GitHub", href: profile.links.github, icon: Github },
    { label: "Facebook", href: profile.links.facebook, icon: MousePointer2 },
  ].filter((link) => link.href);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="contact-section section-space" id="contact">
      <div className="section-shell">
        <div className="contact-top reveal">
          <span className="section-index mono">05 — SAY HELLO</span>
          <span className="contact-spark">✳</span>
        </div>
        <div className="contact-layout">
          <div className="contact-copy reveal">
            <h2>Let’s build<br /><span className="serif-italic">something</span><br />together.</h2>
            <p>Have an opportunity, a project idea, or just want to talk tech? My inbox is always open.</p>
            <button className="email-copy" type="button" onClick={copyEmail}>
              <span className="mono">EMAIL ME</span>
              <span>{profile.email}</span>
              {copied ? <Check size={17} /> : <ArrowUpRight size={17} />}
            </button>
            <a className="phone-contact" href={`tel:${profile.phone.replaceAll(" ", "")}`}>
              <Phone size={15} /> {profile.phone}
            </a>
            {socialLinks.length > 0 ? (
              <div className="social-links">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <a href={href} key={label} target="_blank" rel="noreferrer">
                    <Icon size={16} /> {label} <ArrowUpRight size={13} />
                  </a>
                ))}
              </div>
            ) : (
              <p className="social-placeholder">Add your social profile URLs in <code>src/data.js</code>.</p>
            )}
          </div>
          <div className="contact-form-wrap reveal">
            {submitted ? (
              <div className="form-feedback" role="status">
                <span className="feedback-icon"><Check size={23} /></span>
                <h3>Your message is ready to go.</h3>
                <p>This demo form isn’t connected to a sending service yet, so nothing was sent. Please email me directly at <a href={`mailto:${profile.email}`}>{profile.email}</a>.</p>
                <button className="button button-outline" type="button" onClick={() => setSubmitted(false)}>Back to the form</button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-heading">
                  <h3>Send a note</h3>
                  <span className="mono">I’LL BE IN TOUCH</span>
                </div>
                <label>
                  <span>Your name</span>
                  <input type="text" name="name" autoComplete="name" placeholder="How should I call you?" required maxLength={100} />
                </label>
                <label>
                  <span>Email address</span>
                  <input type="email" name="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} />
                </label>
                <label>
                  <span>Subject</span>
                  <input type="text" name="subject" placeholder="What’s on your mind?" required maxLength={150} />
                </label>
                <label>
                  <span>Message</span>
                  <textarea name="message" rows="4" placeholder="Tell me a little about it..." required maxLength={3000} />
                </label>
                <button className="button button-primary form-submit" type="submit">
                  Prepare message <Send size={16} />
                </button>
                <p className="form-disclaimer">This form is a front-end demo and does not send or store your message.</p>
              </form>
            )}
          </div>
        </div>
        <footer className="site-footer">
          <a className="footer-brand" href="#home">{profile.initials}<span>.</span></a>
          <span>DESIGNED WITH CURIOSITY · {new Date().getFullYear()}</span>
          <a className="back-top" href="#home">BACK TO TOP <ArrowUpRight size={13} /></a>
        </footer>
      </div>
    </section>
  );
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("portfolio-theme") === "light" ? "light" : "dark";
    } catch {
      return document.documentElement.dataset.theme === "light" ? "light" : "dark";
    }
  });

  useReveal();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // Theme still applies for this visit when storage is unavailable.
    }
  }, [theme]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header theme={theme} onThemeToggle={() => setTheme((current) => current === "dark" ? "light" : "dark")} />
      <main id="main">
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Credentials />
        <Contact />
      </main>
    </>
  );
}
