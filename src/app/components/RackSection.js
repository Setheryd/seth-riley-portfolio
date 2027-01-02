"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { decideFx } from "@/app/lib/fx";

const RackScene = dynamic(() => import("./RackScene"), {
  ssr: false,
  loading: () => <div className="scene-fallback">Preparing the rack…</div>,
});

export default function RackSection() {
  const sectionRef = useRef(null);
  const [mode, setMode] = useState("pending");
  const [near, setNear] = useState(false);

  useEffect(() => {
    let cancelled = false;
    decideFx().then((next) => {
      if (!cancelled) setMode(next);
    });
    const section = sectionRef.current;
    if (!section) return undefined;
    const observer = new IntersectionObserver(
      (entries) => setNear(entries.some((entry) => entry.isIntersecting)),
      { rootMargin: "120px" }
    );
    observer.observe(section);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

  return (
    <section ref={sectionRef} id="rack" className="rack-section" aria-labelledby="rack-heading" data-fx={mode}>
      <div className="reveal-sticky">
        <p className="kicker">Second beat</p>
        <h2 id="rack-heading">The rack comes apart, then becomes the lab</h2>
        <p className="lede">Compute, storage, network, and power slide out, then settle as Sentinel, Pilot, AccelingPC, and the droplet.</p>
        {mode === "full" && near ? (
          <RackScene />
        ) : (
          <div className="scene-fallback">
            <strong>Sentinel · Pilot · AccelingPC · Droplet</strong>
            <p>{mode === "pending" ? "Checking the graphics path…" : "Static view for reduced motion or a slow graphics path."}</p>
          </div>
        )}
      </div>
    </section>
  );
}
