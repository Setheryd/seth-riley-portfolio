import Hero from './components/Hero';
import Projects from './components/Projects';
import DemoLab from './components/DemoLab';
import Skills from './components/Skills';
import Websites from './components/Websites';
import Experience from './components/Experience';
import Contact from './components/Contact';
import { projects, skills, experience, websites } from './data';

export default function HomePage() {
  return (
    <main id="main" className="page">
      <Hero />
      <Projects projects={projects} />
      <DemoLab />
      <Skills skills={skills} />
      <Websites websites={websites} />
      <Experience experience={experience} />
      <Contact />
    </main>
  );
}
