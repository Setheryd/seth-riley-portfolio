import { certifications, education } from '@/app/data';

export default function Experience({ experience }) {
  return (
    <section id="experience" className="section" aria-labelledby="experience-heading">
      <div className="section-head">
        <div>
          <p className="kicker mono">Timeline</p>
          <h2 id="experience-heading">Experience</h2>
        </div>
      </div>
      <div className="timeline">
        {experience.map((job) => (
          <article className="card job" key={`${job.company}-${job.title}`}>
            <p className="job-date">{job.duration || '—'}</p>
            <div>
              <h3>{job.title}</h3>
              <p className="company">{job.company}</p>
              {job.details ? (
                <ul>
                  {job.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          </article>
        ))}
      </div>
      <div className="repo-grid" style={{ marginTop: 12 }}>
        <article className="card">
          <p className="kicker mono">Education</p>
          <h3>{education.school}</h3>
          <p>{education.degree}</p>
          <p className="repo-meta mono">{education.years}</p>
        </article>
        <article className="card">
          <p className="kicker mono">Certifications</p>
          <div className="tags">
            {certifications.map((item) => (
              <span key={item} className="tag">
                {item}
              </span>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
