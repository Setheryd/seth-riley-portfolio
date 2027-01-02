"use client";

import { useLook } from "./ThemeProvider";

export default function ThemeBackdrop() {
  const { look } = useLook();
  if (look === "cinematic") {
    return (
      <div className="theme-backdrop cinematic-sky" aria-hidden="true">
        <div className="starfield" />
        <div className="aurora aurora-a" />
        <div className="aurora aurora-b" />
        <div className="aurora aurora-c" />
        <div className="space-vignette" />
      </div>
    );
  }
  if (look === "console") {
    return <div className="theme-backdrop console-grid" aria-hidden="true" />;
  }
  return <div className="theme-backdrop clean-paper" aria-hidden="true" />;
}
