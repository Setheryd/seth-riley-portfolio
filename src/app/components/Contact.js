import { site } from '@/app/data';

export default function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="section-head">
        <div>
          <p className="kicker">Runbook</p>
          <h2 id="contact-heading">Contact</h2>
        </div>
      </div>
      <div className="panel contact-card cta-panel">
        <p className="kicker">{site.seeking}</p>
        <p>
          Download the résumé or reach out on LinkedIn. A public email address is not listed on this site yet; LinkedIn is the contact path.
        </p>
        <div className="contact-actions">
          <a className="btn btn-primary" href={site.resumePath} download>
            Download résumé
          </a>
          <a className="btn" href={site.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a className="btn" href={site.linkedin} target="_blank" rel="noopener noreferrer">
            Email via LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
