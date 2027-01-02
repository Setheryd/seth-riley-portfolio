import { sideVenture } from '@/app/data';
import Reveal from './Reveal';

export default function SideVenture() {
  return (
    <section id="venture" className="section side-venture" aria-labelledby="venture-heading">
      <Reveal className="side-venture-panel">
        <p className="kicker">{sideVenture.kicker}</p>
        <h2 id="venture-heading" className="section-title">
          {sideVenture.title}
        </h2>
        <p className="seeking-line">{sideVenture.role}</p>
        <p className="section-lede">{sideVenture.summary}</p>
        <ul className="side-venture-systems">
          {sideVenture.systems.map((system) => (
            <li key={system.name}>
              <strong>{system.name}</strong>
              <span>{system.detail}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
