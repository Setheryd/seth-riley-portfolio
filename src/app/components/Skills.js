export default function Skills({ skills }) {
  const max = Math.max(...skills.map((group) => group.items.length), 1);

  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="section-head">
        <div>
          <p className="kicker mono">Inventory</p>
          <h2 id="skills-heading">Skills</h2>
        </div>
      </div>
      <p className="section-lead">
        Grouped from the same skill areas on my LinkedIn profile. The chart counts listed items; it
        is not a proficiency score.
      </p>
      <div className="skill-layout">
        <div className="skill-groups">
          {skills.map((group) => (
            <article className="card" key={group.category}>
              <h3>{group.category}</h3>
              <div className="tags">
                {group.items.map((item) => (
                  <span key={item} className="tag">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
        <aside className="card" aria-labelledby="skill-chart-heading">
          <h3 id="skill-chart-heading">Listed skills by category</h3>
          <p className="section-lead" style={{ marginTop: 8 }}>
            Count of items currently listed. Kubernetes and Terraform are marked as actively building.
          </p>
          <div className="bars">
            {skills.map((group) => (
              <div className="bar-row" key={group.category}>
                <div className="bar-meta">
                  <span>{group.category}</span>
                  <span className="mono">{group.items.length}</span>
                </div>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{ width: `${(group.items.length / max) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
