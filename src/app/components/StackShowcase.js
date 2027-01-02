'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { homeLab } from '@/app/data';
import Reveal from './Reveal';

const StackTopology = dynamic(() => import('./StackTopology'), {
  ssr: false,
  loading: () => <div className="stack-canvas stack-canvas-fallback">Loading topology…</div>,
});

export default function StackShowcase({ availableModels = {} }) {
  const stageRef = useRef(null);
  const [selectedId, setSelectedId] = useState(homeLab.nodes[0].id);
  const [progress, setProgress] = useState(0);
  const selected = homeLab.nodes.find((node) => node.id === selectedId) || homeLab.nodes[0];

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    const onScroll = () => {
      const rect = stage.getBoundingClientRect();
      const span = Math.max(1, stage.offsetHeight - window.innerHeight);
      const raw = (window.innerHeight * 0.15 - rect.top) / span;
      setProgress(Math.min(1, Math.max(0, raw)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section id="stack" className="section stack-section" aria-labelledby="stack-heading" ref={stageRef}>
      <Reveal>
        <p className="kicker">Home lab</p>
        <h2 id="stack-heading" className="section-title">
          {homeLab.title}
        </h2>
        <p className="section-lede">{homeLab.summary}</p>
      </Reveal>

      <div className="stack-stage">
        <div className="stack-viewport">
          <StackTopology
            nodes={homeLab.nodes}
            links={homeLab.links}
            selectedId={selectedId}
            scrollProgress={progress}
            onSelect={setSelectedId}
            availableModels={availableModels}
          />
          <p className="stack-mesh-label">{homeLab.mesh}</p>
        </div>

        <div className="stack-panel">
          <div className="stack-node-list" role="list">
            {homeLab.nodes.map((node) => (
              <button
                key={node.id}
                type="button"
                className={`stack-node ${node.id === selectedId ? 'is-active' : ''}`}
                onClick={() => setSelectedId(node.id)}
              >
                <strong>{node.label}</strong>
                <span>{node.kind}</span>
              </button>
            ))}
          </div>
          <article className="case-focus" aria-live="polite">
            <p className="kicker">{selected.kind}</p>
            <h3>{selected.label}</h3>
            <p>{selected.detail}</p>
          </article>
        </div>
      </div>
    </section>
  );
}
