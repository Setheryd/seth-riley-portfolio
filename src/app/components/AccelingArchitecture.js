'use client';

import { useEffect, useMemo, useState } from 'react';
import { accelingArchitecture } from '@/app/data';
import usePrefersReducedMotion from '@/app/hooks/usePrefersReducedMotion';

const WIDTH = 920;
const HEIGHT = 560;

function point(node) {
  return { x: (node.x / 100) * WIDTH, y: (node.y / 100) * HEIGHT };
}

export default function AccelingArchitecture() {
  const reduced = usePrefersReducedMotion();
  const [env, setEnv] = useState('prod');
  const [step, setStep] = useState(0);
  const path = accelingArchitecture.paths[env];
  const nodeMap = useMemo(
    () => Object.fromEntries(accelingArchitecture.nodes.map((node) => [node.id, node])),
    []
  );

  useEffect(() => {
    setStep(0);
    if (reduced) return undefined;
    const timer = window.setInterval(() => {
      setStep((value) => (value + 1) % path.length);
    }, 900);
    return () => window.clearInterval(timer);
  }, [env, path.length, reduced]);

  const lit = new Set(reduced ? path : path.slice(0, step + 1));

  return (
    <div className="panel acceling-arch" data-arch-env={env} data-arch-step={step}>
      <div className="arch-toolbar">
        <p className="kicker">Request path</p>
        <div className="arch-toggle" role="group" aria-label="Environment">
          {['prod', 'staging'].map((value) => (
            <button
              key={value}
              type="button"
              className={env === value ? 'is-active' : undefined}
              aria-pressed={env === value}
              onClick={() => setEnv(value)}
            >
              {value === 'prod' ? 'Production' : 'Staging'}
            </button>
          ))}
        </div>
      </div>
      <svg className="topology-svg acceling-arch-svg" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={accelingArchitecture.caption}>
        {accelingArchitecture.edges
          .filter(([, , kind]) => kind === env || kind === 'jobs')
          .map(([from, to, kind]) => {
            const a = point(nodeMap[from]);
            const b = point(nodeMap[to]);
            const active = lit.has(from) && lit.has(to) && kind === env;
            return (
              <line
                key={`${from}-${to}-${kind}`}
                className={`topology-edge${active ? ' drawn' : ''}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
              />
            );
          })}
        {accelingArchitecture.nodes.map((node) => {
          const { x, y } = point(node);
          const dim = !node.paths.includes(env) && !node.paths.includes('jobs');
          return (
            <g
              key={node.id}
              className={`topology-node${lit.has(node.id) ? ' is-active' : ''}${dim ? ' is-dim' : ''}`}
              transform={`translate(${x} ${y})`}
            >
              <rect x="-70" y="-18" width="140" height="36" rx="10" />
              <text textAnchor="middle" dominantBaseline="middle">
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="muted">{accelingArchitecture.caption}</p>
    </div>
  );
}
