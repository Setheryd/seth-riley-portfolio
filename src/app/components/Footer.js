import { site } from '@/app/data';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <p>
          {site.name} · {site.title}
        </p>
        <p>
          <a href={site.resumePath} download>
            Résumé
          </a>
          <span aria-hidden="true"> · </span>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <span aria-hidden="true"> · </span>
          <a href="https://www.rileyinvestmentgroup.com" target="_blank" rel="noopener noreferrer">
            RIG storefront
          </a>
        </p>
      </div>
    </footer>
  );
}
