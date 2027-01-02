import { site } from '@/app/data';

export default function Contact() {
  return (
    <section id="contact" className="cta-band" aria-labelledby="contact-heading">
      <div>
        <p className="kicker mono">Contact</p>
        <h2 id="contact-heading">Seeking SRE, Platform Infrastructure</h2>
        <p>
          {site.seeking}. Download the résumé, write on LinkedIn, or email me.
        </p>
      </div>
      <div className="hero-actions">
        <a href={site.resumePath} className="btn btn-primary">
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
        <a href={`mailto:${site.email}`} className="btn btn-outline">
          Email
        </a>
      </div>
    </section>
  );
}
