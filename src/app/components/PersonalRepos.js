export default function PersonalRepos({ repos }) {
  return (
    <section id="repos" className="section" aria-labelledby="repos-heading">
      <div className="section-head">
        <div>
          <p className="kicker mono">GitHub · Setheryd</p>
          <h2 id="repos-heading">Personal repositories</h2>
        </div>
      </div>
      <p className="section-lead">
        High-level list of personal repositories. Private repos are labeled and not linked.
      </p>
      <div className="repo-grid">
        {repos.map((repo) => (
          <article className="card project-card" key={repo.name}>
            <div className="card-top">
              <h3>
                {repo.href ? (
                  <a href={repo.href} target="_blank" rel="noopener noreferrer">
                    {repo.name}
                  </a>
                ) : (
                  repo.name
                )}
              </h3>
              {repo.isPrivate ? <span className="badge">Private</span> : <span className="badge badge-ok">Public</span>}
            </div>
            <p>{repo.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
