import Hero from './components/Hero';
import Mission from './components/Mission';
import AnamorphicReveal from './components/AnamorphicReveal';
import AccelingCaseStudy from './components/AccelingCaseStudy';
import StackShowcase from './components/StackShowcase';
import SrePractice from './components/SrePractice';
import FitMatrix from './components/FitMatrix';
import RepoShowcase from './components/RepoShowcase';
import SideVenture from './components/SideVenture';
import Projects from './components/Projects';
import OpsDemo from './components/OpsDemo';
import Skills from './components/Skills';
import Websites from './components/Websites';
import Experience from './components/Experience';
import Credentials from './components/Credentials';
import Contact from './components/Contact';
import { projects, skills, experience, homeLab } from './data';
import { publicAssetExists } from './lib/publicAssets';

export default function HomePage() {
  const availableModels = Object.fromEntries(
    homeLab.nodes.map((node) => [node.id, publicAssetExists(node.model)])
  );

  return (
    <main id="main" className="site-main">
      <Hero />
      <Mission />
      <AnamorphicReveal />
      <AccelingCaseStudy />
      <StackShowcase availableModels={availableModels} />
      <SrePractice />
      <FitMatrix />
      <Projects projects={projects} />
      <OpsDemo />
      <Skills skills={skills} />
      <Websites />
      <Experience experience={experience} />
      <Credentials />
      <SideVenture />
      <RepoShowcase />
      <Contact />
    </main>
  );
}
