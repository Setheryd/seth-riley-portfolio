"use client";

import { useState } from "react";
import { lookUrl } from "@/app/lib/share";
import { useLook } from "./ThemeProvider";

const OPTIONS = [
  { id: "clean", label: "Clean" },
  { id: "cinematic", label: "Cinematic" },
  { id: "console", label: "Console" },
];

export default function ThemeSwitcher({ placement = "float" }) {
  const { look, setLook } = useLook();
  const [copied, setCopied] = useState(false);

  async function copyLook() {
    const url = lookUrl(look);
    try {
      if (navigator.share && placement !== "hero") {
        await navigator.share({ title: "Seth Riley", text: "Same engineer, three interfaces.", url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch (error) {
      if (error?.name !== "AbortError") {
        await navigator.clipboard.writeText(url).catch(() => {});
        setCopied(true);
      }
    }
  }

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
      <button type="button" className="look-copy" onClick={copyLook}>
        {copied ? "Copied" : "Copy link to this look"}
      </button>
    </div>
  );
}
