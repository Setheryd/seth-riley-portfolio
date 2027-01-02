'use client';

import { useEffect, useMemo, useState } from 'react';

const NODES = [
  { id: 'staff', x: 36, y: 36, w: 148, h: 44, label: 'Staff browsers', layer: 'staff' },
  { id: 'ext', x: 204, y: 36, w: 156, h: 44, label: 'Chrome extension', layer: 'staff' },
  { id: 'entra', x: 380, y: 36, w: 140, h: 44, label: 'Entra ID', layer: 'edge' },
  { id: 'web', x: 36, y: 128, w: 148, h: 50, label: 'Prod web app', sub: 'min 1 / max 3', layer: 'web', env: 'prod' },
  { id: 'webstg', x: 204, y: 128, w: 156, h: 50, label: 'Staging web app', sub: 'scale to zero', layer: 'web', env: 'staging' },
  { id: 'proxy', x: 380, y: 128, w: 150, h: 50, label: 'API proxy', sub: 'feature routes', layer: 'web' },
  { id: 'apim', x: 550, y: 128, w: 168, h: 50, label: 'API Management', layer: 'edge' },
  { id: 'api', x: 36, y: 230, w: 168, h: 50, label: 'Domain routers', sub: 'FastAPI', layer: 'api' },
  { id: 'cronapi', x: 224, y: 230, w: 148, h: 50, label: 'Cron endpoints', layer: 'api' },
  { id: 'hooks', x: 392, y: 230, w: 132, h: 50, label: 'Webhooks', layer: 'api' },
  { id: 'alembic', x: 544, y: 230, w: 148, h: 50, label: 'Alembic chains', layer: 'api' },
  { id: 'llm', x: 712, y: 230, w: 140, h: 50, label: 'Managed LLM', layer: 'ai' },
  { id: 'pg', x: 36, y: 332, w: 168, h: 50, label: 'PostgreSQL', sub: '3 DBs × env', layer: 'data' },
  { id: 'redis', x: 224, y: 332, w: 156, h: 50, label: 'Redis L2', sub: 'private endpoint', layer: 'data' },
  { id: 'blob', x: 400, y: 332, w: 148, h: 50, label: 'Blob storage', layer: 'data' },
  { id: 'aid', x: 712, y: 332, w: 150, h: 50, label: 'Document API', sub: 'OCR + LLM', layer: 'ai' },
  { id: 'sup', x: 36, y: 434, w: 148, h: 50, label: 'Job supervisor', sub: 'watchdog', layer: 'worker' },
  { id: 'jobs', x: 204, y: 434, w: 148, h: 50, label: 'Scheduled jobs', layer: 'worker' },
  { id: 'localapi', x: 372, y: 434, w: 150, h: 50, label: 'Local API copy', layer: 'worker' },
  { id: 'legacy', x: 542, y: 434, w: 140, h: 50, label: 'Legacy ETL', layer: 'worker' },
  { id: 'intake', x: 760, y: 36, w: 140, h: 44, label: 'Intake docs', layer: 'ext' },
  { id: 'evv', x: 920, y: 36, w: 130, h: 44, label: 'EVV vendor', layer: 'ext' },
  { id: 'emr', x: 920, y: 128, w: 130, h: 44, label: 'EMR vendor', layer: 'ext' },
  { id: 'payers', x: 900, y: 230, w: 150, h: 50, label: 'Payer rails', sub: 'EDI files', layer: 'ext' },
  { id: 'graph', x: 900, y: 332, w: 150, h: 44, label: 'Microsoft Graph', layer: 'ext' },
  { id: 'gh', x: 36, y: 546, w: 156, h: 46, label: 'GitHub Actions', sub: 'OIDC', layer: 'ops' },
  { id: 'acr', x: 212, y: 546, w: 156, h: 46, label: 'Container registry', layer: 'ops' },
  { id: 'obs', x: 388, y: 546, w: 150, h: 46, label: 'Observability', layer: 'ops' },
  { id: 'backup', x: 558, y: 546, w: 130, h: 46, label: 'Backups', layer: 'ops' },
  { id: 'scale', x: 708, y: 546, w: 150, h: 46, label: 'Scale profiles', layer: 'ops' },
];

const EDGES = [
  ['staff', 'entra'],
  ['staff', 'web'],
  ['staff', 'webstg'],
  ['staff', 'ext'],
  ['ext', 'evv'],
  ['web', 'proxy'],
  ['webstg', 'proxy'],
  ['proxy', 'apim'],
  ['apim', 'api'],
  ['api', 'cronapi'],
  ['api', 'hooks'],
  ['api', 'pg'],
  ['api', 'redis'],
  ['api', 'blob'],
  ['alembic', 'pg'],
  ['sup', 'jobs'],
  ['jobs', 'localapi'],
  ['localapi', 'pg'],
  ['jobs', 'apim'],
  ['legacy', 'pg'],
  ['jobs', 'aid'],
  ['api', 'llm'],
  ['intake', 'jobs'],
  ['intake', 'blob'],
  ['blob', 'hooks'],
  ['evv', 'jobs'],
  ['emr', 'legacy'],
  ['api', 'payers'],
  ['payers', 'hooks'],
  ['graph', 'jobs'],
  ['gh', 'acr'],
  ['acr', 'web'],
  ['acr', 'webstg'],
  ['acr', 'api'],
  ['acr', 'localapi'],
  ['api', 'obs'],
  ['pg', 'backup'],
  ['scale', 'api'],
];

