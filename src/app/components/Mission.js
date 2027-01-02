import { impact, mission, site } from '@/app/data';

export default function Mission() {
  return (
    <section id="mission" className="section" aria-labelledby="mission-heading">
      <div className="section-head">
        <div>
          <p className="kicker mono">From analyst to developer</p>
          <h2 id="mission-heading">{mission.heading}</h2>
        </div>
      </div>
      <div className="mission card">
        <p className="seeking mono">{site.seeking}</p>
        {mission.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <div className="impact-grid">
        {impact.map((item) => (
          <article className="card" key={item.label}>
            <p className="commit-value">{item.value}</p>
            <p>{item.label}</p>
          </article>
        ))}
      </div>
      <p className="fab-note">Impact figures are phrased as reported on LinkedIn.</p>
    </section>
  );
}
