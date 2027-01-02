'use client';

import dynamic from 'next/dynamic';
import { homelab } from '@/app/data';
import usePrefersReducedMotion from '@/app/hooks/usePrefersReducedMotion';

const HomelabCanvas = dynamic(() => import('./HomelabCanvas'), {
  ssr: false,
  loading: () => <div className="homelab-canvas homelab-fallback">Loading topology…</div>,
});

export default function HomelabStack() {
  const reduced = usePrefersReducedMotion();

  return (
    <section id="homelab" className="section" aria-labelledby="homelab-heading">
      <div className="section-head">
        <div>
          <p className="kicker">Home lab</p>
          <h2 id="homelab-heading">The stack</h2>
        </div>
        <p className="section-copy">{homelab.caption}</p>
      </div>
      <div className="panel homelab-panel">
        {reduced ? (
          <div className="homelab-canvas homelab-fallback">Reduced motion: static topology list below.</div>
        ) : (
          <HomelabCanvas reduced={reduced} />
        )}
        <div className="homelab-nodes">
          {homelab.nodes.map((node) => (
            <article key={node.id} className="homelab-node">
              <h3>{node.label}</h3>
              <p>{node.detail}</p>
            </article>
          ))}
          <article className="homelab-node">
            <h3>Tailscale mesh</h3>
            <p>Connects Sentinel, Pilot, AccelingPC, and the DigitalOcean droplet.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