const PATHS = {
  prod: [
    ['staff', 'entra'],
    ['staff', 'web', 'proxy', 'apim', 'api', 'pg'],
    ['api', 'redis'],
    ['jobs', 'localapi', 'pg'],
    ['gh', 'acr', 'web'],
  ],
  staging: [
    ['staff', 'entra'],
    ['staff', 'webstg', 'proxy', 'apim', 'api', 'pg'],
    ['api', 'redis'],
    ['gh', 'acr', 'webstg'],
  ],
};

function nodeById(id) {
  return NODES.find((node) => node.id === id);
}

function center(node) {
  return { x: node.x + node.w / 2, y: node.y + node.h / 2 };
}

export default function ArchitectureDiagram() {
  const [env, setEnv] = useState('prod');
  const [pathIndex, setPathIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState('api');
  const [reduced, setReduced] = useState(false);

  const paths = PATHS[env];
  const activePath = paths[pathIndex % paths.length];

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    setPathIndex(0);
    setStep(0);
  }, [env]);

  useEffect(() => {
    if (reduced) return undefined;
    const id = window.setInterval(() => {
      setStep((current) => {
        const path = PATHS[env][pathIndex % PATHS[env].length];
        if (current + 1 < path.length) return current + 1;
        setPathIndex((value) => (value + 1) % PATHS[env].length);
        return 0;
      });
    }, 700);
    return () => window.clearInterval(id);
  }, [env, pathIndex, reduced]);

  const lit = useMemo(() => new Set(reduced ? activePath : activePath.slice(0, step + 1)), [activePath, reduced, step]);
  const selectedNode = nodeById(selected);

  return (
    <div className="arch-shell arch-shell-wide">
      <div className="arch-toolbar">
        <p className="arch-banner">Public architecture · request path lighting · no hostnames</p>
        <div className="arch-toggle" role="group" aria-label="Environment">
          <button type="button" className={env === 'prod' ? 'is-active' : ''} onClick={() => setEnv('prod')}>
            Production
          </button>
          <button type="button" className={env === 'staging' ? 'is-active' : ''} onClick={() => setEnv('staging')}>
            Staging
          </button>
        </div>
      </div>
      <div className="arch-scroll">
        <svg
          className="arch-svg arch-svg-wide"
          viewBox="0 0 1080 620"
          role="img"
          aria-label={`Interactive architecture diagram, ${env} request path`}
        >
          <defs>
            <linearGradient id="arch-line" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#7ee0d6" />
              <stop offset="100%" stopColor="#f0b429" />
            </linearGradient>
          </defs>
          {EDGES.map(([from, to]) => {
            const a = center(nodeById(from));
            const b = center(nodeById(to));
            const active = lit.has(from) && lit.has(to);
            const dimEnv =
              (env === 'prod' && (from === 'webstg' || to === 'webstg')) ||
              (env === 'staging' && (from === 'web' || to === 'web'));
            return (
              <line
                key={`${from}-${to}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                className={`arch-edge ${active ? 'is-active' : ''} ${dimEnv ? 'is-dim' : ''}`}
              />
            );
          })}
          {NODES.map((node) => {
            const active = lit.has(node.id) || selected === node.id;
            const dim =
              (env === 'prod' && node.env === 'staging') || (env === 'staging' && node.env === 'prod');
            return (
              <g
                key={node.id}
                transform={`translate(${node.x} ${node.y})`}
                className={`arch-card ${active ? 'is-active' : ''} ${dim ? 'is-dim' : ''}`}
                onClick={() => setSelected(node.id)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setSelected(node.id);
                  }
                }}
                role="button"
                tabIndex={0}
              >
                <rect width={node.w} height={node.h} rx="10" />
                <text x={node.w / 2} y={node.sub ? 22 : 28} textAnchor="middle">
                  {node.label}
                </text>
                {node.sub ? (
                  <text className="arch-sub" x={node.w / 2} y={38} textAnchor="middle">
                    {node.sub}
                  </text>
                ) : null}
              </g>
            );
          })}
        </svg>
      </div>
      <p className="arch-selected">
        <strong>{selectedNode.label}</strong>
        {selectedNode.sub ? ` · ${selectedNode.sub}` : ''}
        {` · ${env === 'prod' ? 'Production path' : 'Staging path'}: ${activePath
          .map((id) => nodeById(id).label)
          .join(' → ')}`}
      </p>
    </div>
  );
}
