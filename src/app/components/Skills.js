export default function Skills({ skills }) {
  return (
    <section id="stack" className="section" aria-labelledby="stack-heading">
      <div className="section-head">
        <div>
          <p className="kicker">Capability matrix</p>
          <h2 id="stack-heading">Stack</h2>
        </div>
      </div>
      <div className="stack-grid">
        {skills.map((group) => (
          <article className="panel stack-card" key={group.category}>
            <h3>{group.category}</h3>
            <ul>
              {group.items.map((item) => {
                const name = typeof item === 'string' ? item : item.name;
                const status = typeof item === 'string' ? null : item.status;
                return (
                  <li className={status ? 'chip chip-building' : 'chip'} key={name}>
                    {name}
                    {status ? <span className="chip-status"> {status}</span> : null}
                  </li>
                );
              })}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
