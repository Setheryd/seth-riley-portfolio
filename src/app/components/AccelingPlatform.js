'use client';

import { useEffect, useState } from 'react';

export default function AccelingPlatform({ platform }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;
    const id = setInterval(() => {
      setActive((value) => (value + 1) % platform.flow.length);
    }, 2200);
    return () => clearInterval(id);
  }, [platform.flow.length]);

  return (
    <section id="acceling" className="section" aria-labelledby="acceling-heading">
      <div className="section-head">
        <div>
          <p className="kicker mono">Featured case study</p>
          <h2 id="acceling-heading">Acceling Software platform</h2>
        </div>
        <span className="badge">Private repositories</span>
      </div>
      <p className="section-lead">
        {platform.role} at {platform.company}. {platform.summary}
      </p>

      <div className="arch card">
        <div className="arch-head">
          <p className="mono">System map · sample animation</p>
          <p>Dashboard + API + cron/ingest + AI agent + on-prem worker</p>
        </div>
        <ol className="arch-flow">
          {platform.flow.map((node, index) => (
            <li key={node.id} className={index === active ? 'is-active' : ''}>
              <button type="button" onClick={() => setActive(index)}>
                <span className="mono">{String(index + 1).padStart(2, '0')}</span>
                <strong>{node.label}</strong>
                <span>{node.detail}</span>
              </button>
              {index < platform.flow.length - 1 ? <i className="arch-pulse" aria-hidden="true" /> : null}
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
            {repo.href ? (
              <a className="card-link" href={repo.href} target="_blank" rel="noopener noreferrer">
                Public site →
              </a>
            ) : (
              <span className="card-note">Private repository</span>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
