import { fitMatrix } from '@/app/data';

export default function FitMatrix() {
  return (
    <section id="fit" className="section" aria-labelledby="fit-heading">
      <div className="section-head">
        <div>
          <p className="kicker">Role match</p>
          <h2 id="fit-heading">Why I fit this role</h2>
        </div>
        <p className="section-copy">
          Requirement-to-evidence for platform infrastructure SRE work. Kubernetes and Terraform are marked actively building.
        </p>
      </div>
      <div className="panel fit-table-wrap">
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
                  {row.href ? <a href={row.href}>{row.evidence}</a> : row.evidence}
                </td>
                <td>
                  <span className={`status-pill ${row.status === 'building' ? 'private' : 'public'}`}>
                    {row.status === 'building' ? 'Actively building' : 'Practiced'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p id="fit-k8s-demo" className="footnote" style={{ marginTop: '0.8rem' }}>
        Placeholder for the upcoming k3s + Terraform + Prometheus/Grafana demo project. Link will be added when that repo is public.
      </p>
    </section>
  );
}
