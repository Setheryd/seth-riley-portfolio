import Reveal from './Reveal';

const Skills = ({ skills }) => {
  const max = Math.max(...skills.map((group) => group.items.length));

  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <Reveal>
        <p className="kicker">03 · Stack</p>
        <h2 id="skills-heading" className="section-title">
          Core technologies
        </h2>
        <p className="section-lede">
          Grouped the way the work is grouped: cloud and DevOps, data engineering, APIs, AI, and
          visualization. Kubernetes and Terraform are marked actively building.
        </p>
      </Reveal>
      <div className="skills-layout">
        {skills.map((group, index) => (
          <Reveal key={group.category} delay={index * 50} className="skill-panel">
            <div className="skill-panel-head">
              <h3>{group.category}</h3>
              <span>{group.items.length} listed</span>
            </div>
            <div
              className="skill-bar"
              role="img"
              aria-label={`${group.category}: ${group.items.length} listed skills`}
            >
              <span style={{ width: `${(group.items.length / max) * 100}%` }} />
            </div>
            <ul className="tag-row">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Skills;
