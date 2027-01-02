'use client';

import { useEffect, useMemo, useState } from 'react';
import { modelCredits, navItems, site } from '@/app/data';
import CommandPalette from './CommandPalette';
import AuroraField from './AuroraField';
import SpotlightCursor from './SpotlightCursor';

function formatClock(date) {
  return date.toLocaleTimeString('en-US', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

export default function AppChrome({ children }) {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [clock, setClock] = useState('');
  const [active, setActive] = useState('overview');

  const sectionIds = useMemo(() => navItems.map((item) => item.id), []);

  useEffect(() => {
    const tick = () => setClock(formatClock(new Date()));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      const isPalette = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k';
      if (isPalette) {
        event.preventDefault();
        setPaletteOpen((open) => !open);
        setMenuOpen(false);
      }
      if (event.key === 'Escape') {
        setPaletteOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const nodes = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (!nodes.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActive(visible.target.id);
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.15, 0.4, 0.7] }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [sectionIds]);

  useEffect(() => {
    document.body.style.overflow = menuOpen || paletteOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen, paletteOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="console-shell">
      <AuroraField />
      <SpotlightCursor />
      <header className="console-topbar">
        <div className="traffic" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="brand-lockup">
          <strong>{site.name}</strong>
          <span>ops.seth-riley.com / console</span>
        </div>
        <div className="topbar-spacer" />
        <div className="live-pill">
          <span className="live-dot" aria-hidden="true" />
          DEMO UI
        </div>
        <time className="clock" dateTime={clock} aria-label="Local time">
          {clock || '--:--:--'}
        </time>
        <button
          type="button"
          className="cmd-trigger"
          onClick={() => setPaletteOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={paletteOpen}
        >
          Search
          <kbd>⌘K</kbd>
        </button>
        <button
          type="button"
          className="icon-btn menu-btn"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </header>

      {menuOpen ? (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
        </nav>
      ) : null}

      <div className="console-body">
        <aside className="console-sidebar">
          <nav aria-label="Console">
            {navItems.map((item) => (
              <a
                key={item.id}
                className="nav-link"
                href={`#${item.id}`}
                aria-current={active === item.id ? 'true' : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </aside>
        <div>
          {children}
          <footer className="site-footer">
            <p>
              {site.name} · {site.title} · {site.relocation}
            </p>
            <p>
              3D credits: NVIDIA SimReady Assets (CC BY 4.0), asset computer_desktop_tower_a01.
              Circuit Board by Benny Weimer, Poly Haven, CC0. Desk computer, satellite dish, and craft by Kenney, CC0.
              Server rack, GPU, network switch, and chip are procedural Three.js models.
            </p>
            <ul className="credit-list">
              {modelCredits.map((credit) => (
                <li key={credit.name}>
                  <a href={credit.source} target="_blank" rel="noopener noreferrer">
                    {credit.name}
                  </a>{' '}
                  · {credit.author} · {credit.license}
                </li>
              ))}
            </ul>
          </footer>
        </div>
      </div>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </div>
  );
}
