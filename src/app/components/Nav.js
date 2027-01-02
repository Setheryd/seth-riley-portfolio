'use client';

import { useEffect, useState } from 'react';
import { site } from '@/app/data';
import ThemeToggle from './ThemeToggle';

const links = [
  { href: '#mission', label: 'About' },
  { href: '#reveal', label: 'Reveal' },
  { href: '#stack', label: 'Stack' },
  { href: '#sre', label: 'SRE' },
  { href: '#acceling', label: 'Acceling' },
  { href: '#projects', label: 'Work' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="nav">
      <div className="nav-inner">
        <a className="brand" href="#main">
          <span className="brand-mark" aria-hidden="true">
            SR
          </span>
          Seth Riley
        </a>
        <nav aria-label="Primary">
          <ul className="nav-links">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="nav-actions">
          <a className="btn btn-outline nav-resume" href={site.resumePath}>
            Résumé
          </a>
          <ThemeToggle />
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>
      <div id="mobile-nav" className={`mobile-panel${open ? ' open' : ''}`}>
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
        <a href={site.resumePath} onClick={() => setOpen(false)}>
          Résumé
        </a>
        <a href={site.linkedin} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
          LinkedIn
        </a>
        <a href={`mailto:${site.email}`} onClick={() => setOpen(false)}>
          Email
        </a>
      </div>
    </header>
  );
}
