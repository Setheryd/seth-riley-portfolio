import { site } from '@/app/data';

export default function Footer() {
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
          <a href="https://www.rileyinvestmentgroup.com" target="_blank" rel="noopener noreferrer">
            RIG
          </a>
        </p>
      </div>
    </footer>
  );
}
