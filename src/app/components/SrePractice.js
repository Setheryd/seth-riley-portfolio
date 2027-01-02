'use client';

import { useMemo, useState } from 'react';
import { srePractice } from '@/app/data';
import Sparkline from './Sparkline';

const BUDGET = [100, 96, 93, 91, 88, 84, 82, 79, 77, 74, 72, 70];

const INCIDENT = [
  { id: 'detect', title: 'Detect', detail: 'Sample: a poller health check fails and an alert fires.' },
  { id: 'triage', title: 'Triage', detail: 'Sample: confirm blast radius, pause risky automation, keep dry-run gates on.' },
  { id: 'mitigate', title: 'Mitigate', detail: 'Sample: restore the worker, verify the health check, watch the next run.' },
  { id: 'review', title: 'Review', detail: 'Sample: write a blameless note — what failed, what the gate caught, what to change.' },
];

export default function SrePractice() {
  const [step, setStep] = useState(0);
  const current = INCIDENT[step];
  const remaining = BUDGET[BUDGET.length - 1];
  const burnLabel = useMemo(() => `Sample error budget remaining: ${remaining}%`, [remaining]);

  return (
    <section id="sre" className="section" aria-labelledby="sre-heading">
      <div className="section-head">
        <div>
          <p className="kicker">Reliability</p>
          <h2 id="sre-heading">SRE in practice</h2>
        </div>
        <p className="section-copy">{srePractice.intro}</p>
      </div>

      <div className="service-grid">
        {srePractice.practices.map((item) => (
          <article className="panel service-card" key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.evidence}</p>
          </article>
        ))}
      </div>

      <p className="section-copy" style={{ marginTop: '1rem' }}>
        The same habits apply to 24/7 factory and manufacturing data systems: scheduled work, health checks, and fail-closed gates. No production fab metrics are claimed here.
      </p>

      <div className="sre-widgets">
        <article className="panel metric-card">
          <header>
            <h3>Error-budget burn-down</h3>
            <span className="demo-tag">Sample data</span>
          </header>
          <p className="muted">{burnLabel}. Not a measured SLO.</p>
          <Sparkline values={BUDGET} label="Sample error-budget burn-down, not production data" />
        </article>

        <article className="panel metric-card">
          <header>
            <h3>Incident timeline</h3>
            <span className="demo-tag">Sample data</span>
          </header>
          <p className="muted">Walkthrough of a fictional incident. Not a real outage record.</p>
          <ol className="incident-steps">
            {INCIDENT.map((item, index) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={`tab-btn${index === step ? ' is-active' : ''}`}
                  aria-current={index === step ? 'step' : undefined}
                  onClick={() => setStep(index)}
                >
                  {item.title}
                </button>
              </li>
            ))}
          </ol>
          <p className="incident-detail">
            <strong>{current.title}.</strong> {current.detail}
          </p>
          <div className="hero-actions">
            <button type="button" className="btn" onClick={() => setStep((value) => Math.max(0, value - 1))}>
              Previous step
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setStep((value) => Math.min(INCIDENT.length - 1, value + 1))}
            >
              Next step
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}
