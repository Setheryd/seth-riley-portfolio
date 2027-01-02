'use client';

import { useMemo, useState } from 'react';

const SERVICES = [
  { name: 'edge-gateway', region: 'sample-east', status: 'Operational', latency: '42 ms' },
  { name: 'api-router', region: 'sample-east', status: 'Operational', latency: '61 ms' },
  { name: 'warehouse-sync', region: 'sample-central', status: 'Operational', latency: '118 ms' },
  { name: 'job-scheduler', region: 'sample-central', status: 'Degraded', latency: '240 ms' },
];

const STAGES = [
  { id: 'ingest', label: '01  Ingest', detail: 'Poll source files and API pages into a staging bucket.' },
  { id: 'validate', label: '02  Validate', detail: 'Check schema, quotas, and fail-closed policy rules.' },
  { id: 'store', label: '03  Store', detail: 'Write accepted rows to the warehouse with an audit trail.' },
  { id: 'alert', label: '04  Alert', detail: 'Notify on drift, then wait for a human approval gate.' },
];

const LOGS = [
  'demo@lab:~$ pipeline --dry-run',
  'ingest     128 sample rows queued',
  'validate   schema ok · quota remaining (sample)',
  'store      warehouse write simulated',
  'alert      no pages sent · demo only',
];

export default function DemoLab() {
  const [tab, setTab] = useState('status');
  const [step, setStep] = useState(0);
  const uptime = useMemo(
    () => Array.from({ length: 30 }, (_, index) => index !== 11 && index !== 23),
    []
  );

  const advance = () => setStep((value) => Math.min(value + 1, STAGES.length));
  const reset = () => setStep(0);

  return (
    <section id="demo" className="section" aria-labelledby="demo-heading">
      <div className="section-head">
        <div>
          <p className="kicker mono">Interactive showcase</p>
          <h2 id="demo-heading">Reliability demos</h2>
        </div>
      </div>
      <p className="section-lead">
        Self-contained UI demos with sample data. These panels are not connected to production systems
        and do not report live metrics.
      </p>

      <div className="demo-shell">
        <div className="demo-tabs" role="tablist" aria-label="Demo panels">
          <button
            type="button"
            role="tab"
            id="tab-status"
            className="demo-tab"
            aria-selected={tab === 'status'}
            aria-controls="panel-status"
            onClick={() => setTab('status')}
          >
            Status page
          </button>
          <button
            type="button"
            role="tab"
            id="tab-pipeline"
            className="demo-tab"
            aria-selected={tab === 'pipeline'}
            aria-controls="panel-pipeline"
            onClick={() => setTab('pipeline')}
          >
            Data pipeline
          </button>
        </div>

        {tab === 'status' ? (
          <div
            className="card demo-panel"
            role="tabpanel"
            id="panel-status"
            aria-labelledby="tab-status"
          >
            <div className="demo-banner">
              <span className="badge">Sample data</span>
              <span>Last check: demo clock · not live</span>
            </div>
            <table className="status-table">
              <thead>
                <tr>
                  <th>Service</th>
                  <th>Region</th>
                  <th>Status</th>
                  <th>Latency</th>
                </tr>
              </thead>
              <tbody>
                {SERVICES.map((service) => (
                  <tr key={service.name}>
                    <td>{service.name}</td>
                    <td>{service.region}</td>
                    <td className={service.status === 'Operational' ? 'status-ok' : 'status-warn'}>
                      {service.status}
                    </td>
                    <td>{service.latency}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mono" style={{ marginTop: 16, color: 'var(--fg-muted)' }}>
              30-day sample uptime
            </p>
            <div className="uptime" aria-hidden="true">
              {uptime.map((ok, index) => (
                <span key={index} className={ok ? undefined : 'miss'} />
              ))}
            </div>
          </div>
        ) : (
          <div
            className="card demo-panel"
            role="tabpanel"
            id="panel-pipeline"
            aria-labelledby="tab-pipeline"
          >
            <div className="demo-banner">
              <span className="badge">Sample data</span>
              <span>Dry-run pipeline · click to step</span>
            </div>
            <div className="pipeline">
              {STAGES.map((stage, index) => {
                const state = index < step ? 'done' : index === step ? 'active' : '';
                return (
                  <div key={stage.id} className={`pipe-step ${state}`.trim()}>
                    <span className="mono">{stage.label}</span>
                    <strong>{stage.id}</strong>
                    <p>{stage.detail}</p>
                  </div>
                );
              })}
            </div>
            <pre className="log">{LOGS.slice(0, Math.max(1, step + 1)).join('\n')}</pre>
            <div className="demo-controls">
              <button type="button" className="btn btn-primary" onClick={advance} disabled={step >= STAGES.length}>
                {step >= STAGES.length ? 'Run complete' : 'Run next stage'}
              </button>
              <button type="button" className="btn btn-outline" onClick={reset}>
                Reset
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
