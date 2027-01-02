'use client';

import { useEffect, useMemo, useState } from 'react';
import { architectureLayers, architecturePaths } from '@/app/accelingCases';

export default function ArchitectureDiagram() {
  const [env, setEnv] = useState('production');
  const [pathId, setPathId] = useState(architecturePaths[0].id);
  const [step, setStep] = useState(0);
  const [reduce, setReduce] = useState(false);

  const path = architecturePaths.find((item) => item.id === pathId) || architecturePaths[0];
  const activeId = path.steps[Math.min(step, path.steps.length - 1)];

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduce(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    setStep(0);
  }, [pathId, env]);

  useEffect(() => {
    if (reduce) return undefined;
    const id = setInterval(() => {
      setStep((value) => (value + 1) % path.steps.length);
    }, 900);
    return () => clearInterval(id);
  }, [path.steps.length, reduce]);

  const lit = useMemo(() => new Set(path.steps.slice(0, step + 1)), [path.steps, step]);

  return (
    <div className="arch-board card" id="architecture">
      <div className="arch-toolbar">
        <div className="arch-toggle" role="group" aria-label="Environment">
          <button type="button" className={env === 'production' ? 'is-on' : ''} onClick={() => setEnv('production')}>
            Production
          </button>
          <button type="button" className={env === 'staging' ? 'is-on' : ''} onClick={() => setEnv('staging')}>
            Staging
          </button>
        </div>
        <div className="arch-paths" role="group" aria-label="Request path">
          {architecturePaths.map((item) => (
            <button
              key={item.id}
              type="button"
              className={item.id === pathId ? 'is-on' : ''}
              onClick={() => setPathId(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <p className="arch-status mono">
        {env === 'production' ? 'Production path' : 'Staging path'} · {path.label}
        {reduce ? ' · motion reduced' : ''}
      </p>

      <div className="arch-layers">
        {architectureLayers.map((layer) => (
          <section key={layer.id} className="arch-layer" aria-label={layer.label}>
            <h3>{layer.label}</h3>
            <div className="arch-nodes">
              {layer.nodes.map((node) => {
                const envDim = node.env && node.env !== env;
                const onPath = path.steps.includes(node.id) || (node.id === 'webstg' && path.steps.includes('web') && env === 'staging');
                const active = activeId === node.id || (node.id === 'webstg' && activeId === 'web' && env === 'staging');
                const litNode = lit.has(node.id) || (node.id === 'webstg' && lit.has('web') && env === 'staging');
                return (
                  <button
                    key={node.id}
                    type="button"
                    className={`arch-node${litNode && onPath ? ' is-lit' : ''}${active ? ' is-active' : ''}${envDim ? ' is-dim' : ''}`}
                    onClick={() => {
                      const index = path.steps.indexOf(node.id === 'webstg' ? 'web' : node.id);
                      if (index >= 0) setStep(index);
                    }}
                  >
                    <strong>{node.label}</strong>
                    <span>{node.id === 'pg' ? `3 databases, ${env}` : node.id === 'apim' ? `${env} path` : node.detail}</span>
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
