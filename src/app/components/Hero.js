import Image from 'next/image';
import headshot from '@/app/assets/headshot.png';
import { site } from '@/app/data';

const nameLetters = site.name.split('');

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
      <p className="relocation-badge">{site.relocation}</p>
      <p className="hero-lede">
        I build and operate reliable platform infrastructure — Linux, containers, scheduled jobs,
        and cloud services — with a data and AI background that helps me keep production systems
        observable, recoverable, and useful to the business.
      </p>
      <div className="hero-actions">
        <a href="#projects" className="btn btn-primary">
          View work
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
      <dl className="hero-telemetry">
        <div>
          <dt>Focus</dt>
          <dd>Reliability & platforms</dd>
        </div>
        <div>
          <dt>Base</dt>
          <dd>Austin relocation</dd>
        </div>
        <div>
          <dt>Ops</dt>
          <dd>RIG · Megagrid</dd>
        </div>
      </dl>
    </div>

    <div className="hero-portrait">
      <div className="portrait-frame">
        <span className="portrait-corner tl" aria-hidden="true" />
        <span className="portrait-corner tr" aria-hidden="true" />
        <span className="portrait-corner bl" aria-hidden="true" />
        <span className="portrait-corner br" aria-hidden="true" />
        <div className="portrait-photo">
          <Image
            src={headshot}
            alt="Headshot of Seth Riley, Data and Platform Engineer focused on site reliability"
            width={420}
            height={420}
            sizes="(max-width: 899px) 280px, 380px"
            priority
            className="portrait-image"
          />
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
