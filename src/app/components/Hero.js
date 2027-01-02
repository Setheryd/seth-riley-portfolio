import Image from 'next/image';
import headshot from '@/app/assets/headshot.png';
import { site } from '@/app/data';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-name">
      <div>
        <p className="kicker mono">Platform · Site reliability</p>
        <h1 id="hero-name">{site.name}</h1>
        <p className="hero-title">{site.title}</p>
        <div className="badge-row">
          <span className="badge badge-ok">{site.relocation}</span>
        </div>
        <p className="hero-copy">
          I build and operate reliable platform infrastructure — Linux, containers, scheduled jobs,
          and cloud services — with a data and AI background that helps me keep production systems
          observable, recoverable, and useful to the business.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">
            View work
          </a>
          <a href={site.resumePath} className="btn btn-outline">
            Download résumé
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            LinkedIn
          </a>
        </div>
      </div>

      <figure className="portrait">
        <Image
          src={headshot}
          alt="Headshot of Seth Riley, Data and Platform Engineer focused on site reliability"
          width={560}
          height={560}
          priority
        />
        <figcaption className="portrait-meta">
          <span>seth-riley.com</span>
          <span>SRE / platform</span>
        </figcaption>
      </figure>
    </section>
  );
}
