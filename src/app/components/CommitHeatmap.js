"use client";

import { useMemo } from "react";
import { commitFootnote, commitStats } from "@/app/data";

export default function CommitHeatmap({ showHeatmap = false }) {
  const cells = useMemo(
    () =>
      Array.from({ length: 7 * 26 }, (_, index) => {
        const wave = (index * 17 + (index % 7) * 9) % 11;
        return wave > 7 ? 3 : wave > 4 ? 2 : wave > 2 ? 1 : 0;
      }),
    []
  );

  return (
    <div className="commit-stats card">
      <div className="commit-headline">
        {commitStats.map((item) => (
          <div key={item.label}>
            <p className="commit-value">{item.value}</p>
            <p className="kicker">{item.label}</p>
          </div>
        ))}
      </div>
      {showHeatmap ? (
        <div className="heatmap" aria-hidden="true">
          {cells.map((level, index) => (
            <span key={index} data-level={level} />
          ))}
        </div>
      ) : null}
      <p className="commit-footnote">{commitFootnote}</p>
    </div>
  );
}
