import Hero from './components/Hero';
import AnamorphicSection from './components/AnamorphicSection';
import Mission from './components/Mission';
import SrePractice from './components/SrePractice';
import FitMatrix from './components/FitMatrix';
import AccelingCaseStudy from './components/AccelingCaseStudy';
import HomelabStack from './components/HomelabStack';
import RigPlatform from './components/RigPlatform';
import RepoIndex from './components/RepoIndex';
import Projects from './components/Projects';
import Telemetry from './components/Telemetry';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Websites from './components/Websites';
import Contact from './components/Contact';
import Reveal from './components/Reveal';
import { certifications, education, experience, projects, sideVenture, skills, websites } from './data';

export default function HomePage() {
  return (
    <main id="main" className="console-main">
      <Hero />
      <AnamorphicSection />
      <Reveal>
        <Mission />
      </Reveal>
      <Reveal>
        <SrePractice />
      </Reveal>
      <Reveal>
        <FitMatrix />
      </Reveal>
      <Reveal>
        <AccelingCaseStudy />
      </Reveal>
      <Reveal>
        <HomelabStack />
      </Reveal>
      <Reveal>
        <Projects projects={projects} />
      </Reveal>
      <Reveal>
        <Telemetry />
      </Reveal>
      <Reveal>
        <RepoIndex />
      </Reveal>
      <Reveal>
        <Skills skills={skills} />
      </Reveal>
      <Reveal>
        <Experience
          experience={experience}
          sideVenture={sideVenture}
          education={education}
          certifications={certifications}
        />
      </Reveal>
      <Reveal>
        <RigPlatform />
      </Reveal>
      <Reveal>
        <Websites websites={websites} />
      </Reveal>
      <Reveal>
        <Contact />
      </Reveal>
    </main>
  );
}
