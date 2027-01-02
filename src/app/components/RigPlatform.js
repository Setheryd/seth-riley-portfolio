import { rigPlatform } from '@/app/data';

export default function RigPlatform() {
  return (
    <section id="rig" className="section side-venture" aria-labelledby="rig-heading">
      <div className="section-head">
        <div>
          <p className="kicker">{rigPlatform.kicker}</p>
          <h2 id="rig-heading">{rigPlatform.title}</h2>
        </div>
        <p className="section-copy">{rigPlatform.summary}</p>
      </div>
      <div className="service-grid">
        {rigPlatform.systems.map((system) => (
          <article className="panel service-card" key={system.name}>
            <h3>{system.name}</h3>
            <p>{system.summary}</p>
            <div className="chips">
              {system.tags.map((tag) => (
                <span className="chip" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
