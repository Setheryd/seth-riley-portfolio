export default function Projects({ projects }) {
  return (
    <section id="services" className="section" aria-labelledby="services-heading">
      <div className="section-head">
        <div>
          <p className="kicker">Service catalog</p>
          <h2 id="services-heading">Projects as services</h2>
        </div>
        <p className="section-copy">
          Recent infrastructure, reliability, and data platform work, plus earlier product builds.
          Private repositories are listed without public links.
        </p>
      </div>
      <div className="service-grid">
        {projects.map((project, index) => {
          const isPublicLink = Boolean(project.href) && !project.isPrivate;
          const serviceId = `svc-${String(index + 1).padStart(2, '0')}`;
          return (
            <article className="panel service-card" key={project.name}>
              <p className="service-id">{serviceId}</p>
              <header>
                <h3>
                  {isPublicLink ? (
                    <a href={project.href} target="_blank" rel="noopener noreferrer">
                      {project.name}
                    </a>
                  ) : (
                    project.name
                  )}
                </h3>
                <span className={`status-pill ${project.isPrivate ? 'private' : 'public'}`}>
                  {project.isPrivate ? 'Private' : 'Public'}
                </span>
              </header>
              <p>{project.description}</p>
              <div className="chips">
                {project.tags.map((tag) => (
                  <span className="chip" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              {isPublicLink ? (
                <a className="service-link" href={project.href} target="_blank" rel="noopener noreferrer">
                  Open public link
                </a>
              ) : (
                <p className="muted" style={{ marginTop: '0.85rem' }}>
                  Private — no public repository link.
                </p>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
