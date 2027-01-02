import ArchitectureDiagram from './ArchitectureDiagram';
import {
  accelingCases,
  accelingInventory,
  accelingProof,
  accelingTimeline,
  architectureCaption,
} from '@/app/accelingCases';

export default function AccelingPlatform({ platform }) {
  return (
    <section id="acceling" className="section" aria-labelledby="acceling-heading">
      <div className="section-head">
        <div>
          <p className="kicker mono">Featured case studies</p>
          <h2 id="acceling-heading">Acceling Software platform</h2>
        </div>
        <span className="badge">Team repositories</span>
      </div>
      <p className="section-lead">
        {platform.role} at {platform.company}. This is director-led team delivery across the Acceling platform repos, with 3,500+ of my own commits. I owned the architecture and directed every implementation, including work teammates committed. The writeups stay high-level because the repositories are private.
      </p>

      <ArchitectureDiagram />
      <p className="section-lead arch-caption">{architectureCaption}</p>

      <ul className="proof-strip">
        {accelingProof.map((item) => (
          <li key={item.label} className="card">
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </li>
        ))}
      </ul>

      <ul className="inventory-strip">
        {accelingInventory.map((item) => (
          <li key={item.label}>
            <span className="mono">{item.label}</span>
            <strong>{item.detail}</strong>
          </li>
        ))}
      </ul>

      <div className="case-list">
        {accelingCases.map((study) => (
          <article className="card case-study" key={study.id} id={study.id}>
            <p className="kicker mono">{study.kicker}</p>
            <h3>{study.title}</h3>
            <p className="case-credit">{study.credit}</p>
            <dl>
              <div>
                <dt>Problem</dt>
                <dd>{study.problem}</dd>
              </div>
              <div>
                <dt>Constraints</dt>
                <dd>{study.constraints}</dd>
              </div>
              <div>
                <dt>Direction and delivery</dt>
                <dd>{study.action}</dd>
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
              <ol className="case-timeline">
                {study.timeline.map((item) => (
                  <li key={item.when}>
                    <span className="mono">{item.when}</span>
                    <span>{item.what}</span>
                  </li>
                ))}
              </ol>
            ) : null}
            {study.rollback ? <p className="case-note"><strong>Rollback. </strong>{study.rollback}</p> : null}
            {study.note ? <p className="case-note">{study.note}</p> : null}
          </article>
        ))}
      </div>

      <div className="card case-study">
        <p className="kicker mono">Career timeline</p>
        <h3>From on-prem automation to platform ownership</h3>
        <ol className="case-timeline">
          {accelingTimeline.map((item) => (
            <li key={item.when}>
              <span className="mono">{item.when}</span>
              <span>{item.what}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="repo-grid">
        {platform.repos.map((repo) => (
          <article className="card project-card" key={repo.name}>
            <div className="card-top">
              <h3>{repo.name}</h3>
              <span className="badge">Private</span>
            </div>
            <p className="repo-meta mono">
              {repo.stack} · {repo.role}
            </p>
            <p>{repo.description}</p>
            <span className="card-note">Private repository</span>
          </article>
        ))}
      </div>
    </section>
  );
}
