"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const AnamorphScene = dynamic(() => import("./AnamorphScene"), {
  ssr: false,
  loading: () => <div className="scene-fallback">Preparing the reveal…</div>,
});

export default function AnamorphReveal() {
  const sectionRef = useRef(null);
  const progressRef = useRef(0.5);
  const [ready, setReady] = useState(false);
  const [fallback, setFallback] = useState(true);
  const [aligned, setAligned] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 760;
    let webgl = false;
    try {
      webgl = Boolean(document.createElement("canvas").getContext("webgl"));
    } catch {
      webgl = false;
    }
    setFallback(reduce || small || !webgl);

    const section = sectionRef.current;
    if (!section) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setReady(true);
      },
      { rootMargin: "280px" }
    );
    observer.observe(section);

    const forced = new URLSearchParams(window.location.search).get("reveal");
    const onScroll = () => {
      if (forced != null && forced !== "") {
        const value = Math.min(1, Math.max(0, Number(forced)));
        progressRef.current = value;
        setProgress(value);
        return;
      }
      const rect = section.getBoundingClientRect();
      const span = Math.max(section.offsetHeight - window.innerHeight, 1);
      const next = Math.min(1, Math.max(0, -rect.top / span));
      progressRef.current = next;
      setProgress(next);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section ref={sectionRef} id="reveal" className="reveal-section" aria-labelledby="reveal-heading">
      <div className="reveal-sticky">
        <p className="kicker">Perspective</p>
        <h2 id="reveal-heading">One angle resolves the noise</h2>
        <p className="lede">
          Fragments stay at fixed positions. Scroll orbits the camera. At the midpoint they line up as SETH RILEY.
        </p>
        <div className="scene-stage" data-reveal-progress={progress.toFixed(2)} data-reveal-state={aligned ? "aligned" : "scattered"}>
          {fallback || !ready ? (
            <div className="scene-fallback">
              <strong>SETH RILEY</strong>
              <p>Static view for reduced motion, small screens, or no WebGL.</p>
            </div>
          ) : (
            <AnamorphScene progressRef={progressRef} onAlign={setAligned} />
          )}
          <p className="scene-hud">{fallback ? "Static" : aligned ? "Aligned" : "Orbiting"} · {Math.round(progress * 100)}%</p>
        </div>
      </div>
    </section>
  );
}
