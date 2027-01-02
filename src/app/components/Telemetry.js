'use client';

import Sparkline from './Sparkline';

const PANELS = [
  {
    title: 'p95 latency',
    note: 'Illustrative request timing for the console demo.',
    values: [40, 38, 42, 37, 35, 39, 36, 34, 38, 33, 35, 32],
  },
  {
    title: 'Error budget burn',
    note: 'Decorative series only. Not a measured SLO.',
    values: [8, 9, 7, 10, 8, 6, 7, 5, 6, 5, 4, 5],
  },
  {
    title: 'Job throughput',
    note: 'Sample scheduled-job volume for visual rhythm.',
    values: [20, 24, 22, 28, 30, 27, 33, 31, 36, 34, 38, 40],
  },
];

export default function Telemetry() {
  return (
    <section id="telemetry" className="section" aria-labelledby="telemetry-heading">
      <div className="section-head">
        <div>
          <p className="kicker">Observability demo</p>
          <h2 id="telemetry-heading">Telemetry panels</h2>
        </div>
        <p className="section-copy">
          Animated charts are labeled sample data. They are not production metrics, SLOs, or private measurements.
        </p>
      </div>
      <div className="telemetry-grid">
        {PANELS.map((panel) => (
          <article className="panel metric-card" key={panel.title}>
            <header>
              <h3>{panel.title}</h3>
              <span className="demo-tag">Sample data</span>
            </header>
            <p className="muted">{panel.note}</p>
            <Sparkline values={panel.values} label={`${panel.title} sample chart, not production data`} />
          </article>
        ))}
      </div>
    </section>
  );
}
