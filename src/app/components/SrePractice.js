'use client';

import { useMemo, useState } from 'react';
import { srePractice } from '@/app/data';
import Reveal from './Reveal';

const SAMPLE_BUDGET = [100, 96, 93, 91, 84, 80, 77, 71, 68, 64, 61, 58];

const SAMPLE_INCIDENT = [
  { id: 'detect', title: 'Detect', detail: 'Sample alert: poller health check fails twice in a row.' },
  { id: 'triage', title: 'Triage', detail: 'Sample step: confirm the worker is down and the API is still serving reads.' },
  { id: 'mitigate', title: 'Mitigate', detail: 'Sample step: pause the live path, leave dry-run on, and restore the last healthy worker.' },
  { id: 'review', title: 'Review', detail: 'Sample postmortem: timeline, customer impact, root cause, and the follow-up gate.' },
];

function budgetPath(values) {
  const width = 320;
  const height = 92;
  return values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * width;
      const y = height - (value / 100) * (height - 8) - 4;
      return `${index === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
}

export default function SrePractice() {
  const [burn, setBurn] = useState(0);
  const [step, setStep] = useState(0);
  const series = useMemo(
    () => SAMPLE_BUDGET.map((value, index) => Math.max(12, value - burn * (index > 5 ? 8 : 2))),
    [burn]
  );

  return (
    <section id="sre" className="section" aria-labelledby="sre-heading">
      <Reveal>
        <p className="kicker">SRE in practice</p>
        <h2 id="sre-heading" className="section-title">
          Reliability, as I actually run it
        </h2>
        <p className="section-lede">
          These notes describe real operating habits from my systems, kept high-level. The widgets
          below use sample data only.
        </p>
      </Reveal>

      <div className="sre-grid">
        {srePractice.map((item, index) => (
          <Reveal key={item.title} delay={index * 40}>
            <article className="project-card">
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="console-grid sre-widgets">
        <Reveal className="console-panel">
          <div className="console-banner">Demo · sample data only · not production telemetry</div>
          <h3>Error-budget burn-down</h3>
          <p className="section-lede">
            Sample remaining budget for a fictional service. This is not a measured SLO from a live system.
          </p>
          <svg className="latency-chart" viewBox="0 0 320 92" role="img" aria-label="Sample error budget burn-down chart">
            <path d={budgetPath(series)} className="latency-line" />
          </svg>
          <p className="console-status">Sample remaining budget: {series[series.length - 1]}%</p>
          <button type="button" className="btn btn-ghost" onClick={() => setBurn((value) => (value + 1) % 3)}>
            Inject sample incident
          </button>
        </Reveal>

        <Reveal className="console-panel">
          <div className="console-banner">Demo · sample incident walkthrough</div>
          <h3>Incident timeline</h3>
          <ol className="incident-steps">
            {SAMPLE_INCIDENT.map((item, index) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={`pipeline-step ${index === step ? 'is-active' : ''}`}
                  onClick={() => setStep(index)}
                >
                  <span className="pipeline-index">{String(index + 1).padStart(2, '0')}</span>
                  <span>
                    <strong>{item.title}</strong>
                    <em>{item.detail}</em>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
