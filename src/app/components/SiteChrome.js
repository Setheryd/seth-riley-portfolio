"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useState } from "react";
import { navItems, site } from "@/app/data";
import { useLook } from "./ThemeProvider";

const CommandPalette = dynamic(() => import("./CommandPalette"), { ssr: false });

function formatClock(date) {
  return date.toLocaleTimeString("en-US", { hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

export default function SiteChrome({ children }) {
  const { look } = useLook();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [clock, setClock] = useState("");
  const [active, setActive] = useState("overview");

  useEffect(() => {
    if (look !== "console") return undefined;
    const tick = () => setClock(formatClock(new Date()));
    tick();
    const timer = window.setInterval(tick, 1000);
    const onKey = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      }
      if (event.key === "Escape") setPaletteOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const nodes = navItems.map((item) => document.getElementById(item.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.2, 0.5] }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("keydown", onKey);
      observer.disconnect();
    };
  }, [look]);

  if (look === "console") {
    return (
      <div className="console-shell">
        <header className="console-topbar">
          <div className="traffic" aria-hidden="true"><span /><span /><span /></div>
          <div className="brand-lockup">
            <strong>{site.name}</strong>
            <span>ops.seth-riley.com / console</span>
          </div>
          <div className="topbar-spacer" />
          <div className="live-pill"><span className="live-dot" aria-hidden="true" />DEMO UI</div>
          <time className="clock">{clock || "--:--:--"}</time>
          <button type="button" className="cmd-trigger" onClick={() => setPaletteOpen(true)}>
            Search <kbd>⌘K</kbd>
          </button>
          <button type="button" className="cmd-trigger menu-btn" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? "Close" : "Menu"}
          </button>
        </header>
        <div className="console-body">
          <aside className={menuOpen ? "console-sidebar is-open" : "console-sidebar"}>
            <nav aria-label="Console">
              {navItems.map((item) => (
                <a key={item.id} href={`#${item.id}`} aria-current={active === item.id ? "true" : undefined} onClick={() => setMenuOpen(false)}>
                  {item.label}
                </a>
              ))}
            </nav>
          </aside>
          <div className="console-main">{children}</div>
        </div>
        <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      </div>
    );
  }

  return (
    <>
      <header className="site-nav">
        <a href="#overview" className="brand"><Image src="/icons/icon-192.png" alt="" width={28} height={28} />{site.name}</a>
        <nav aria-label="Primary">
          {navItems.slice(1, 8).map((item) => (
            <a key={item.id} href={`#${item.id}`}>{item.label}</a>
          ))}
        </nav>
      </header>
      {children}
    </>
  );
}
