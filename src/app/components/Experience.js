export default function Experience({ experience, sideVenture, education, certifications }) {
  return (
    <section id="experience" className="section" aria-labelledby="experience-heading">
      <div className="section-head">
        <div>
          <p className="kicker">Change log</p>
          <h2 id="experience-heading">Experience</h2>
        </div>
      </div>
      <div className="timeline">
        {experience.map((job) => (
          <article className="panel timeline-item" key={`${job.company}-${job.title}`}>
            <h3>{job.title}</h3>
            <p>
              <strong>{job.company}</strong>
              {job.duration ? ` · ${job.duration}` : ''}
            </p>
            {job.details ? (
              <ul>
                {job.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            ) : null}
          </article>
        ))}
      </div>
      {education ? (
        <article className="panel timeline-item">
          <p className="kicker">Education</p>
          <h3>{education.degree}</h3>
          <p>
            <strong>{education.school}</strong> · {education.years}
          </p>
        </article>
      ) : null}
      {certifications?.length ? (
        <article className="panel timeline-item">
          <p className="kicker">Certifications</p>
          <h3>Licenses and certifications</h3>
          <ul>
            {certifications.map((cert) => (
              <li key={cert.name}>
                {cert.name} · {cert.issuer} · {cert.issued}
              </li>
            ))}
          </ul>
        </article>
      ) : null}
      {sideVenture ? (
        <article className="panel timeline-item side-venture-card">
          <p className="kicker">Side venture</p>
          <h3>{sideVenture.title}</h3>
          <p>
            <strong>{sideVenture.company}</strong>
            {sideVenture.duration ? ` · ${sideVenture.duration}` : ''}
          </p>
          <ul>
            {sideVenture.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        </article>
      ) : null}
    </section>
  );
}
