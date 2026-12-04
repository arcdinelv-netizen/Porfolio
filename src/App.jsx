import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  Code2,
  Database,
  FileText,
  GraduationCap,
  Home,
  Image,
  Languages,
  Mail,
  MapPin,
  Monitor,
  Moon,
  MousePointer2,
  Phone,
  BriefcaseBusiness,
  Sun,
  Terminal,
  UserRound,
  Wrench,
} from "lucide-react";
import {
  certification,
  education,
  experience,
  languages,
  navigation,
  profile,
  projectFilters,
  projects,
  seminars,
  skillGroups,
  strengths,
} from "./data.js";
import ProjectCard from "./ProjectCard.jsx";
import ProjectDetails from "./ProjectDetails.jsx";

const iconMap = {
  code: Code2,
  terminal: Terminal,
  monitor: Monitor,
  database: Database,
  file: FileText,
  image: Image,
};

const mobileNavigationItems = [
  { label: "Home", href: "#home", icon: Home, section: "home" },
  { label: "Projects", href: "#projects", icon: BriefcaseBusiness, section: "projects" },
  { label: "Skills", href: "#skills", icon: Wrench, section: "skills" },
  { label: "About", href: "#experience", icon: UserRound, section: "experience" },
  { label: "Contact", href: "#contact", icon: Mail, section: "contact" },
];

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

function Header({ theme, onThemeToggle, isProjectPage, onNavigate }) {
  const headerNavigation = isProjectPage
    ? [{ label: "All Projects", href: "/#projects" }]
    : navigation;

  const handleNavigation = (event, href) => {
    if (href.startsWith("/")) {
      event.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <a
          className="brand"
          href={isProjectPage ? "/#projects" : "#home"}
          aria-label={`${profile.name}, home`}
          onClick={(event) => handleNavigation(event, isProjectPage ? "/#projects" : "#home")}
        >
          <span className="brand-mark">
            <img
              src="/favicon/arc%20logo.png"
              alt=""
              onError={(event) => event.currentTarget.remove()}
            />
          </span>
        <span className="brand-name">{profile.firstName}<span>.</span></span>
        </a>

        <nav className="main-nav" aria-label="Main navigation">
          {headerNavigation.map((item) => (
            <a href={item.href} key={item.href} onClick={(event) => handleNavigation(event, item.href)}>{item.label}</a>
          ))}
        </nav>
        <button
        className="theme-toggle"
        type="button"
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        onClick={onThemeToggle}
        >
        {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
    </header>
  );
}

function MobileNavigation() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = mobileNavigationItems
      .map(({ section }) => document.getElementById(section))
      .filter(Boolean);

    if (!("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visibleSections[0]) setActiveSection(visibleSections[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="mobile-bottom-nav" aria-label="Section navigation">
      {mobileNavigationItems.map(({ label, href, icon: Icon, section }) => (
        <a
        className={`mobile-nav-item${activeSection === section ? " is-active" : ""}`}
        href={href}
        key={section}
        aria-current={activeSection === section ? "location" : undefined}
        >
        <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
        <span>{label}</span>
        </a>
      ))}
    </nav>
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
              All projects <ArrowDownRight size={17} />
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

        <div className="hero-art" role="img" aria-label={`Portrait of ${profile.name}`}>
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-dot dot-one" />
          <div className="art-dot dot-two" />
          <div className="art-cross">+</div>
          <div className="art-grid" />
          <div className="portrait-card">
            <div className="portrait-topline"><span>BS INFORMATION TECHNOLOGY</span><span>2026</span></div>
            <div className="portrait-figure">
              <img
                src="/assets/profile-pictures/DSC04516.JPG"
                alt={profile.name}
              />
            </div>
            <div className="portrait-caption">
              <span className="caption-mark">✳</span>
              <span>PAMANTASAN NG LUNGSOD NG VALENZUELA<br /><strong>V.I.T.S.</strong></span>
              <ArrowUpRight size={17} />
            </div>
          </div>
          <div className="art-label label-top mono">TROUBLESHOOT / BUILD</div>
          <div className="art-label label-bottom mono">PEOPLE × TECHNOLOGY</div>
        </div>
      </div>
      <div className="hero-bottom-line">
        <span>Keep systems running.<br /><strong>Make them more useful.</strong></span>
        <span className="hero-bottom-center">IT SUPPORT · WEB · DATABASES</span>
        <span>AVAILABLE FOR OPPORTUNITIES</span>
      </div>
    </section>
  );
}

function Projects({ onNavigate }) {
  const [activeFilter, setActiveFilter] = useState(projectFilters[0]);
  const [canScrollBackward, setCanScrollBackward] = useState(false);
  const [canScrollForward, setCanScrollForward] = useState(false);
  const projectGridRef = useRef(null);
  useReveal(activeFilter);
  const visibleProjects = activeFilter === projectFilters[0]
    ? projects
    : projects.filter((project) => (project.filterCategory || project.category) === activeFilter);

  useEffect(() => {
    const projectGrid = projectGridRef.current;
    if (!projectGrid) return;

    const updateNavigation = () => {
      const maxScroll = projectGrid.scrollWidth - projectGrid.clientWidth;
      setCanScrollBackward(projectGrid.scrollLeft > 1);
      setCanScrollForward(maxScroll - projectGrid.scrollLeft > 1);
    };

    projectGrid.scrollLeft = 0;
    updateNavigation();
    projectGrid.addEventListener("scroll", updateNavigation, { passive: true });
    window.addEventListener("resize", updateNavigation);
    return () => {
      projectGrid.removeEventListener("scroll", updateNavigation);
      window.removeEventListener("resize", updateNavigation);
    };
  }, [activeFilter, visibleProjects.length]);

  const moveCarousel = (direction) => {
    const projectGrid = projectGridRef.current;
    const firstCard = projectGrid?.firstElementChild;
    if (!projectGrid || !firstCard) return;

    const gap = Number.parseFloat(window.getComputedStyle(projectGrid).columnGap) || 0;
    const distance = firstCard.getBoundingClientRect().width + gap;
    const maxScroll = projectGrid.scrollWidth - projectGrid.clientWidth;
    projectGrid.scrollTo({
      left: Math.max(0, Math.min(projectGrid.scrollLeft + direction * distance, maxScroll)),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };

  const handleCarouselKeyDown = (event) => {
    if (event.target !== event.currentTarget) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      moveCarousel(event.key === "ArrowLeft" ? -1 : 1);
    }
  };

  return (
    <section className="projects-section section-shell section-space" id="projects">
      <div className="section-heading reveal">
        <div>
          <span className="section-index mono">02 — CREATIVE STUDIO</span>
          <h2>All <span className="serif-italic">projects.</span></h2>
        </div>
        <p>Selected web, app development, graphic design, and interactive work.</p>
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
        <span className="project-count mono">{String(visibleProjects.length).padStart(2, "0")} PROJECTS</span>
      </div>
      <div className="project-carousel">
        <button
          className="project-carousel-button icon-button"
          type="button"
          aria-label="Previous projects"
          disabled={!canScrollBackward}
          onClick={() => moveCarousel(-1)}
        >
          <ArrowLeft size={18} />
        </button>
        <div
          className="project-grid"
          ref={projectGridRef}
          tabIndex={canScrollBackward || canScrollForward ? 0 : -1}
          aria-label="All projects"
          onKeyDown={handleCarouselKeyDown}
        >
          {visibleProjects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index}
              onNavigate={onNavigate}
            />
          ))}
        </div>
        <button
          className="project-carousel-button icon-button"
          type="button"
          aria-label="Next projects"
          disabled={!canScrollForward}
          onClick={() => moveCarousel(1)}
        >
          <ArrowRight size={18} />
        </button>
      </div>
      {visibleProjects.length === 0 && (
        <p className="empty-projects" role="status">No verified projects in this category yet.</p>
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
  const [copied, setCopied] = useState(false);
  const socialLinks = [
    { label: "Facebook", href: "https://www.facebook.com/arcdinelvalenzuela1/", icon: MousePointer2 },
  ];

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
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
            <div className="social-links">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a href={href} key={label} target="_blank" rel="noreferrer">
                  <Icon size={16} /> {label} <ArrowUpRight size={13} />
                </a>
              ))}
            </div>
          </div>
          <div className="contact-form-wrap reveal">
            <div className="contact-form resume-download">
              <div className="form-heading">
                <h3>Download My Resume</h3>
                <span className="mono">PDF DOCUMENT</span>
              </div>
              <p>View my experience, skills, education, and technical qualifications.</p>
              <a className="button button-primary form-submit" href={profile.resumeUrl} download>
                Download Resume <ArrowDownRight size={16} />
              </a>
            </div>
          </div>
        </div>
        <footer className="site-footer">
          <a className="footer-brand" href="#home" aria-label={`${profile.name}, back to top`}>
            <span className="footer-logo-mark">
              <img
                src="/favicon/arc%20logo.png"
                alt=""
                onError={(event) => event.currentTarget.remove()}
              />
            </span>
            <span className="footer-logo-dot">.</span>
          </a>
          <span>DESIGNED WITH CURIOSITY · {new Date().getFullYear()}</span>
          <a className="back-top" href="#home">BACK TO TOP <ArrowUpRight size={13} /></a>
        </footer>
      </div>
    </section>
  );
}

