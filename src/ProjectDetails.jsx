import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Download, Presentation, X } from "lucide-react";
import AcademicCalculator from "./academic/AcademicCalculator.jsx";
import AlgorithmVisualizer from "./academic/AlgorithmVisualizer.jsx";
import ClickCountGame from "./academic/ClickCountGame.jsx";

function ProjectNavigationLink({ project, direction, onNavigate }) {
  if (!project) return <span className="project-neighbor is-empty" />;

  const isPrevious = direction === "previous";
  const href = `/projects/${project.slug}`;
  const Icon = isPrevious ? ArrowLeft : ArrowRight;

  return (
    <a
      className={`project-neighbor ${isPrevious ? "is-previous" : "is-next"}`}
      href={href}
      onClick={(event) => {
        event.preventDefault();
        onNavigate(href);
      }}
    >
      {isPrevious && <Icon size={16} />}
      <span>
        <small className="mono">{isPrevious ? "PREVIOUS PROJECT" : "NEXT PROJECT"}</small>
        <strong>{project.title}</strong>
      </span>
      {!isPrevious && <Icon size={16} />}
    </a>
  );
}

export default function ProjectDetails({ project, previousProject, nextProject, onNavigate }) {
  const [lightboxImage, setLightboxImage] = useState(null);
  const projectImages = project?.photos?.length ? project.photos : project?.screenshots ?? [];
  const projectVideos = project?.videos ?? [];
  const projectTools = project?.tools?.length ? project.tools : project?.technologies ?? [];
  const presentations = (project?.presentations ?? []).filter((presentation) => /\.pptx?$/i.test(presentation.src ?? ""));
  const isAcademicProject = project?.category === "Academic Projects";

  useEffect(() => {
    if (!lightboxImage) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setLightboxImage(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [lightboxImage]);

  if (!project) {
    return (
      <section className="project-details-shell section-shell">
        <div className="project-not-found">
          <p className="project-detail-category mono">PROJECT NOT FOUND</p>
          <h1>This project isn’t available.</h1>
          <a className="button button-primary" href="/#projects" onClick={(event) => {
            event.preventDefault();
            onNavigate("/#projects");
          }}>
            <ArrowLeft size={16} /> Back to All Projects
          </a>
        </div>
      </section>
    );
  }

  return (
    <section className="project-details-shell section-shell">
      <a
        className="project-back-link"
        href="/#projects"
        onClick={(event) => {
          event.preventDefault();
          onNavigate("/#projects");
        }}
      >
        <ArrowLeft size={16} /> Back to All Projects
      </a>

      <header className="project-detail-header">
        <span className="project-detail-category mono">{project.category}</span>
        <h1>{project.title}</h1>
        <p className="project-detail-description">{project.description}</p>
        <div className="project-detail-overview">
          <h2>Project overview</h2>
          <p>{project.overview || "Not provided yet."}</p>
        </div>
        <div className="project-detail-tools">
          <h2>{isAcademicProject ? "Technologies and tools" : "Tools used"}</h2>
          {projectTools.length > 0 ? (
            <div className="project-detail-tags">
              {projectTools.map((tool) => <span className="tag" key={tool}>{tool}</span>)}
            </div>
          ) : (
            <p>Not provided yet.</p>
          )}
        </div>
        {isAcademicProject && (
          <div className="project-academic-details">
            <div>
              <h2>Project type</h2>
              <p>{project.projectType || "Not provided yet."}</p>
            </div>
            <div>
              <h2>Learning objectives</h2>
              {project.learningObjectives?.length ? (
                <ul>{project.learningObjectives.map((objective) => <li key={objective}>{objective}</li>)}</ul>
              ) : <p>Not provided yet.</p>}
            </div>
            <div>
              <h2>Programming concepts</h2>
              {project.concepts?.length ? (
                <ul>{project.concepts.map((concept) => <li key={concept}>{concept}</li>)}</ul>
              ) : <p>Not provided yet.</p>}
            </div>
            <div>
              <h2>My role and contributions</h2>
              <p>{project.role || "Not provided yet."}</p>
            </div>
          </div>
        )}
        {project.features?.length > 0 && (
          <ul className="project-detail-features">
            {project.features.map((feature) => <li key={feature}>{feature}</li>)}
          </ul>
        )}
      </header>

      {project.interactiveDemo && (
        <section className="project-demo-section" aria-label="Interactive project demonstration">
          {project.interactiveDemo === "calculator" && <AcademicCalculator />}
          {project.interactiveDemo === "click-count" && <ClickCountGame />}
          {project.interactiveDemo === "algorithms" && <AlgorithmVisualizer />}
        </section>
      )}

      {presentations.length > 0 && (
        <section className="project-presentations project-media-section" aria-labelledby="project-presentations-title">
          <div className="project-media-heading">
            <h2 id="project-presentations-title">Presentations</h2>
            <span className="mono">{String(presentations.length).padStart(2, "0")}</span>
          </div>
          <div className="project-presentation-list">
            {presentations.map((presentation) => {
              const filename = presentation.filename || decodeURIComponent(presentation.src.split("/").at(-1));
              return (
                <a className="button button-outline project-presentation-download" href={presentation.src} download={filename} key={presentation.src}>
                  <Presentation size={17} />
                  <span>{filename}</span>
                  <Download size={16} />
                </a>
              );
            })}
          </div>
        </section>
      )}

      {projectImages.length > 0 && (
        <section className="project-media-section" aria-labelledby="project-photos-title">
          <div className="project-media-heading">
            <h2 id="project-photos-title">{isAcademicProject ? "Screenshots and images" : "Project photos"}</h2>
            <span className="mono">{String(projectImages.length).padStart(2, "0")}</span>
          </div>
          <div className="project-photo-grid">
            {projectImages.map((photo) => (
              <button
                className={`project-photo${project.coverFit === "contain" ? " is-contained" : ""}`}
                type="button"
                key={photo.src}
                onClick={() => setLightboxImage(photo)}
                aria-label={`View larger image: ${photo.alt}`}
              >
                <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
        </section>
      )}

      {projectVideos.length > 0 && (
        <section className="project-media-section" aria-labelledby="project-videos-title">
          <div className="project-media-heading">
            <h2 id="project-videos-title">Project videos</h2>
            <span className="mono">{String(projectVideos.length).padStart(2, "0")}</span>
          </div>
          <div className="project-video-grid">
            {projectVideos.map((video) => (
              <figure className="project-video" key={video.src}>
                <video controls preload="none" playsInline poster={project.cover}>
                  <source src={video.src} type="video/mp4" />
                  Your browser does not support video playback.
                </video>
                <figcaption>{video.title}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <nav className="project-detail-navigation" aria-label="Project navigation">
        <ProjectNavigationLink project={previousProject} direction="previous" onNavigate={onNavigate} />
        <ProjectNavigationLink project={nextProject} direction="next" onNavigate={onNavigate} />
      </nav>

      {lightboxImage && (
        <div
          className="project-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Expanded project image"
          onClick={(event) => {
            if (event.target === event.currentTarget) setLightboxImage(null);
          }}
        >
          <button className="project-lightbox-close icon-button" type="button" aria-label="Close image" onClick={() => setLightboxImage(null)}>
            <X size={21} />
          </button>
          <img src={lightboxImage.src} alt={lightboxImage.alt} />
        </div>
      )}
    </section>
  );
}