"use client";

import { useMemo } from "react";

export default function CommitHeatmap() {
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
      <div>
        <p className="commit-value">3,500+</p>
        <p className="kicker">Acceling commits I authored</p>
      </div>
      <div className="heatmap" aria-hidden="true">
        {cells.map((level, index) => (
          <span key={index} data-level={level} />
        ))}
      </div>
      <p className="commit-footnote">Illustrative activity pattern beside the verified commit floor.</p>
    </div>
  );
}
