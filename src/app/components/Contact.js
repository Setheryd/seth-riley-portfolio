import { site } from '@/app/data';

export default function Contact() {
  return (
    <section id="contact" className="cta-band" aria-labelledby="contact-heading">
      <div>
        <p className="kicker mono">Contact</p>
        <h2 id="contact-heading">Open to platform and reliability roles</h2>
        <p>
          {site.relocation}. Reach out on LinkedIn or download the résumé.
        </p>
      </div>
      <div className="hero-actions">
        <a
          href={site.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary"
        >
          LinkedIn
        </a>
        <a href={site.resumePath} className="btn btn-outline">
          Download résumé
        </a>
        <a
          href="https://www.rileyinvestmentgroup.com"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline"
        >
          RIG storefront
        </a>
      </div>
    </section>
  );
}
