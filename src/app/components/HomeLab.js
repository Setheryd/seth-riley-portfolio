'use client';

import { useEffect, useState } from 'react';
import { assetSlots, homeLab } from '@/app/data';
import HomeLabScene from './HomeLabScene';
import { OptionalVideo } from './OptionalAsset';

function TopologyFallback({ nodes, activeId, onSelect }) {
  return (
    <ol className="lab-fallback">
      {nodes.map((node) => (
        <li key={node.id}>
          <button
            type="button"
            className={node.id === activeId ? 'is-active' : ''}
            onClick={() => onSelect(node.id)}
          >
            <strong>{node.name}</strong>
            <span>{node.role}</span>
          </button>
        </li>
      ))}
    </ol>
  );
}

export default function HomeLab({ nodes = homeLab.nodes, assets = {} }) {
  const [activeId, setActiveId] = useState(nodes[0].id);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [webgl, setWebgl] = useState(true);
  const [sceneReady, setSceneReady] = useState(false);
  const active = nodes.find((node) => node.id === activeId) || nodes[0];

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(media.matches);
    sync();
    media.addEventListener('change', sync);
    try {
      const canvas = document.createElement('canvas');
      setWebgl(Boolean(canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
    } catch {
      setWebgl(false);
    }
    const section = document.getElementById('stack');
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setSceneReady(true);
      },
      { rootMargin: '240px' }
    );
    if (section) observer.observe(section);
    return () => {
      media.removeEventListener('change', sync);
      observer.disconnect();
    };
  }, []);

  const showScene = webgl && !reducedMotion && sceneReady;

  return (
    <section id="stack" className="section" aria-labelledby="stack-heading">
      <div className="section-head">
        <div>
          <p className="kicker mono">Home lab · hybrid mesh</p>
          <h2 id="stack-heading">{homeLab.heading}</h2>
        </div>
        <span className="badge">{homeLab.mesh}</span>
      </div>
      <p className="section-lead">{homeLab.summary}</p>

      <div className="lab-layout card">
        <div className="lab-stage">
          <OptionalVideo
            src={assetSlots.labLoop}
            available={assets.labLoop}
            poster={assets.labPoster ? assetSlots.labPoster : undefined}
            className="lab-video"
            fallback={
              showScene ? (
                <HomeLabScene
                  nodes={nodes}
                  activeId={activeId}
                  onSelect={setActiveId}
                  reducedMotion={reducedMotion}
                />
              ) : (
                <TopologyFallback nodes={nodes} activeId={activeId} onSelect={setActiveId} />
              )
            }
          />
        </div>
        <div className="lab-panel">
          <div className="lab-nodes" role="tablist" aria-label="Home lab nodes">
            {nodes.map((node) => (
              <button
                key={node.id}
                type="button"
                role="tab"
                aria-selected={node.id === activeId}
                className={node.id === activeId ? 'is-active' : ''}
                onClick={() => setActiveId(node.id)}
              >
                <span className="mono">{node.name}</span>
                <span>{node.role}</span>
              </button>
            ))}
          </div>
          <article className="lab-detail">
            <p className="mono">{active.role}</p>
            <h3>{active.name}</h3>
            <p>{active.detail}</p>
            {active.motif ? <p className="mono">Motif: {active.motif}</p> : null}
            <p className="card-note">Connected over the {homeLab.mesh}. No addresses or ports are published.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
