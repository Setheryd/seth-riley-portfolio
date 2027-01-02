"use client";

import { navItems, site } from "@/app/data";
import { useLook } from "./ThemeProvider";

export default function SiteChrome({ children }) {
  const { look } = useLook();

  if (look === "console") {
    return (
      <div className="console-shell">
        <header className="console-topbar">
          <strong>{site.name}</strong>
          <span>ops console</span>
        </header>
        <div className="console-body">
          <aside className="console-sidebar">
            <nav aria-label="Console">
              {navItems.map((item) => (
                <a key={item.id} href={`#${item.id}`}>{item.label}</a>
              ))}
            </nav>
          </aside>
          <div className="console-main">{children}</div>
        </div>
      </div>
    );
  }

  return (
    <>
      <header className="site-nav">
        <a href="#overview" className="brand">{site.name}</a>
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
