import { personalRepos } from '@/app/data';
import Reveal from './Reveal';

export default function RepoShowcase() {
  return (
    <section id="repos" className="section" aria-labelledby="repos-heading">
      <Reveal>
        <p className="kicker">GitHub</p>
        <h2 id="repos-heading" className="section-title">
          Personal repositories
        </h2>
        <p className="section-lede">
          Setheryd repositories. Private work is labeled Private and has no public link.
        </p>
      </Reveal>
      <div className="repo-index">
        {personalRepos.map((repo) => (
          <Reveal key={repo.name}>
            <article className="repo-row">
              <div>
                <h3>
                  {repo.href ? (
                    <a href={repo.href} target="_blank" rel="noopener noreferrer">
                      {repo.name}
                    </a>
                  ) : (
                    repo.name
                  )}
                </h3>
                <p>{repo.description}</p>
              </div>
              <span className={`badge ${repo.isPrivate ? 'badge-private' : 'badge-live'}`}>
                {repo.isPrivate ? 'Private' : 'Public'}
              </span>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
