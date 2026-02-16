import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import "./Home.css";

export default function Home() {
  const softSkills = [
    "Problem Solving",
    "Communication Skills",
    "Teamwork",
    "Organizational Skills",
    "Feature Prioritization",
    "Strategic Planning",
    "Analytical Skills",
  ];

  const techSkills = [
    "Python",
    "Next.js",
    "React",
    "Spring Boot",
    "PHP",
    "MySQL",
    "GraphQL",
    "Java",
  ];

  const otherSkills = [
    "HTML",
    "CSS",
    "REST",
    "Excel",
    "APIs",
    "MSSQL",
    "Trajectory Planning",
    "Weekly content planning",
    "Projects",
    "Technology",
  ];

  const datacampLinks = [
    { url: "https://www.datacamp.com/completed/statement-of-accomplishment/course/32cdb8b1dfac7208b09ca30afe0d51c17bef38f9", label: "Introduction to SQL" },
    { url: "https://www.datacamp.com/completed/statement-of-accomplishment/course/743a69184cb32b07211022d0367bbb9ae9f9d521", label: "Understanding Data Science" },
    { url: "https://www.datacamp.com/completed/statement-of-accomplishment/course/b4e341de8e8ed8f2190f83a6bd541f3747081afa", label: "Intermediate SQL" },
    { url: "https://www.datacamp.com/completed/statement-of-accomplishment/course/a1eec505b2a9f230b18f72ad8849873b0851ac10", label: "Understanding Machine Learning" },
  ];

  return (
    <div className="portfolio">
      <header className="hero">
        <h1 className="hero-name">Fjolla Nebihi</h1>
        <p className="hero-title">Data and Programming Enthusiast</p>
        <div className="hero-contact">
          <span>Ferizaj, Kosovo</span>
          <span>•</span>
          <span>049827536</span>
          <span>•</span>
          <a href="mailto:fjollanebihi1@gmail.com">fjollanebihi1@gmail.com</a>
        </div>
      </header>

      <main>
        <section className="section">
          <h2>Summary</h2>
          <p className="summary">
            I'm interested in applying my programming skills to software development projects.
            I am a third-year computer science and engineering student pursuing a
            minor in data engineering and artificial intelligence. I have a
            strong interest in data analysis and a passion for programming. My
            goal is to apply analytical thinking and technical skills to develop
            efficient, data-driven software solutions.
          </p>
        </section>

        <section className="section" id="projects">
          <h2>Projects</h2>
          <div className="projects-grid">
            {projects.map((project) => (
              <Link
                key={project.id}
                to={`/project/${project.id}`}
                className="project-card"
              >
                <h3>{project.title}</h3>
                <p className="project-period">{project.period}</p>
                <p className="project-desc">{project.shortDescription}</p>
                <div className="project-tech">
                  {project.tech.slice(0, 4).map((t) => (
                    <span key={t} className="tech-tag">
                      {t}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="section" id="experience">
          <h2>Experience</h2>
          <div className="experience-list">
            <article className="experience-item">
              <div className="exp-header">
                <h3>Information Technology Intern</h3>
                <span className="exp-period">July 2024 - October 2024</span>
              </div>
              <p className="exp-company">U.S. Military Camp Bondsteel • Engineering & Technical</p>
              <p>
                Troubleshooting, ticketing systems, database normalization with
                Excel. Strong communication and problem-solving skills.
              </p>
            </article>
          </div>
        </section>

        <section className="section">
          <h2>Education</h2>
          <div className="education">
            <h3>Bachelor's in Computer Science and Engineering</h3>
            <p>UBT - University for Business and Technology</p>
            <span className="edu-period">January 2023 - Present</span>
          </div>
          <p className="edu-minor">
            Minor in Data Engineering and Artificial Intelligence
          </p>
        </section>

        <section className="section">
          <h2>Skills</h2>
          <div className="skills-grid">
            <div className="skill-group">
              <h4>Technical</h4>
              <div className="skill-tags">
                {techSkills.map((s) => (
                  <span key={s} className="skill-tag tech">
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div className="skill-group">
              <h4>Soft Skills</h4>
              <div className="skill-tags">
                {softSkills.map((s) => (
                  <span key={s} className="skill-tag soft">
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div className="skill-group">
              <h4>Other</h4>
              <div className="skill-tags">
                {otherSkills.map((s) => (
                  <span key={s} className="skill-tag other">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <h2>Links & Certifications</h2>
          <div className="links-grid">
            {datacampLinks.map((link, i) => (
              <a
                key={i}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="link-item datacamp-link"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://github.com/fjollanebihi"
              target="_blank"
              rel="noopener noreferrer"
              className="link-item"
            >
              GitHub Profile
            </a>
            <a
              href="https://www.linkedin.com/in/fjolla-nebihi-1432a9302/"
              target="_blank"
              rel="noopener noreferrer"
              className="link-item"
            >
              LinkedIn
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Fjolla Nebihi</p>
      </footer>
    </div>
  );
}