export default function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname);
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

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigateTo = (href) => {
    window.history.pushState({}, "", href);
    setPathname(window.location.pathname);
  };

  const projectSlug = pathname.match(/^\/projects\/([^/]+)\/?$/)?.[1];
  const activeProject = projects.find((project) => project.slug === projectSlug);
  const activeProjectIndex = projects.findIndex((project) => project.slug === projectSlug);
  const isProjectPage = pathname.startsWith("/projects/");

  useEffect(() => {
    if (pathname === "/" && window.location.hash) {
      requestAnimationFrame(() => {
        document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
      });
      return;
    }
    if (isProjectPage) window.scrollTo(0, 0);
  }, [pathname, isProjectPage]);

  useEffect(() => {
    document.title = activeProject
      ? `${activeProject.title} — ${profile.name}`
      : `${profile.name} — IT Support & Web Development`;
  }, [activeProject]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header
        theme={theme}
        onThemeToggle={() => setTheme((current) => current === "dark" ? "light" : "dark")}
        isProjectPage={isProjectPage}
        onNavigate={navigateTo}
      />
      {!isProjectPage && <MobileNavigation />}
      <main id="main">
        {isProjectPage ? (
          <ProjectDetails
            project={activeProject}
            previousProject={activeProjectIndex > 0 ? projects[activeProjectIndex - 1] : null}
            nextProject={activeProjectIndex >= 0 && activeProjectIndex < projects.length - 1 ? projects[activeProjectIndex + 1] : null}
            onNavigate={navigateTo}
          />
        ) : (
          <>
            <Hero />
            <Experience />
            <Projects onNavigate={navigateTo} />
            <Skills />
            <Credentials />
            <Contact />
          </>
        )}
      </main>
    </>
  );
}
