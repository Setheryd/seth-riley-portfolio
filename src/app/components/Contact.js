import { site } from '@/app/data';
import Reveal from './Reveal';

const Contact = () => (
  <section id="contact" className="section contact-section" aria-labelledby="contact-heading">
    <Reveal className="cta-panel">
      <p className="kicker">06 · Contact</p>
      <h2 id="contact-heading" className="section-title">
        Ready for the next platform
      </h2>
      <p className="section-lede">
        {site.relocation}. Reach out on LinkedIn or download the résumé.
      </p>
      <div className="hero-actions">
        <a
          href={site.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary"
        >
          Connect on LinkedIn
        </a>
        <a href={site.resumePath} className="btn btn-ghost" download>
          Download résumé
        </a>
        <a
          href="https://www.rileyinvestmentgroup.com"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost"
        >
          RIG storefront
        </a>
      </div>
    </Reveal>
  </section>
);

export default Contact;
