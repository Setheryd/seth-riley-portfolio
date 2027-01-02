'use client';

import { useEffect, useState } from 'react';
import { site } from '@/app/data';

const links = [
  { href: '#mission', label: 'Mission' },
  { href: '#sre', label: 'SRE' },
  { href: '#fit', label: 'Fit' },
  { href: '#acceling', label: 'Acceling' },
  { href: '#stack', label: 'Stack' },
  { href: '#projects', label: 'Work' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#venture', label: 'Venture' },
  { href: '#contact', label: 'Contact' },
];

export default function SiteNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('nav-open', open);
    return () => document.body.classList.remove('nav-open');
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`site-nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="site-nav-inner">
        <a href="#main" className="brand" onClick={close}>
          <span className="brand-mark" aria-hidden="true">
            SR
          </span>
          <span className="brand-copy">
            <strong>{site.name}</strong>
            <em>Platform / SRE</em>
          </span>
        </a>

        <nav className="nav-desktop" aria-label="Primary">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a className="nav-resume" href={site.resumePath} download>
            Résumé
          </a>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <span aria-hidden="true">{open ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </div>

      <nav id="mobile-nav" className={`nav-mobile ${open ? 'is-open' : ''}`} aria-label="Mobile" hidden={!open}>
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={close}>
            {link.label}
          </a>
        ))}
        <a href={site.resumePath} download onClick={close}>
          Download résumé
        </a>
        <a href={site.linkedin} target="_blank" rel="noopener noreferrer" onClick={close}>
          LinkedIn
        </a>
      </nav>
    </header>
  );
}
