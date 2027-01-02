"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { homeLab } from "@/app/data";

const LabScene = dynamic(() => import("./LabScene"), {
  ssr: false,
  loading: () => <div className="scene-fallback">Preparing the lab…</div>,
});

export default function HomeLab() {
  const [active, setActive] = useState(homeLab.nodes[0].id);
  const current = homeLab.nodes.find((node) => node.id === active) || homeLab.nodes[0];

  return (
    <section id="homelab" className="section" aria-labelledby="lab-heading">
      <p className="kicker">Hybrid stack</p>
      <h2 id="lab-heading">{homeLab.heading}</h2>
      <p className="lede">{homeLab.summary} Tailscale is the mesh between them.</p>
      <div className="lab-layout">
        <div className="scene-stage">
          <LabScene nodes={homeLab.nodes} activeId={active} onSelect={setActive} />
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
