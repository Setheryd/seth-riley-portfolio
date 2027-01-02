'use client';

import { useMemo, useState } from 'react';
import { srePractice } from '@/app/data';

const BUDGET = [100, 96, 93, 91, 88, 84, 81, 79, 74, 70, 68, 63];
const INCIDENT = [
  { t: '00:00', title: 'Detect', detail: 'Sample poller misses two health checks. Alert fires.' },
  { t: '00:04', title: 'Triage', detail: 'Confirm the failure is isolated to one sample worker.' },
  { t: '00:11', title: 'Mitigate', detail: 'Pause the sample job and keep the dry-run gate closed.' },
  { t: '00:19', title: 'Recover', detail: 'Restart the worker and watch the sample health check recover.' },
  { t: '00:40', title: 'Review', detail: 'Blameless notes: what failed, what held, what the runbook should say.' },
];

export default function SrePractice() {
  const [budgetStep, setBudgetStep] = useState(0);
  const [incidentStep, setIncidentStep] = useState(0);
  const remaining = BUDGET[Math.min(budgetStep, BUDGET.length - 1)];
  const bars = useMemo(() => BUDGET, []);

  return (
    <section id="sre" className="section" aria-labelledby="sre-heading">
      <div className="section-head">
        <div>
          <p className="kicker mono">Reliability practice</p>
          <h2 id="sre-heading">SRE in practice</h2>
        </div>
      </div>
      <p className="section-lead">
        High-level practices from real systems. The widgets below use sample data and are not live
        production telemetry.
      </p>
      <div className="sre-grid">
        {srePractice.map((item) => (
          <article className="card" key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
          </article>
        ))}
      </div>

      <div className="widget-grid">
        <article className="card">
          <div className="demo-banner">
            <span className="badge">Sample data</span>
            <span>Error-budget burn-down</span>
          </div>
          <p className="section-lead">Illustrative budget remaining across a sample window. Not a measured SLO.</p>
          <div className="burn" aria-hidden="true">
            {bars.map((value, index) => (
              <span
                key={value + index}
                className={index <= budgetStep ? 'is-on' : ''}
                style={{ height: `${value}%` }}
              />
            ))}
          </div>
          <p className="mono">Sample remaining: {remaining}%</p>
          <div className="demo-controls">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setBudgetStep((value) => Math.min(value + 1, bars.length - 1))}
            >
              Advance sample window
            </button>
            <button type="button" className="btn btn-outline" onClick={() => setBudgetStep(0)}>
              Reset
            </button>
          </div>
        </article>

        <article className="card">
          <div className="demo-banner">
            <span className="badge">Sample data</span>
            <span>Incident timeline</span>
          </div>
          <ol className="incident">
            {INCIDENT.map((item, index) => (
              <li key={item.t} className={index === incidentStep ? 'is-active' : ''}>
                <button
                  type="button"
                  aria-pressed={index === incidentStep}
                  onClick={() => setIncidentStep(index)}
                >
                  <span className="mono">{item.t}</span>
                  <strong>{item.title}</strong>
                  <span>{item.detail}</span>
                </button>
              </li>
            ))}
          </ol>
        </article>
      </div>
    </section>
  );
}
