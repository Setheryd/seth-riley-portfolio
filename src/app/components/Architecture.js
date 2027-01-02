'use client';

import { useEffect, useRef, useState } from 'react';
import { topology } from '@/app/data';
import usePrefersReducedMotion from '@/app/hooks/usePrefersReducedMotion';

const WIDTH = 900;
const HEIGHT = 460;

function nodeById(id) {
  return topology.nodes.find((node) => node.id === id);
}

function point(node) {
  return {
    x: (node.x / 100) * WIDTH,
    y: (node.y / 100) * HEIGHT,
  };
}

export default function Architecture() {
  const reduced = usePrefersReducedMotion();
  const ref = useRef(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    if (reduced) {
      setDrawn(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setDrawn(true);
      },
      { threshold: 0.35 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <section id="topology" className="section" aria-labelledby="topology-heading">
      <div className="section-head">
        <div>
          <p className="kicker">Hybrid infrastructure</p>
          <h2 id="topology-heading">Architecture map</h2>
        </div>
        <p className="section-copy">{topology.caption}</p>
      </div>
      <div className="panel topology-wrap" ref={ref}>
        <svg
          className="topology-svg"
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          role="img"
          aria-labelledby="topology-heading topology-desc"
        >
          <title id="topology-desc">{topology.caption}</title>
          {topology.edges.map(([from, to]) => {
            const a = point(nodeById(from));
            const b = point(nodeById(to));
            return (
              <line
                key={`${from}-${to}`}
                className={`topology-edge${drawn ? ' drawn' : ''}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                style={{ opacity: drawn ? 1 : 0.15 }}
              />
            );
          })}
          {topology.nodes.map((node) => {
            const { x, y } = point(node);
            return (
              <g key={node.id} className="topology-node" transform={`translate(${x} ${y})`}>
                <rect x="-92" y="-22" width="184" height="44" rx="10" />
                <text textAnchor="middle" dominantBaseline="middle">
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
        <div className="topology-list">
          {topology.nodes.map((node) => (
            <article key={node.id}>
              <h3>{node.label}</h3>
              <p className="muted">{node.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
