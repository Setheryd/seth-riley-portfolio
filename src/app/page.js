'use client';

import { useEffect } from 'react';
import styles from './page.module.css';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Websites from './components/Websites';
import Experience from './components/Experience';
import Contact from './components/Contact';
import { projects, skills, experience } from './data';

export default function HomePage() {
  useEffect(() => {
    const handleScroll = () => {
      const scrollProgress = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
      document.body.style.setProperty('--scroll-progress', scrollProgress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <main id="main" className={styles.main}>
      <Hero />
      <Projects projects={projects} />
      <Skills skills={skills} />
      <Websites />
      <Experience experience={experience} />
      <Contact />
    </main>
  );
}
