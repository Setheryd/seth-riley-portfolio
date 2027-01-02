'use client';

import { useMemo, useState } from 'react';
import { accelingCareer, accelingInventory, accelingPlatform, accelingProof, accelingStudies, impact } from '@/app/data';
import AccelingArchitecture from './AccelingArchitecture';
import usePrefersReducedMotion from '@/app/hooks/usePrefersReducedMotion';

const WIDTH = 900;
const HEIGHT = 520;

function point(node) {
  return { x: (node.x / 100) * WIDTH, y: (node.y / 100) * HEIGHT };
}

export default function AccelingCaseStudy() {
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useState(accelingPlatform.services[0].id);
  const selected = accelingPlatform.services.find((service) => service.id === active);
  const activeNode = selected?.nodeId || active;
  const nodeMap = useMemo(
    () => Object.fromEntries(accelingPlatform.nodes.map((node) => [node.id, node])),
    []
  );

  return (
    <section id="acceling" className="section" aria-labelledby="acceling-heading">
      <div className="section-head">
        <div>
          <p className="kicker">Featured case study</p>
          <h2 id="acceling-heading">Acceling Software platform</h2>
        </div>
        <p className="section-copy">
          {accelingPlatform.summary} All repositories are private.
        </p>
      </div>

      <div className="impact-grid">
        {impact.map((item) => (
          <article className="panel impact-card" key={item.label}>
            <p className="metric-title">{item.value}</p>
            <p className="kicker">{item.label}</p>
            <p>{item.detail}</p>
          </article>
        ))}
      </div>
      <p className="muted impact-note">Figures as stated on Seth Riley’s LinkedIn profile.</p>

      <div className="proof-strip">
        {accelingProof.map((item) => (
          <article className="panel proof-card" key={item.label}>
            <p className="metric-title">{item.value}</p>
            <p className="kicker">{item.label}</p>
            <p>{item.detail}</p>
          </article>
        ))}
      </div>

      <AccelingArchitecture />

      <div className="inventory-strip">
        {accelingInventory.map((item) => (
          <p key={item.label}>
            <strong>{item.label}.</strong> {item.value}
          </p>
        ))}
      </div>

      <div className="study-list">
        {accelingStudies.map((study) => (
          <article className="panel study-card" key={study.id} id={`study-${study.id}`}>
            <p className="kicker">{study.credit}</p>
            <h3>{study.title}</h3>
            <p><strong>Problem.</strong> {study.problem}</p>
            <p><strong>Constraints.</strong> {study.constraints}</p>
            <p><strong>What was done.</strong> {study.action}</p>
            <p><strong>Outcome.</strong> {study.outcome}</p>
            <p><strong>Why it matters for SRE.</strong> {study.sre}</p>
            {study.timeline ? (
              <ol className="study-timeline">
                {study.timeline.map((item) => (
                  <li key={item.when}>
                    <strong>{item.when}.</strong> {item.what}
                  </li>
                ))}
              </ol>
            ) : null}
            {study.rollback ? <p><strong>Rollback.</strong> {study.rollback}</p> : null}
            <div className="chips">
              {study.stack.map((tag) => (
                <span className="chip" key={tag}>{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="panel study-card">
        <p className="kicker">Commit history</p>
        <h3>Platform timeline</h3>
        <ol className="study-timeline">
          {accelingCareer.map((item) => (
            <li key={item.when}>
              <strong>{item.when}.</strong> {item.what}
            </li>
          ))}
        </ol>
      </div>

      <div className="acceling-layout">
        <div className="panel topology-wrap acceling-map">
          <svg
            className="topology-svg"
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            role="img"
            aria-label="High-level Acceling Software platform map. Private systems, not a live inventory."
          >
            {accelingPlatform.edges.map(([from, to]) => {
              const a = point(nodeMap[from]);
              const b = point(nodeMap[to]);
              const related = activeNode === from || activeNode === to;
              return (
                <g key={`${from}-${to}`}>
                  <line
                    className={`topology-edge${related ? ' drawn' : ''}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                  />
                  {!reduced ? (
                    <circle r="4" className="packet">
                      <animateMotion
                        dur="3.6s"
                        repeatCount="indefinite"
                        path={`M${a.x} ${a.y} L${b.x} ${b.y}`}
                      />
                    </circle>
                  ) : null}
                </g>
              );
            })}
            {accelingPlatform.nodes.map((node) => {
              const { x, y } = point(node);
              const selectedNode = node.id === active || (active === 'autosync-api' && node.id === 'autosync-api');
              return (
                <g
                  key={node.id}
                  className={`topology-node${node.id === activeNode ? ' is-active' : ''}`}
                  transform={`translate(${x} ${y})`}
                >
                  <rect x="-78" y="-20" width="156" height="40" rx="10" />
                  <text textAnchor="middle" dominantBaseline="middle">
                    {node.label}
                  </text>
                </g>
              );
            })}
          </svg>
          <p className="muted map-note">Animated packets are a demo of data flow, not live traffic.</p>
        </div>

        <div className="acceling-services">
          {accelingPlatform.services.map((service) => (
            <button
              key={service.id}
              type="button"
              className={`panel service-card acceling-card${active === service.id ? ' is-active' : ''}`}
              onClick={() => setActive(service.id)}
              aria-pressed={active === service.id}
            >
              <p className="service-id">{service.repo}</p>
              <header>
                <h3>{service.name}</h3>
                <span className="status-pill private">Private</span>
              </header>
              <p className="layer-tag">{service.layer}</p>
              <p>{service.summary}</p>
              <div className="chips">
                {service.stack.map((tag) => (
                  <span className="chip" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected ? (
        <p className="sr-only" aria-live="polite">
          Selected {selected.name}: {selected.summary}
        </p>
      ) : null}
    </section>
  );
}
