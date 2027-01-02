import Reveal from './Reveal';

const Experience = ({ experience }) => (
  <section id="experience" className="section" aria-labelledby="experience-heading">
    <Reveal>
      <p className="kicker">05 · Record</p>
      <h2 id="experience-heading" className="section-title">
        Professional experience
      </h2>
    </Reveal>
    <ol className="timeline">
      {experience.map((job, index) => (
        <Reveal
          as="li"
          key={`${job.company}-${job.title}`}
          delay={index * 60}
          className={`timeline-item ${job.sideVenture ? 'is-side-venture' : ''}`}
        >
          <div className="timeline-marker" aria-hidden="true" />
          <article>
            <p className="timeline-kicker">
              {job.sideVenture ? 'Side venture · ' : ''}
              {job.duration || 'Hardware'}
            </p>
            <h3>{job.title}</h3>
            <p className="timeline-company">{job.company}</p>
            {job.details ? (
              <ul>
                {job.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            ) : null}
          </article>
        </Reveal>
      ))}
    </ol>
  </section>
);

export default Experience;
