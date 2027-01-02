'use client';

import { useEffect, useMemo, useState } from 'react';
import Reveal from './Reveal';

const STAGES = [
  { id: 'ingest', label: 'Ingest', detail: 'SFTP / API poll' },
  { id: 'transform', label: 'Transform', detail: 'Normalize + validate' },
  { id: 'store', label: 'Warehouse', detail: 'Postgres write' },
  { id: 'alert', label: 'Alert', detail: 'Notify on drift' },
];

const SAMPLE_SERIES = [42, 38, 51, 47, 44, 62, 55, 49, 46, 53, 48, 41];

function buildPath(values, width, height) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const span = Math.max(max - min, 1);
  return values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * width;
      const y = height - ((value - min) / span) * (height - 8) - 4;
      return `${index === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
}

export default function OpsDemo() {
  const [active, setActive] = useState(0);
  const [tick, setTick] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || paused) return undefined;
    const id = window.setInterval(() => {
      setActive((value) => (value + 1) % STAGES.length);
      setTick((value) => value + 1);
    }, 1800);
    return () => window.clearInterval(id);
  }, [paused]);

  const path = useMemo(() => buildPath(SAMPLE_SERIES, 320, 92), []);
  const stage = STAGES[active];

  return (
    <section id="demo" className="section" aria-labelledby="demo-heading">
      <Reveal>
        <p className="kicker">02 · Console</p>
        <h2 id="demo-heading" className="section-title">
          Observability demo
        </h2>
        <p className="section-lede">
          A self-contained mock of a pipeline and telemetry board. Every number on this panel is
          sample data for the demo — it is not production telemetry and it is not a live system.
        </p>
      </Reveal>

      <Reveal className="console-shell">
        <div className="console-banner" role="note">
          Demo · sample data only · not connected to production
        </div>
        <div className="console-grid">
          <div className="console-panel">
            <div className="console-panel-head">
              <h3>Pipeline stages</h3>
              <button
                type="button"
                className="btn btn-tiny"
                onClick={() => setPaused((value) => !value)}
                aria-pressed={paused}
              >
                {paused ? 'Resume cycle' : 'Pause cycle'}
              </button>
            </div>
            <ol className="pipeline">
              {STAGES.map((item, index) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className={`pipeline-step ${index === active ? 'is-active' : ''} ${
                      index < active ? 'is-done' : ''
                    }`}
                    onClick={() => {
                      setPaused(true);
                      setActive(index);
                    }}
                    aria-current={index === active ? 'step' : undefined}
                  >
                    <span className="pipeline-index">{String(index + 1).padStart(2, '0')}</span>
                    <span>
                      <strong>{item.label}</strong>
                      <em>{item.detail}</em>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            <p className="console-status">
              Active stage: <strong>{stage.label}</strong> — {stage.detail}. Cycle tick {tick}.
            </p>
          </div>

          <div className="console-panel">
            <div className="console-panel-head">
              <h3>Sample latency trace</h3>
              <span className="badge">Demo series</span>
            </div>
            <svg
              className="latency-chart"
              viewBox="0 0 320 92"
              role="img"
              aria-label="Sample latency chart using demo data, not production metrics"
            >
              <path d={path} className="latency-line" />
            </svg>
            <div className="meter-row">
              <div>
                <span>Queue depth</span>
                <strong>sample 18</strong>
                <meter min="0" max="40" value="18">
                  18 of 40
                </meter>
              </div>
              <div>
                <span>Job success</span>
                <strong>sample 96%</strong>
                <meter min="0" max="100" value="96">
                  96 percent
                </meter>
              </div>
              <div>
                <span>Alert noise</span>
                <strong>sample low</strong>
                <meter min="0" max="10" value="2">
                  2 of 10
                </meter>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
