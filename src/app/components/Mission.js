import { mission, site } from '@/app/data';
import Reveal from './Reveal';

export default function Mission() {
  return (
    <section id="mission" className="section" aria-labelledby="mission-heading">
      <Reveal className="mission-panel">
        <p className="kicker">About</p>
        <h2 id="mission-heading" className="section-title">
          {mission.title}
        </h2>
        <p className="seeking-line">{site.seeking}</p>
        {mission.paragraphs.map((paragraph) => (
          <p key={paragraph} className="mission-copy">
            {paragraph}
          </p>
        ))}
      </Reveal>
    </section>
  );
}
