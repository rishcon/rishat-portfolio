import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section id="projects" className="site-container work" aria-labelledby="work-title" tabIndex={-1}>
      <header className="work-heading">
        <span className="work-label" lang="en">02 / SELECTED WORK</span>
        <h2 id="work-title">Избранные проекты</h2>
      </header>

      {projects.map((project) => (
        <article className="work-case" key={project.id} aria-labelledby={project.id}>
          <div className="work-case__heading">
            <p className="work-label">
              <span className="work-number">{project.number} /</span> {project.category}
            </p>
            <h3 id={project.id}>{project.name}</h3>
          </div>

          <div className="work-case__preview" style={{ backgroundColor: project.accent }}>
            <img
              className="work-case__desktop"
              src={`${import.meta.env.BASE_URL}projects/${project.id}-desktop.webp`}
              alt={project.imageAlt}
              width="1440"
              height="900"
              loading="lazy"
              decoding="async"
            />
            <img
              className="work-case__mobile"
              src={`${import.meta.env.BASE_URL}projects/${project.id}-mobile.webp`}
              alt={project.mobileAlt}
              width="645"
              height={project.mobileHeight}
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="work-case__details">
            <p className="work-case__description">{project.description}</p>
            <p className="work-case__tools">{project.tags.join(" / ")}</p>
            <a
              className="work-case__link"
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Открыть сайт ${project.name} в новой вкладке`}
            >
              Открыть сайт <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>
      ))}
    </section>
  );
}
