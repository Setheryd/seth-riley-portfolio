import { modelCredits, site } from '@/app/data';

export default function Footer() {
  const attributed = modelCredits.filter((item) => item.license.startsWith('CC BY'));

  return (
    <footer className="footer">
      <div className="footer-inner">
        <p>
          {site.name} · {site.title}
        </p>
        <p>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          {' · '}
          <a href={site.resumePath}>Résumé</a>
          {' · '}
          <a href={`mailto:${site.email}`}>Email</a>
        </p>
      </div>
      <p className="footer-credits">
        3D credits:{' '}
        {attributed.map((item, index) => (
          <span key={item.name}>
            {index > 0 ? '; ' : ''}
            “{item.name}” by {item.author} (
            <a href={item.source} target="_blank" rel="noopener noreferrer">
              source
            </a>
            ), {item.license}
          </span>
        ))}
        . CC0 models are listed in the README.
      </p>
    </footer>
  );
}
