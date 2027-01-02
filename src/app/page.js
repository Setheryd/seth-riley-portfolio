import Image from "next/image";
import AnamorphReveal from "./components/AnamorphReveal";
import ArchitectureDiagram from "./components/ArchitectureDiagram";
import HomeLab from "./components/HomeLab";
import RackSection from "./components/RackSection";
import {
  certifications,
  education,
  experience,
  fitMatrix,
  howIBuild,
  illustrativeWalkthrough,
  mission,
  modelCredits,
  proof,
  rigPlatform,
  site,
  skills,
  srePractice,
  autosync,
} from "./data";
import { accelingCases, architectureCaption } from "./cases";

export default function HomePage() {
  return (
    <main id="main">
      <section id="overview" className="hero section" aria-labelledby="hero-name">
        <div>
          <p className="kicker">Platform · data · reliability</p>
          <h1 id="hero-name">{site.name}</h1>
          <p className="hero-title">{site.title}</p>
          <p className="lede">{site.summary}</p>
          <p className="seeking">{site.seeking}</p>
          <div className="actions">
            <a className="btn btn-primary" href={site.resumePath}>Download résumé</a>
            <a className="btn" href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="btn" href={`mailto:${site.email}`}>Email</a>
          </div>
        </div>
        <figure className="portrait">
          <Image src="/assets/headshot.webp" alt="Seth Riley" width={420} height={420} priority />
        </figure>
      </section>

      <section id="mission" className="section" aria-labelledby="mission-heading">
        <p className="kicker">About</p>
        <h2 id="mission-heading">{mission.heading}</h2>
        {mission.paragraphs.map((paragraph) => (
          <p key={paragraph} className="lede">{paragraph}</p>
        ))}
      </section>

      <AnamorphReveal />
      <RackSection />

      <section id="how" className="section" aria-labelledby="how-heading">
        <p className="kicker">Practice</p>
        <h2 id="how-heading">{howIBuild.heading}</h2>
        <p className="lede">{howIBuild.lead}</p>
        {howIBuild.paragraphs.map((paragraph) => (
          <p key={paragraph} className="lede">{paragraph}</p>
        ))}
        <div className="card-grid">
          {howIBuild.points.map((point) => (
            <article key={point.title} className="card">
              <h3>{point.title}</h3>
              <p>{point.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="acceling" className="section" aria-labelledby="acceling-heading">
        <p className="kicker">Acceling Software</p>
        <h2 id="acceling-heading">{autosync.heading}</h2>
        <p className="lede">{autosync.lead}</p>
        <p className="lede">{autosync.credit}</p>
        <div className="proof-strip">
          {proof.map((item) => (
            <article key={item.label} className="card">
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </article>
          ))}
        </div>
        <div className="split">
          <article className="card">
            <h3>Autosync frontend</h3>
            <ul>{autosync.frontend.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
          <article className="card">
            <h3>AutoSync-API and data layer</h3>
            <ul>{autosync.api.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
        </div>
        <p className="lede">{architectureCaption}</p>
        <ArchitectureDiagram />
        <div className="case-list">
          {accelingCases.map((item) => (
            <article key={item.id} className="card case-card">
              <p className="kicker">{item.kicker}</p>
              <h3>{item.title}</h3>
              <p className="credit">{item.credit}</p>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="sre" className="section" aria-labelledby="sre-heading">
        <p className="kicker">Reliability</p>
        <h2 id="sre-heading">SRE in practice</h2>
        <div className="card-grid">
          {srePractice.map((item) => (
            <article key={item.title} className="card">
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
        <article className="card walkthrough">
          <p className="kicker">{illustrativeWalkthrough.label}</p>
          <p>{illustrativeWalkthrough.note}</p>
          <ol>
            {illustrativeWalkthrough.steps.map((step) => (
              <li key={step.title}><strong>{step.title}.</strong> {step.detail}</li>
            ))}
          </ol>
        </article>
      </section>

      <section id="fit" className="section" aria-labelledby="fit-heading">
        <p className="kicker">Role fit</p>
        <h2 id="fit-heading">Evidence matrix</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Requirement</th><th>Evidence</th><th>Status</th></tr>
            </thead>
            <tbody>
              {fitMatrix.map((row) => (
                <tr key={row.requirement}>
                  <td>{row.requirement}</td>
                  <td>{row.evidence}</td>
                  <td>{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <HomeLab />

      <section id="skills" className="section" aria-labelledby="skills-heading">
        <p className="kicker">Skills</p>
        <h2 id="skills-heading">Tools I use</h2>
        <div className="card-grid">
          {skills.map((group) => (
            <article key={group.category} className="card">
              <h3>{group.category}</h3>
              <p>{group.items.join(" · ")}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="experience" className="section" aria-labelledby="experience-heading">
        <p className="kicker">Experience</p>
        <h2 id="experience-heading">Roles</h2>
        <div className="case-list">
          {experience.map((role) => (
            <article key={`${role.company}-${role.title}`} className="card">
              <h3>{role.title}</h3>
              <p className="credit">{role.company} · {role.duration}</p>
              <ul>{role.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
            </article>
          ))}
        </div>
        <article className="card">
          <h3>{education.degree}</h3>
          <p>{education.school} · {education.years}</p>
          <p>{certifications.join(" · ")}</p>
        </article>
      </section>

      <section id="rig" className="section" aria-labelledby="rig-heading">
        <p className="kicker">{rigPlatform.role}</p>
        <h2 id="rig-heading">{rigPlatform.company}</h2>
        <p className="lede">{rigPlatform.summary}</p>
        <div className="card-grid">
          {rigPlatform.systems.map((item) => (
            <article key={item.name} className="card">
              <h3>{item.name}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="section contact" aria-labelledby="contact-heading">
        <p className="kicker">Contact</p>
        <h2 id="contact-heading">Résumé, LinkedIn, or email</h2>
        <p className="lede">{site.seeking}</p>
        <div className="actions">
          <a className="btn btn-primary" href={site.resumePath}>Download résumé</a>
          <a className="btn" href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="btn" href={`mailto:${site.email}`}>Email</a>
        </div>
      </section>

      <footer className="site-footer">
        <p>{site.name} · {site.title}</p>
        <p>
          3D credits:{" "}
          {modelCredits.map((item, index) => (
            <span key={item.name}>
              {index > 0 ? "; " : ""}
              {item.name} by {item.author} ({item.license})
            </span>
          ))}
        </p>
      </footer>
    </main>
  );
}
