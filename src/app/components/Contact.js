import { site } from '@/app/data';
import Reveal from './Reveal';

const Contact = () => (
  <section id="contact" className="section contact-section" aria-labelledby="contact-heading">
    <Reveal className="cta-panel">
      <p className="kicker">Contact</p>
      <h2 id="contact-heading" className="section-title">
        Let’s talk about the platform
      </h2>
      <p className="section-lede">{site.seeking}</p>
      <p className="section-lede">
        Download the résumé, write on LinkedIn, or email me directly.
      </p>
      <div className="hero-actions">
        <a href={site.resumePath} className="btn btn-primary" download>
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
        <a href={`mailto:${site.email}`} className="btn btn-ghost">
          {site.email}
        </a>
      </div>
    </Reveal>
  </section>
);

export default Contact;
