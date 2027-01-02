"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { homeLab } from "@/app/data";
import { decideFx } from "@/app/lib/fx";

const LabScene = dynamic(() => import("./LabScene"), {
  ssr: false,
  loading: () => <div className="scene-fallback">Preparing the lab…</div>,
});

export default function HomeLab() {
  const [active, setActive] = useState(homeLab.nodes[0].id);
  const [mode, setMode] = useState("pending");
  const [near, setNear] = useState(false);
  const sectionRef = useRef(null);
  const current = homeLab.nodes.find((node) => node.id === active) || homeLab.nodes[0];

  useEffect(() => {
    let cancelled = false;
    decideFx().then((next) => {
      if (!cancelled) setMode(next);
    });
    const section = sectionRef.current;
    if (!section) return undefined;
    const observer = new IntersectionObserver(
      (entries) => setNear(entries.some((entry) => entry.isIntersecting)),
      { rootMargin: "200px" }
    );
    observer.observe(section);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

  return (
    <section ref={sectionRef} id="homelab" className="section" aria-labelledby="lab-heading" data-fx={mode}>
      <p className="kicker">Hybrid stack</p>
      <h2 id="lab-heading">{homeLab.heading}</h2>
      <p className="lede">{homeLab.summary} Tailscale is the mesh between them.</p>
      <div className="lab-layout">
        <div className="scene-stage">
          {mode === "full" && near ? (
            <LabScene nodes={homeLab.nodes} activeId={active} onSelect={setActive} />
          ) : (
            <div className="scene-fallback">
              <strong>Sentinel · Pilot · AccelingPC · Droplet</strong>
              <p>Tailscale connects the four machines.</p>
            </div>
          )}
        </div>
        <div className="lab-detail">
          <div className="seg" role="group" aria-label="Lab nodes">
            {homeLab.nodes.map((node) => (
              <button key={node.id} type="button" className={node.id === active ? "is-on" : ""} onClick={() => setActive(node.id)}>
                {node.name}
              </button>
            ))}
          </div>
          <h3>{current.name}</h3>
          <p className="kicker">{current.role}</p>
          <p>{current.detail}</p>
        </div>
      </div>
    </section>
  );
}
