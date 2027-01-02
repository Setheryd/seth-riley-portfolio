"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { persistLook, readStoredLook } from "@/app/lib/theme";

const ThemeContext = createContext({ look: "clean", setLook: () => {} });

export function ThemeProvider({ children }) {
  const [look, setLookState] = useState("clean");
  const [ready, setReady] = useState(false);
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    const initial = readStoredLook();
    setLookState(initial);
    document.documentElement.dataset.look = initial;
    setReady(true);
  }, []);

  const setLook = (next) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const apply = () => {
      const value = persistLook(next);
      setLookState(value);
    };
    if (reduce) {
      apply();
      return;
    }
    setFlash(true);
    window.setTimeout(apply, next === "console" ? 180 : 140);
    window.setTimeout(() => setFlash(false), next === "console" ? 620 : 480);
  };

  const value = useMemo(() => ({ look, setLook, ready }), [look, ready]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
      <div className={flash ? `look-flash is-on look-flash-${look}` : "look-flash"} aria-hidden="true" />
    </ThemeContext.Provider>
  );
}

export function useLook() {
  return useContext(ThemeContext);
}
