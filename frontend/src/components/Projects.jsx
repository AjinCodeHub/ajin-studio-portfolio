import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronUp, Eye, Github, X } from "lucide-react";

export default function Projects({ projects }) {
  const [showAll, setShowAll] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  const initialCount = 2;
  const visibleProjects = showAll ? projects : projects.slice(0, initialCount);
  const hiddenCount = Math.max(0, projects.length - initialCount);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeProject]);

  return (
    <section id="projects" className="section band-white">
      <svg
        className="slush-ribbon section-ribbon"
        viewBox="0 0 1440 240"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M-60 80 C 320 220, 680 10, 1040 160 C 1260 240, 1380 80, 1500 130"
          stroke="#4da2ff"
          strokeWidth="68"
          strokeLinecap="round"
        />
      </svg>

      <div className="wrap">
        <div className="section-banner" data-reveal>
          <span className="section-kicker sticker-pill ember">04 / SELECTED WORK</span>
          <h2 className="display-banner">PROJECTS</h2>
        </div>

        <div className="projects-grid" data-reveal>
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className={`project-card ${project.featured ? "featured" : ""}`}
            >
              <div>
                <div className="project-top">
                  <span className="project-category">{project.category}</span>
                  {project.featured && <span className="featured-badge">Flagship</span>}
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-summary">{project.summary}</p>

                <ul className="project-highlights">
                  {project.highlights.slice(0, 2).map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>

                <div className="project-tech">
                  {project.tech_stack.slice(0, 6).map((tech) => (
                    <span key={`${project.id}-${tech}`} className="tech-pill">
                      {tech}
                    </span>
                  ))}
                  {project.tech_stack.length > 6 && (
                    <span className="tech-pill">+{project.tech_stack.length - 6} more</span>
                  )}
                </div>
              </div>

              <div className="project-footer">
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => setActiveProject(project)}
                >
                  <Eye size={15} />
                  <span>View Full Project</span>
                </button>

                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noreferrer"
                  className="repo-link"
                >
                  <Github size={16} />
                  <span>GitHub</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>

        {hiddenCount > 0 && (
          <div className="projects-more-wrap">
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => setShowAll((prev) => !prev)}
            >
              {showAll ? (
                <>
                  <ChevronUp size={17} />
                  <span>Show Less Projects</span>
                </>
              ) : (
                <>
                  <ChevronDown size={17} />
                  <span>View More Projects ({hiddenCount})</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {activeProject && (
        <div
          className="project-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={() => setActiveProject(null)}
        >
          <div className="project-modal" onClick={(e) => e.stopPropagation()}>
            <div className="project-modal-top">
              <div>
                <span className="project-category">{activeProject.category}</span>
                <h3 id="modal-project-title" className="project-modal-title">
                  {activeProject.title}
                </h3>
              </div>
              <button
                type="button"
                className="icon-btn"
                aria-label="Close project details"
                onClick={() => setActiveProject(null)}
              >
                <X size={18} />
              </button>
            </div>

            <p className="project-modal-summary">{activeProject.summary}</p>

            <div className="project-modal-section">
              <h4>Key Engineering Highlights</h4>
              <ul className="project-highlights">
                {activeProject.highlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="project-modal-section">
              <h4>Full Tech Stack</h4>
              <div className="project-tech">
                {activeProject.tech_stack.map((tech) => (
                  <span key={`modal-${activeProject.id}-${tech}`} className="tech-pill">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="project-modal-actions">
              <a
                href={activeProject.github_url}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                <Github size={17} />
                <span>Open Repository on GitHub</span>
                <ArrowUpRight size={16} />
              </a>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setActiveProject(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
