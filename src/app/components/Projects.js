const FEATURED_COUNT = 6;
const ACCELING_COVERED = new Set([
  'AiDGENT Platform',
  'serverless_api_router',
  'Acceling-Software WebApp',
  'AutoSyncPro-Electron',
]);

function ProjectCard({ project }) {
  const isPublicLink = Boolean(project.href) && !project.isPrivate;

  return (
    <article className="card project-card">
      <div className="card-top">
        <h3>
          {isPublicLink ? (
            <a href={project.href} target="_blank" rel="noopener noreferrer">
              {project.name}
            </a>
          ) : (
            project.name
          )}
        </h3>
        {project.isPrivate ? <span className="badge">Private</span> : <span className="badge badge-ok">Public</span>}
      </div>
      <p>{project.description}</p>
      <div className="tags">
        {project.tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>
      {isPublicLink ? (
        <a className="card-link" href={project.href} target="_blank" rel="noopener noreferrer">
          Open project →
        </a>
      ) : (
        <span className="card-note">Private repository</span>
      )}
    </article>
  );
}

export default function Projects({ projects }) {
  const visible = projects.filter((project) => !ACCELING_COVERED.has(project.name));
  const featured = visible.slice(0, FEATURED_COUNT);
  const earlier = visible.slice(FEATURED_COUNT);

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="section-head">
        <div>
          <p className="kicker mono">Selected work</p>
          <h2 id="projects-heading">Projects</h2>
        </div>
      </div>
      <p className="section-lead">
        Recent infrastructure, reliability, and data platform work, plus earlier product builds.
        Private repositories are listed without public links.
      </p>
      <div className="bento">
        {featured.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
      {earlier.length > 0 ? (
        <div className="project-grid">
          {earlier.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      ) : null}
    </section>
  );
}
