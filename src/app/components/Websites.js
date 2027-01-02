'use client';

import { useState } from 'react';
import Image from 'next/image';

function WebsiteCard({ website }) {
  const [index, setIndex] = useState(0);
  const page = website.pages[index];
  const total = website.pages.length;

  const prev = () => setIndex((value) => (value - 1 + total) % total);
  const next = () => setIndex((value) => (value + 1) % total);

  return (
    <article className="card gallery">
      <div className="gallery-frame">
        <Image
          src={page.image}
          alt={`${website.name} — ${page.name}`}
          width={960}
          height={600}
        />
      </div>
      <div className="gallery-bar">
        <button type="button" className="btn btn-outline" onClick={prev} aria-label={`Previous ${website.name} screenshot`}>
          Prev
        </button>
        <p>
          {page.name} · {index + 1}/{total}
        </p>
        <button type="button" className="btn btn-outline" onClick={next} aria-label={`Next ${website.name} screenshot`}>
          Next
        </button>
      </div>
      <h3>{website.name}</h3>
      <p>{website.description}</p>
      <a className="card-link" href={website.href} target="_blank" rel="noopener noreferrer">
        Visit site →
      </a>
    </article>
  );
}

export default function Websites({ websites }) {
  return (
    <section id="websites" className="section" aria-labelledby="websites-heading">
      <div className="section-head">
        <div>
          <p className="kicker mono">Shipped sites</p>
          <h2 id="websites-heading">Websites</h2>
        </div>
      </div>
      <p className="section-lead">
        Public sites associated with earlier product and operations work. Screenshots are from the
        existing portfolio archive.
      </p>
      <div className="site-grid">
        {websites.map((website) => (
          <WebsiteCard key={website.name} website={website} />
        ))}
      </div>
    </section>
  );
}
