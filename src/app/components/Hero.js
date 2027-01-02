import { site } from '@/app/data';
import CommitStats from './CommitStats';
import PortraitPhoto from './PortraitPhoto';

const Hero = () => (
  <section className="hero" aria-labelledby="hero-name">
    <div className="hero-copy">
      <p className="kicker">
        <span className="kicker-dot" aria-hidden="true" />
        Mission profile · Platform infrastructure
      </p>
      <h1 id="hero-name" className="hero-name">
        <span className="sr-only">{site.name}</span>
        <span className="hero-name-track" aria-hidden="true">
          {['Seth', 'Riley'].map((word, wordIndex) => (
            <span className="hero-name-line" key={word}>
              {word.split('').map((letter, index) => (
                <span
                  key={`${word}-${letter}-${index}`}
                  className="hero-letter"
                  style={{ '--i': wordIndex * 5 + index }}
                >
                  {letter}
                </span>
              ))}
            </span>
          ))}
        </span>
      </h1>
      <p className="hero-role">{site.title}</p>
      <p className="relocation-badge">{site.seeking}</p>
      <p className="hero-lede">
        From analyst to developer. I design the warehouse, ship the APIs, and operate the platform
        underneath — Linux, containers, scheduled jobs, and cloud services — so production systems
        stay observable and recoverable.
      </p>
      <div className="hero-actions">
        <a href="#acceling" className="btn btn-primary">
          Acceling platform
        </a>
        <a href="#stack" className="btn btn-ghost">
          The stack
        </a>
        <a href={site.resumePath} className="btn btn-ghost" download>
          Download résumé
        </a>
        <a
          href={site.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost"
        >
          LinkedIn
        </a>
      </div>
      <CommitStats />
    </div>

    <div className="hero-portrait">
      <div className="portrait-frame">
        <span className="portrait-corner tl" aria-hidden="true" />
        <span className="portrait-corner tr" aria-hidden="true" />
        <span className="portrait-corner bl" aria-hidden="true" />
        <span className="portrait-corner br" aria-hidden="true" />
        <div className="portrait-orbit" aria-hidden="true" />
        <div className="portrait-photo">
          <PortraitPhoto />
        </div>
        <p className="portrait-caption">
          <span>ID · SR-01</span>
          <span>STATUS · OPEN</span>
        </p>
      </div>
    </div>
  </section>
);

export default Hero;
