"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { navItems, site } from "@/app/data";

export default function CommandPalette({ open, onClose }) {
  const inputRef = useRef(null);
  const [query, setQuery] = useState("");
  const actions = useMemo(
    () => [
      ...navItems.map((item) => ({
        id: item.id,
        label: item.label,
        run: () => document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth", block: "start" }),
      })),
      { id: "resume", label: "Download résumé", run: () => {
        const link = document.createElement("a");
        link.href = site.resumePath;
        link.download = site.resumeDownload;
        link.click();
      } },
      { id: "linkedin", label: "LinkedIn", run: () => window.open(site.linkedin, "_blank", "noopener,noreferrer") },
    ],
    []
  );
  const filtered = actions.filter((action) => action.label.toLowerCase().includes(query.trim().toLowerCase()));

  useEffect(() => {
    if (!open) return undefined;
    setQuery("");
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());
    return () => window.cancelAnimationFrame(frame);
  }, [open]);

  if (!open) return null;

  return (
    <div className="palette-backdrop" onClick={onClose} role="presentation">
      <div className="palette" role="dialog" aria-modal="true" aria-label="Command palette" onClick={(event) => event.stopPropagation()}>
        <input
          ref={inputRef}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Jump to a section, résumé, or LinkedIn"
          onKeyDown={(event) => {
            if (event.key === "Escape") onClose();
            if (event.key === "Enter" && filtered[0]) {
              filtered[0].run();
              onClose();
            }
          }}
        />
        <div className="palette-list">
          {filtered.map((action) => (
            <button
              key={action.id}
              type="button"
              onClick={() => {
                action.run();
                onClose();
              }}
            >
              {action.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
