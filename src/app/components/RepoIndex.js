import { personalRepos } from '@/app/data';

export default function RepoIndex() {
  return (
    <section id="repos" className="section" aria-labelledby="repos-heading">
      <div className="section-head">
        <div>
          <p className="kicker">Setheryd</p>
          <h2 id="repos-heading">Personal repositories</h2>
        </div>
        <p className="section-copy">
          High-level index of Seth’s personal GitHub work. Private repositories are listed without public links.
        </p>
      </div>
      <div className="service-grid">
        {personalRepos.map((repo) => (
          <article className="panel service-card" key={repo.name}>
            <header>
              <h3>
                {repo.href ? (
                  <a href={repo.href} target="_blank" rel="noopener noreferrer">
                    {repo.name}
                  </a>
                ) : (
                  repo.name
                )}
              </h3>
              <span className={`status-pill ${repo.isPrivate ? 'private' : 'public'}`}>
                {repo.isPrivate ? 'Private' : 'Public'}
              </span>
            </header>
            <p>{repo.summary}</p>
            <div className="chips">
              {repo.tags.map((tag) => (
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
