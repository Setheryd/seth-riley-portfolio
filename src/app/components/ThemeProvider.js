"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { persistLook, readStoredLook } from "@/app/lib/theme";

const ThemeContext = createContext({ look: "clean", setLook: () => {} });

export function ThemeProvider({ children }) {
  const [look, setLookState] = useState("clean");
  const [flash, setFlash] = useState("");

  useEffect(() => {
    const initial = readStoredLook();
    setLookState(initial);
    document.documentElement.dataset.look = initial;
  }, []);

  const setLook = useCallback((next) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const apply = () => {
      const value = persistLook(next);
      setLookState(value);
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
