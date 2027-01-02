import { mission } from '@/app/data';

export default function Mission() {
  return (
    <section id="mission" className="section" aria-labelledby="mission-heading">
      <div className="section-head">
        <div>
          <p className="kicker">Personal mission</p>
          <h2 id="mission-heading">Why this work</h2>
        </div>
        <p className="section-copy">{mission.seeking}</p>
      </div>
      <div className="panel contact-card mission-card">
        {mission.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
