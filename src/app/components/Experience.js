import styles from '@/app/page.module.css';

const Experience = ({ experience }) => (
  <section id="experience" className={`${styles.section} gradient-bg`} aria-labelledby="experience-heading">
    <h2 id="experience-heading" className={`${styles.sectionTitle} fade-in-up hero-gradient`}>
      Professional Experience
    </h2>
    <div className={styles.timeline}>
      {experience.map((job, index) => (
        <article
          className={`${styles.timelineItem} fade-in-up timeline-dot-gradient`}
          key={`${job.company}-${job.title}`}
          style={{ animationDelay: `${index * 0.3}s` }}
        >
          <h3 className="text-glow">{job.title}</h3>
          <p>
            <strong>{job.company}</strong>
          </p>
          {job.duration ? (
            <p>
              <em>{job.duration}</em>
            </p>
          ) : null}
          {job.details && (
            <ul>
              {job.details.map((detail) => (
                <li key={detail} className="animated-svg">
                  {detail}
                </li>
              ))}
            </ul>
          )}
        </article>
      ))}
    </div>
  </section>
);

export default Experience;
