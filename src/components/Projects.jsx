import { projects } from "../data/portfolioData.js";
import SectionTitle from "./SectionTitle.jsx";

// مشاريع في شريط أفقي قابل للتمرير والسحب
export default function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <SectionTitle title="Selected work" subtitle="01 — Projects" />
      <p className="drag-hint">Drag or scroll sideways →</p>
      <div className="project-strip">
        {projects.map((project, index) => (
          <article className="strip-card" key={project.title}>
            <span className="strip-number">{String(index + 1).padStart(2, "0")}</span>
            <div className="strip-visual">
              <span>{project.icon}</span>
            </div>
            <p className="project-type">{project.type}</p>
            <h3>{project.title}</h3>
            <p className="strip-desc">{project.description}</p>
            <ul className="tags">
              {project.tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
            <a className="strip-link" href={project.link} target="_blank" rel="noreferrer">
              View on GitHub ↗
            </a>
          </article>
        ))}
        <article className="strip-card next-card">
          <span className="strip-number">04</span>
          <h3>Your project here?</h3>
          <p className="strip-desc">
            The next slot is open. Let&apos;s build something clean and lively together.
          </p>
          <a className="btn btn-primary" href="#contact">Start a project</a>
        </article>
      </div>
    </section>
  );
}
