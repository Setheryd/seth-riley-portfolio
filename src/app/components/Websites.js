'use client';

import { useState } from 'react';
import Image from 'next/image';
import Reveal from './Reveal';

const websites = [
  {
    name: 'Acceling Software',
    description: 'A software solutions provider specializing in automation and data engineering.',
    pages: [
      { name: 'Home', image: '/acceling-home1.webp' },
      { name: 'Aidgent', image: '/aidgent 1.webp' },
      { name: 'Adhere', image: '/adhere 1.webp' },
      { name: 'Release Notes', image: '/release 1.webp' },
    ],
  },
  {
    name: 'Absolute Caregivers',
    description: 'A home healthcare agency providing compassionate and professional care.',
    pages: [
      { name: 'Home', image: '/absolute 1.webp' },
      { name: 'Services', image: '/absolute 2.webp' },
      { name: 'VIP Care', image: '/absolute 3.webp' },
      { name: 'Careers', image: '/absolute 4.webp' },
      { name: 'South Bend', image: '/absolute 5.webp' },
      { name: 'Blog', image: '/absolute 6.webp' },
    ],
  },
  {
    name: 'Ability Home Health',
    description: 'A trusted provider of in-home health services.',
    pages: [
      { name: 'Home', image: '/ability 1.webp' },
      { name: 'Page 2', image: '/ability 2.webp' },
      { name: 'Page 3', image: '/ability 3.webp' },
    ],
  },
];

function WebsiteGallery({ website }) {
  const [index, setIndex] = useState(0);
  const page = website.pages[index];
  const last = website.pages.length - 1;

  return (
    <article className="site-gallery">
      <div className="site-gallery-frame">
        <Image
          src={page.image}
          alt={`${website.name} — ${page.name} screenshot`}
          width={1280}
          height={720}
          sizes="(max-width: 899px) 92vw, 1100px"
          className="site-gallery-image"
        />
      </div>
      <div className="site-gallery-meta">
        <div>
          <h3>{website.name}</h3>
          <p>{website.description}</p>
          <p className="gallery-page-label">
            {page.name} · {index + 1} / {website.pages.length}
          </p>
        </div>
        <div className="gallery-controls">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => setIndex((value) => (value === 0 ? last : value - 1))}
          >
            Previous
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => setIndex((value) => (value === last ? 0 : value + 1))}
          >
            Next
          </button>
        </div>
      </div>
      <div className="gallery-thumbs" role="tablist" aria-label={`${website.name} screenshots`}>
        {website.pages.map((item, itemIndex) => (
          <button
            key={item.name}
            type="button"
            role="tab"
            aria-selected={itemIndex === index}
            className={itemIndex === index ? 'is-active' : ''}
            onClick={() => setIndex(itemIndex)}
          >
            {item.name}
          </button>
        ))}
      </div>
    </article>
  );
}

export default function Websites() {
  return (
    <section id="websites" className="section" aria-labelledby="websites-heading">
      <Reveal>
        <p className="kicker">04 · Sites</p>
        <h2 id="websites-heading" className="section-title">
          Selected websites
        </h2>
        <p className="section-lede">
          Screenshot galleries from earlier site work. Use previous, next, or the page labels to
          browse each set.
        </p>
      </Reveal>
      <div className="site-gallery-list">
        {websites.map((website) => (
          <Reveal key={website.name}>
            <WebsiteGallery website={website} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
