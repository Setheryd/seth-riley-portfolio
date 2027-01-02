"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { decideFx, onScrollFrame, sectionProgress } from "@/app/lib/fx";

const AnamorphScene = dynamic(() => import("./AnamorphScene"), {
  ssr: false,
  loading: () => <div className="scene-fallback">Preparing the reveal…</div>,
});

export default function AnamorphReveal() {
  const sectionRef = useRef(null);
  const progressRef = useRef(0);
  const [ready, setReady] = useState(false);
  const [mode, setMode] = useState("pending");
  const [aligned, setAligned] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let cancelled = false;
    decideFx().then((next) => {
      if (!cancelled) setMode(next);
    });

    const section = sectionRef.current;
    if (!section) return undefined;
    const observer = new IntersectionObserver(
      (entries) => setReady(entries.some((entry) => entry.isIntersecting)),
      { rootMargin: "120px" }
    );
    observer.observe(section);

    const forced = new URLSearchParams(window.location.search).get("reveal");
    const stop = onScrollFrame(() => {
      if (forced != null && forced !== "") {
        const value = Math.min(1, Math.max(0, Number(forced)));
        progressRef.current = value;
        setProgress(value);
        return;
      }
      const next = sectionProgress(section);
      progressRef.current = next;
      setProgress(next);
    });
    return () => {
      cancelled = true;
      observer.disconnect();
      stop();
    };
  }, []);

  const lite = mode !== "full";

  return (
    <section ref={sectionRef} id="reveal" className="reveal-section" aria-labelledby="reveal-heading">
      <div className="reveal-sticky">
        <div className="reveal-copy">
          <p className="kicker">Perspective</p>
          <h2 id="reveal-heading">One angle resolves the noise</h2>
          <p className="lede">
            Fragments stay at fixed positions. Scroll orbits the camera. At the midpoint they line up as SETH RILEY.
          </p>
        </div>
        <div className="scene-stage" data-reveal-progress={progress.toFixed(2)} data-reveal-state={aligned ? "aligned" : "scattered"} data-fx={mode}>
          {lite || !ready ? (
            <div className="scene-fallback">
              <strong>SETH RILEY</strong>
              <p>{mode === "pending" ? "Checking the graphics path…" : "Static view for reduced motion or a slow graphics path."}</p>
            </div>
          ) : (
            <AnamorphScene progressRef={progressRef} onAlign={setAligned} />
          )}
          <p className="scene-hud">{lite ? "Static" : aligned ? "Aligned" : "Orbiting"} · {Math.round(progress * 100)}%</p>
        </div>
      </div>
    </section>
  );
}
