import Image from 'next/image';
import styles from '@/app/page.module.css';
import headshot from '@/app/assets/headshot.png';
import { site } from '@/app/data';

const Hero = () => (
  <section className={`${styles.hero} gradient-bg`} aria-labelledby="hero-name">
    <div className={`${styles.heroTextContainer} fade-in-left`}>
      <h1 id="hero-name" className={`${styles.heroTitle} hero-gradient hero-name-shine`}>
        {site.name}
      </h1>
      <h2 className={styles.heroSubtitle}>{site.title}</h2>
      <p className={styles.relocationBadge}>{site.relocation}</p>
      <p className={styles.heroDescription}>
        I build and operate reliable platform infrastructure — Linux, containers, scheduled jobs,
        and cloud services — with a data and AI background that helps me keep production systems
        observable, recoverable, and useful to the business.
      </p>
      <div className={styles.heroActions}>
        <a href="#projects" className={`${styles.ctaButton} hover-lift work-frosted-glass`}>
          View My Work
        </a>
        <a
          href={site.resumePath}
          className={`${styles.secondaryButton} hover-lift`}
          download
        >
          Download Résumé
        </a>
        <a
          href={site.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.secondaryButton} hover-lift linkedin-frosted-glass`}
        >
          Connect on LinkedIn
        </a>
      </div>
    </div>

    <div className={`${styles.heroImageContainer} fade-in-right scale-in`}>
      <Image
        src={headshot}
        alt="Headshot of Seth Riley, Data and Platform Engineer focused on site reliability"
        width={280}
        height={280}
        priority={true}
        className={`${styles.heroImage} animated-svg`}
      />
      <div className="hero-orbit" aria-hidden="true">
        <span className="hero-orbit-dot dot-sm" style={{ transform: 'translate(-50%, -50%) rotate(15deg)' }} />
        <span className="hero-orbit-dot dot-md" style={{ transform: 'translate(-50%, -50%) rotate(120deg)' }} />
        <span className="hero-orbit-dot dot-lg" style={{ transform: 'translate(-50%, -50%) rotate(240deg)' }} />
      </div>

      <svg
        className={`${styles.heroImageFrame} animated-svg`}
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle cx="50" cy="50" r="48" />
      </svg>
    </div>
  </section>
);

export default Hero;
