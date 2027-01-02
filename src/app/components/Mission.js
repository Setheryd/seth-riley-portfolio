import { mission, site } from '@/app/data';

export default function Mission() {
  return (
    <section id="mission" className="section" aria-labelledby="mission-heading">
      <div className="section-head">
        <div>
          <p className="kicker mono">Why this work</p>
          <h2 id="mission-heading">{mission.heading}</h2>
        </div>
      </div>
      <div className="mission card">
        <p className="seeking mono">{site.seeking}</p>
        {mission.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
