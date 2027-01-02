import { site } from '@/app/data';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <p>
          {site.name} · {site.title}
        </p>
        <p className="footer-credits">
          3D: NVIDIA SimReady Assets (CC BY 4.0), computer_desktop_tower_a01.
          Server rack, graphics card, and CPU are CC0 models from Mint.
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
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </div>
    </footer>
  );
}
