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
    </section>
  );
}
