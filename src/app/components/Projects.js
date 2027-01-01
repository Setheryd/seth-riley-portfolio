import styles from '@/app/page.module.css';

const Projects = ({ projects }) => (
  <section id="projects" className={`${styles.section} gradient-bg`} aria-labelledby="projects-heading">
    <h2 id="projects-heading" className={`${styles.sectionTitle} fade-in-up hero-gradient`}>
      Featured Projects
    </h2>
    <p className={`${styles.sectionSubtitle} fade-in-up`}>
      Recent infrastructure, reliability, and data platform work, plus earlier product builds.
      <em> Private repositories are listed without public links.</em>
    </p>
    <div className={styles.grid}>
      {projects.map((project, index) => {
        const isPublicLink = Boolean(project.href) && !project.isPrivate;
        return (
          <article
            className={`${styles.card} magnetic-card project-card-glow project-svg-border project-pulse hover-lift fade-in-up`}
            key={project.name}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className={styles.assetPlaceholder} aria-hidden="true"></div>
            <div className={styles.cardContent}>
              <div className={styles.cardHeader}>
                <h3>
                  {isPublicLink ? (
                    <a href={project.href} target="_blank" rel="noopener noreferrer" className="text-glow">
                      {project.name}
                    </a>
                  ) : (
                    <span className="text-glow">{project.name}</span>
                  )}
                </h3>
                {project.isPrivate && <span className={styles.privateBadge}>Private</span>}
              </div>
              <p>{project.description}</p>
              <div className={styles.tags}>
                {project.tags.map((tag) => (
                  <span key={tag} className="animated-svg project-tag-glow project-tag-sparkle">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  </section>
);

export default Projects;
