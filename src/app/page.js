import Hero from './components/Hero';
import Projects from './components/Projects';
import OpsDemo from './components/OpsDemo';
import Skills from './components/Skills';
import Websites from './components/Websites';
import Experience from './components/Experience';
import Contact from './components/Contact';
import { projects, skills, experience } from './data';

export default function HomePage() {
  return (
    <main id="main" className="site-main">
      <Hero />
      <Projects projects={projects} />
      <OpsDemo />
      <Skills skills={skills} />
      <Websites />
      <Experience experience={experience} />
      <Contact />
    </main>
  );
}
