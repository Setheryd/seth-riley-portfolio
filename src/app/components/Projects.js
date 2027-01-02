import Reveal from './Reveal';

const Projects = ({ projects }) => (
  <section id="projects" className="section" aria-labelledby="projects-heading">
    <Reveal>
      <p className="kicker">01 · Work</p>
      <h2 id="projects-heading" className="section-title">
        Featured projects
      </h2>
      <p className="section-lede">
        Recent infrastructure, reliability, and data platform work, plus earlier product builds.
        Private repositories are listed without public links.
      </p>
    </Reveal>
    <div className="project-grid">
      {projects.map((project, index) => {
        const isPublicLink = Boolean(project.href) && !project.isPrivate;
        return (
          <Reveal key={project.name} delay={Math.min(index * 40, 240)} className="project-card-wrap">
            <article className="project-card">
              <div className="project-card-top">
                <span className="project-index">{String(index + 1).padStart(2, '0')}</span>
                {project.isPrivate ? (
                  <span className="badge badge-private">Private</span>
                ) : (
                  <span className="badge badge-live">Public</span>
                )}
              </div>
              <h3>
                {isPublicLink ? (
                  <a href={project.href} target="_blank" rel="noopener noreferrer">
                    {project.name}
                    <span className="ext-hint">Opens in a new tab</span>
                  </a>
                ) : (
                  project.name
                )}
              </h3>
              <p>{project.description}</p>
              <ul className="tag-row">
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              {isPublicLink ? (
                <a className="text-link" href={project.href} target="_blank" rel="noopener noreferrer">
                  Open project
                </a>
              ) : (
                <p className="private-note">Private — no public repository link</p>
              )}
            </article>
          </Reveal>
        );
      })}
    </div>
  </section>
);

export default Projects;
