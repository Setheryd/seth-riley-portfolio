import Hero from './components/Hero';
import Mission from './components/Mission';
import HomeLab from './components/HomeLab';
import AnamorphReveal from './components/AnamorphReveal';
import SrePractice from './components/SrePractice';
import FitMatrix from './components/FitMatrix';
import AccelingPlatform from './components/AccelingPlatform';
import RigPlatform from './components/RigPlatform';
import PersonalRepos from './components/PersonalRepos';
import Projects from './components/Projects';
import DemoLab from './components/DemoLab';
import Skills from './components/Skills';
import Websites from './components/Websites';
import Experience from './components/Experience';
import Contact from './components/Contact';
import {
  projects,
  skills,
  experience,
  websites,
  accelingPlatform,
  rigPlatform,
  personalRepos,
  homeLab,
  assetSlots,
} from './data';
import { hasPublicAsset } from './lib/publicAssets';

export default function HomePage() {
  const assets = {
    headshot: hasPublicAsset(assetSlots.headshot),
    headshotAvif: hasPublicAsset(assetSlots.headshotAvif),
    heroRender: hasPublicAsset(assetSlots.heroRender),
    labLoop: hasPublicAsset(assetSlots.labLoop),
    labPoster: hasPublicAsset(assetSlots.labPoster),
  };
  const labNodes = homeLab.nodes.map((node) => ({
    ...node,
    assetReady: hasPublicAsset(node.asset),
  }));

  return (
    <main id="main" className="page">
      <Hero assets={assets} />
      <Mission />
      <AnamorphReveal />
      <HomeLab nodes={labNodes} assets={assets} />
      <SrePractice />
      <FitMatrix />
      <AccelingPlatform platform={accelingPlatform} />
      <Projects projects={projects} />
      <DemoLab />
      <Skills skills={skills} />
      <Websites websites={websites} />
      <Experience experience={experience} />
      <RigPlatform platform={rigPlatform} />
      <PersonalRepos repos={personalRepos} />
      <Contact />
    </main>
  );
}
