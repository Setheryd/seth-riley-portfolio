import styles from '@/app/page.module.css';
import { site } from '@/app/data';

const Contact = () => (
  <section id="contact" className={`${styles.section} gradient-bg`} aria-labelledby="contact-heading">
    <h2 id="contact-heading" className={`${styles.sectionTitle} fade-in-up hero-gradient`}>
      Contact
    </h2>
    <div className={`${styles.contactCard} fade-in-up`}>
      <p>
        {site.relocation}. Reach out on LinkedIn or download the résumé.
      </p>
      {/* TODO: Seth — drop the current résumé at public/resume.pdf (served as /resume.pdf). */}
      <div className={styles.heroActions}>
        <a
          href={site.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.ctaButton} hover-lift linkedin-frosted-glass`}
        >
          LinkedIn
        </a>
        <a href={site.resumePath} className={`${styles.secondaryButton} hover-lift`} download>
          Download Résumé
        </a>
        <a
          href="https://www.rileyinvestmentgroup.com"
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.secondaryButton} hover-lift`}
        >
          RIG Storefront
        </a>
      </div>
    </div>
  </section>
);

export default Contact;
