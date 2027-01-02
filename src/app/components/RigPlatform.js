export default function RigPlatform({ platform }) {
  return (
    <section id="rig" className="section section-secondary" aria-labelledby="rig-heading">
      <div className="section-head">
        <div>
          <p className="kicker mono">Side venture</p>
          <h2 id="rig-heading">{platform.company}</h2>
        </div>
        <span className="badge">{platform.role}</span>
      </div>
      <p className="section-lead">{platform.summary}</p>
      <div className="repo-grid">
        {platform.systems.map((system) => (
          <article className="card" key={system.name}>
            <h3>{system.name}</h3>
            <p>{system.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
