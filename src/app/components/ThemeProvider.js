"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { persistLook, readStoredLook } from "@/app/lib/theme";

const ThemeContext = createContext({ look: "clean", setLook: () => {} });

function syncChrome(look) {
  const dark = look !== "clean";
  const theme = document.querySelector('meta[name="theme-color"]');
  if (theme) theme.setAttribute("content", dark ? "#070b12" : "#fafafa");
  const bar = document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]');
  if (bar) bar.setAttribute("content", dark ? "black-translucent" : "default");
}

export function ThemeProvider({ children }) {
  const [look, setLookState] = useState("clean");
  const [flash, setFlash] = useState("");

  useEffect(() => {
    const initial = readStoredLook();
    setLookState(initial);
    document.documentElement.dataset.look = initial;
    syncChrome(initial);
  }, []);

  const setLook = useCallback((next) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const apply = () => {
      const value = persistLook(next);
      setLookState(value);
      syncChrome(value);
    };
    if (reduce || next === look) {
      apply();
      return;
    }
    setFlash(next);
    window.setTimeout(apply, next === "console" ? 220 : 180);
    window.setTimeout(() => setFlash(""), next === "console" ? 780 : 640);
  }, [look]);

  const value = useMemo(() => ({ look, setLook }), [look, setLook]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
      <div className={flash ? `look-flash is-on look-flash-${flash}` : "look-flash"} aria-hidden="true" />
    </ThemeContext.Provider>
  );
}

export function useLook() {
  return useContext(ThemeContext);
}
