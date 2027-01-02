'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { navItems, projects, site } from '@/app/data';

function buildActions() {
  const sectionActions = navItems.map((item) => ({
    id: `nav-${item.id}`,
    group: 'Navigate',
    label: item.label,
    hint: item.hint,
    run: () => {
      document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
  }));

  const linkActions = [
    {
      id: 'resume',
      group: 'Open',
      label: 'Download résumé',
      hint: site.resumePath,
      run: () => {
        window.location.href = site.resumePath;
      },
    },
    {
      id: 'linkedin',
      group: 'Open',
      label: 'LinkedIn',
      hint: 'Public profile',
      run: () => window.open(site.linkedin, '_blank', 'noopener,noreferrer'),
    },
    {
      id: 'rig',
      group: 'Navigate',
      label: 'Side venture',
      hint: 'Riley Investment Group',
      run: () => {
        document.getElementById('rig')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      },
    },
  ];

  const projectActions = projects.map((project) => ({
    id: `project-${project.name}`,
    group: 'Services',
    label: project.name,
    hint: project.isPrivate ? 'Private repository' : 'Public link',
    run: () => {
      if (project.href && !project.isPrivate) {
        window.open(project.href, '_blank', 'noopener,noreferrer');
        return;
      }
      document.getElementById('services')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
  }));

  return [...sectionActions, ...linkActions, ...projectActions];
}

export default function CommandPalette({ open, onClose }) {
  const inputRef = useRef(null);
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const actions = useMemo(() => buildActions(), []);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return actions;
    return actions.filter((action) =>
      `${action.label} ${action.hint} ${action.group}`.toLowerCase().includes(needle)
    );
  }, [actions, query]);

  useEffect(() => {
    if (!open) return undefined;
    setQuery('');
    setIndex(0);
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());
    return () => window.cancelAnimationFrame(frame);
  }, [open]);

  useEffect(() => {
    setIndex(0);
  }, [query]);

  if (!open) return null;

  const run = (action) => {
    action.run();
    onClose();
  };

  const onKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setIndex((current) => Math.min(current + 1, Math.max(filtered.length - 1, 0)));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setIndex((current) => Math.max(current - 1, 0));
    } else if (event.key === 'Enter' && filtered[index]) {
      event.preventDefault();
      run(filtered[index]);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
    }
  };

  let lastGroup = '';

  return (
    <div className="palette-backdrop" onClick={onClose} role="presentation">
      <div
        className="palette"
        role="dialog"
        aria-modal="true"
        aria-labelledby="palette-title"
        onClick={(event) => event.stopPropagation()}
        onKeyDown={onKeyDown}
      >
        <h2 id="palette-title" className="sr-only">
          Command palette
        </h2>
        <input
          ref={inputRef}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Jump to a section, service, résumé, or LinkedIn"
          aria-autocomplete="list"
          aria-controls="palette-list"
        />
        <div id="palette-list" className="palette-list" role="listbox">
          {filtered.length === 0 ? (
            <p className="palette-empty">No matching commands.</p>
          ) : (
            filtered.map((action, actionIndex) => {
              const showGroup = action.group !== lastGroup;
              lastGroup = action.group;
              return (
                <div key={action.id}>
                  {showGroup ? <div className="palette-group">{action.group}</div> : null}
                  <button
                    type="button"
                    className="palette-item"
                    role="option"
                    aria-selected={actionIndex === index}
                    onMouseEnter={() => setIndex(actionIndex)}
                    onClick={() => run(action)}
                  >
                    <span>{action.label}</span>
                    <span className="muted">{action.hint}</span>
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
