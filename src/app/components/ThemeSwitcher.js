"use client";

import { useLook } from "./ThemeProvider";

const OPTIONS = [
  { id: "clean", label: "Clean" },
  { id: "cinematic", label: "Cinematic" },
  { id: "console", label: "Console" },
];

export default function ThemeSwitcher({ placement = "float" }) {
  const { look, setLook } = useLook();

  return (
    <div className={placement === "hero" ? "look-switch look-switch-hero" : "look-switch"} role="group" aria-label="Aesthetic">
      <p className="look-switch-tip">Same engineer, three interfaces.</p>
      {OPTIONS.map((option) => (
        <button
          key={option.id}
          type="button"
          className={look === option.id ? "is-on" : ""}
          aria-pressed={look === option.id}
          onClick={() => setLook(option.id)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
