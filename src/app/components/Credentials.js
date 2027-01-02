import { certifications, education } from '@/app/data';
import Reveal from './Reveal';

export default function Credentials() {
  return (
    <section id="credentials" className="section" aria-labelledby="credentials-heading">
      <Reveal>
        <p className="kicker">Education</p>
        <h2 id="credentials-heading" className="section-title">
          Education and certifications
        </h2>
      </Reveal>
      <Reveal className="mission-panel">
        <h3>{education.school}</h3>
        <p className="section-lede">
          {education.degree} · {education.years}
        </p>
        <ul className="cert-list">
          {certifications.map((cert) => (
            <li key={cert.name}>
              <strong>{cert.name}</strong>
              <span>
                {cert.issuer} · {cert.issued}
              </span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
