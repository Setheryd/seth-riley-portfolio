"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const RackScene = dynamic(() => import("./RackScene"), {
  ssr: false,
  loading: () => <div className="scene-fallback">Preparing the rack…</div>,
});

export default function RackSection() {
  const [live, setLive] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 760;
    let webgl = false;
    try {
      webgl = Boolean(document.createElement("canvas").getContext("webgl"));
    } catch {
      webgl = false;
    }
    setLive(!reduce && !small && webgl);
  }, []);

  return (
    <section id="rack" className="rack-section" aria-labelledby="rack-heading">
      <div className="reveal-sticky">
        <p className="kicker">Second beat</p>
        <h2 id="rack-heading">The rack comes apart, then becomes the lab</h2>
        <p className="lede">Compute, storage, network, and power slide out, then settle as Sentinel, Pilot, AccelingPC, and the droplet.</p>
        {live ? (
          <RackScene />
        ) : (
          <div className="scene-fallback">
            <strong>Sentinel · Pilot · AccelingPC · Droplet</strong>
            <p>Static view for reduced motion, small screens, or no WebGL.</p>
          </div>
        )}
      </div>
    </section>
  );
}
