import { fitMatrix } from '@/app/data';
import Reveal from './Reveal';

export default function FitMatrix() {
  return (
    <section id="fit" className="section" aria-labelledby="fit-heading">
      <Reveal>
        <p className="kicker">Why this role</p>
        <h2 id="fit-heading" className="section-title">
          Requirement to evidence
        </h2>
        <p className="section-lede">
          Mapped to platform infrastructure work. Kubernetes and Terraform are marked honestly as
          actively building. The k3s + Terraform + Prometheus/Grafana demo is not published yet.
        </p>
        <p className="section-lede">
          The same habits apply to 24/7 factory and manufacturing data systems: watch the line,
          gate unsafe changes, and recover cleanly. That is a reliability stance, not a claim of
          fab employment.
        </p>
      </Reveal>
      <div className="fit-table-wrap">
        <table className="fit-table">
          <thead>
            <tr>
              <th scope="col">Requirement</th>
              <th scope="col">Evidence</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {fitMatrix.map((row) => (
              <tr key={row.requirement}>
                <th scope="row">{row.requirement}</th>
                <td>
                  {row.evidence}
                  {row.placeholder ? (
                    <span className="placeholder-link"> Demo link coming soon</span>
                  ) : null}
                </td>
                <td>{row.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
