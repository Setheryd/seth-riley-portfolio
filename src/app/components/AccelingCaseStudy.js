'use client';

import { accelingPlatform, linkedinImpact } from '@/app/data';
import ArchitectureDiagram from './ArchitectureDiagram';
import Reveal from './Reveal';

export default function AccelingCaseStudy() {
  return (
    <section id="acceling" className="section" aria-labelledby="acceling-heading">
      <Reveal>
        <p className="kicker">00 · Case study</p>
        <h2 id="acceling-heading" className="section-title">
          {accelingPlatform.title}
        </h2>
        <p className="section-lede">{accelingPlatform.summary}</p>
        <p className="case-role">Role · {accelingPlatform.role}</p>
        <p className="section-lede">{accelingPlatform.note}</p>
      </Reveal>

      <Reveal>
        <ul className="proof-strip">
          {accelingPlatform.proof.map((item) => (
            <li key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
        <p className="private-note">{accelingPlatform.proofNote}</p>
      </Reveal>

      <Reveal>
        <h3 className="case-subhead">Architecture</h3>
        <p className="section-lede">{accelingPlatform.architectureCaption}</p>
        <ArchitectureDiagram />
      </Reveal>

      <Reveal>
        <ul className="inventory-strip">
          {accelingPlatform.inventory.map((item) => (
            <li key={item.label}>
              <strong>{item.label}</strong>
              <span>{item.detail}</span>
            </li>
          ))}
        </ul>
      </Reveal>

      <div className="study-list">
        {accelingPlatform.studies.map((study, index) => (
          <Reveal key={study.id} delay={Math.min(index * 30, 120)}>
            <article className={`study-card ${study.id === 'migration' ? 'is-headline' : ''}`} id={`study-${study.id}`}>
              <p className="kicker">{study.kicker}</p>
              <h3>{study.title}</h3>
              <p className="case-role">{study.attribution}</p>
              <dl className="study-fields">
                <div>
                  <dt>Problem</dt>
                  <dd>{study.problem}</dd>
                </div>
                <div>
                  <dt>Constraints</dt>
                  <dd>{study.constraints}</dd>
                </div>
                <div>
                  <dt>Work</dt>
                  <dd>{study.did}</dd>
                </div>
                <div>
                  <dt>Stack</dt>
                  <dd>{study.stack}</dd>
                </div>
                <div>
                  <dt>Outcome</dt>
                  <dd>{study.outcome}</dd>
                </div>
                <div>
                  <dt>Why it matters for SRE</dt>
                  <dd>{study.sre}</dd>
                </div>
              </dl>
              {study.timeline ? (
                <ol className="study-timeline">
                  {study.timeline.map((item) => (
                    <li key={item.when}>
                      <strong>{item.when}</strong>
                      <span>{item.event}</span>
                    </li>
                  ))}
                </ol>
              ) : null}
              {study.rollback ? <p className="study-rollback">{study.rollback}</p> : null}
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <h3 className="case-subhead">Platform timeline</h3>
        <ol className="study-timeline">
          {accelingPlatform.timeline.map((item) => (
            <li key={item.when}>
              <strong>{item.when}</strong>
              <span>{item.event}</span>
            </li>
          ))}
        </ol>
      </Reveal>

      <Reveal>
        <h3 className="case-subhead">Private repositories</h3>
        <p className="section-lede">
          Team repositories. No public links. LinkedIn impact figures below are Seth’s own stated results, separate from the platform studies.
        </p>
        <ul className="impact-list">
          {linkedinImpact.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Reveal>

      <div className="case-repo-grid">
        {accelingPlatform.repos.map((repo, index) => (
          <Reveal key={repo.id} delay={index * 40}>
            <article className="case-repo">
              <span className="project-index">{String(index + 1).padStart(2, '0')}</span>
              <strong>{repo.name}</strong>
              <em>{repo.language}</em>
              <span>{repo.description}</span>
              <span className="private-note">Private — no public repository link</span>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
