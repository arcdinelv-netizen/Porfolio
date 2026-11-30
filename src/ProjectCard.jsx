import { ArrowUpRight } from "lucide-react";

function AcademicDemoCover({ type }) {
  if (type === "calculator") {
    return (
      <div className="project-demo-cover" aria-hidden="true">
        <div className="demo-cover-panel calculator-cover-panel">
          <span className="demo-cover-label mono">CALCULATOR</span>
          <div className="calculator-cover-display"><small>12 × 3</small><strong>36</strong></div>
          <div className="calculator-cover-keys">{["AC", "±", "%", "÷", "7", "8", "9", "×", "4", "5", "6", "−"].map((key) => <i key={key}>{key}</i>)}</div>
        </div>
      </div>
    );
  }

  if (type === "click-count") {
    return (
      <div className="project-demo-cover" aria-hidden="true">
        <div className="demo-cover-panel game-cover-panel">
          <span className="demo-cover-label mono">CLICK COUNT</span>
          <div className="game-cover-stats"><span><small>TIME</small><strong>10s</strong></span><span><small>CLICKS</small><strong>00</strong></span></div>
          <span className="game-cover-target">+</span>
          <span className="game-cover-start">READY TO PLAY</span>
        </div>
      </div>
    );
  }

  return (
    <div className="project-demo-cover" aria-hidden="true">
      <div className="demo-cover-panel algorithm-cover-panel">
        <span className="demo-cover-label mono">ALGORITHM LAB · BINARY SEARCH</span>
        <div className="algorithm-cover-bars">{[38, 58, 46, 76, 63, 94, 70].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}</div>
        <div className="algorithm-cover-indices">{[3, 7, 11, 15, 19, 23, 27].map((value) => <span key={value}>{value}</span>)}</div>
      </div>
    </div>
  );
}

export default function ProjectCard({ project, index, onNavigate }) {
  const href = `/projects/${project.slug}`;

  const openProject = (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(href);
  };

  return (
    <article className="project-card reveal" style={{ "--card-index": index }}>
      <a className="project-card-link" href={href} onClick={openProject}>
        <div className={`project-card-image${project.coverFit === "contain" ? " is-contained" : ""}${!project.cover && project.interactiveDemo ? " is-demo-cover" : ""}${!project.cover && !project.interactiveDemo ? " is-unavailable" : ""}`}>
          {project.cover ? (
            <img
              src={project.cover}
              alt={`${project.title} project cover`}
              loading="lazy"
              decoding="async"
            />
          ) : project.interactiveDemo ? (
            <AcademicDemoCover type={project.interactiveDemo} />
          ) : (
            <span className="project-cover-unavailable">Cover image not provided</span>
          )}
          <span className="project-card-open" aria-hidden="true"><ArrowUpRight size={18} /></span>
        </div>
        <div className="project-card-copy">
          <span className="project-card-category mono">{project.category}</span>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
        </div>
      </a>
    </article>
  );
}