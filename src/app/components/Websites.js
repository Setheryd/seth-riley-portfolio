'use client';

import { useState } from 'react';
import Image from 'next/image';

function SurfaceCard({ website }) {
  const [index, setIndex] = useState(0);
  const page = website.pages[index];

  const move = (delta) => {
    setIndex((current) => (current + delta + website.pages.length) % website.pages.length);
  };

  return (
    <article className="panel surface-card">
      <header>
        <div>
          <h3>{website.name}</h3>
          <p>{website.description}</p>
        </div>
      </header>
      <div className="surface-stage">
        <Image
          src={page.image}
          alt={`${website.name} — ${page.name}`}
          width={960}
          height={600}
        />
      </div>
      <div className="surface-controls" role="tablist" aria-label={`${website.name} screenshots`}>
        {website.pages.map((item, pageIndex) => (
          <button
            key={item.name}
            type="button"
            role="tab"
            aria-selected={pageIndex === index}
            aria-current={pageIndex === index ? 'true' : undefined}
            onClick={() => setIndex(pageIndex)}
          >
            {item.name}
          </button>
        ))}
      </div>
      <div className="surface-controls">
        <button type="button" onClick={() => move(-1)}>
          Previous
        </button>
        <button type="button" onClick={() => move(1)}>
          Next
        </button>
      </div>
    </article>
  );
}

export default function Websites({ websites }) {
  return (
    <section id="surfaces" className="section" aria-labelledby="surfaces-heading">
      <div className="section-head">
        <div>
          <p className="kicker">Deployed surfaces</p>
          <h2 id="surfaces-heading">Websites</h2>
        </div>
        <p className="section-copy">Screenshot gallery with keyboard-reachable tabs and previous/next controls.</p>
      </div>
      <div className="surface-grid">
        {websites.map((website) => (
          <SurfaceCard key={website.name} website={website} />
        ))}
      </div>
    </section>
  );
}
