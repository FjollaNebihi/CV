import { useParams, Link } from "react-router-dom";
import { projects } from "../data/projects";
import "./ProjectDetail.css";

export default function ProjectDetail() {
  const { projectId } = useParams();
  const project = projects.find((p) => p.id === projectId);

  if (!project) {
    return (
      <div className="project-detail not-found">
        <h1>Project Not Found</h1>
        <Link to="/">← Back to Portfolio</Link>
      </div>
    );
  }

  return (
    <div className="project-detail">
      <Link to="/" className="back-link">
        ← Back to Portfolio
      </Link>

      <article className="project-article">
        <h1 className="project-title">{project.title}</h1>
        <p className="project-period">{project.period}</p>

        <div className="project-tech-row">
          {project.tech.map((t) => (
            <span key={t} className="tech-badge">
              {t}
            </span>
          ))}
        </div>

        <section className="project-section">
          <h2>Overview</h2>
          <p>{project.description}</p>
        </section>

        {project.features && project.features.length > 0 && (
          <section className="project-section">
            <h2>Features</h2>
            <ul>
              {project.features.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
          </section>
        )}

        {(project.github || project.link) && (
          <div className="project-links">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="github-btn"
              >
                View on GitHub →
              </a>
            )}
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="github-btn link-btn"
              >
                View Live →
              </a>
            )}
          </div>
        )}
      </article>
    </div>
  );
}
