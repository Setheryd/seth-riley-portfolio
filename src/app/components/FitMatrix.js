import { fitMatrix } from '@/app/data';

export default function FitMatrix() {
  return (
    <section id="fit" className="section" aria-labelledby="fit-heading">
      <div className="section-head">
        <div>
          <p className="kicker mono">Role fit</p>
          <h2 id="fit-heading">Why I fit this role</h2>
        </div>
      </div>
      <p className="section-lead">
        Requirement-to-evidence for platform infrastructure SRE work. Kubernetes and Terraform are
        marked honestly as actively building. The k3s, Terraform, Prometheus, and Grafana demo is
        upcoming and does not have a public link yet.
      </p>
      <div className="card fit-wrap">
        <table className="fit-table">
          <thead>
            <tr>
              <th>Requirement</th>
              <th>Evidence</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {fitMatrix.map((row) => (
              <tr key={row.requirement}>
                <td>{row.requirement}</td>
                <td>{row.evidence}</td>
                <td>
                  <span className={row.status === 'In practice' ? 'badge badge-ok' : 'badge'}>
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="fab-note">
        The same habits apply to 24/7 factory and manufacturing data systems: poll, check, gate, and
        recover. That is a reliability stance, not a claim of factory employment.
      </p>
    </section>
  );
}
