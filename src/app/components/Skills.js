import styles from '@/app/page.module.css';

const Skills = ({ skills }) => (
  <section id="skills" className={`${styles.section} gradient-bg`} aria-labelledby="skills-heading">
    <h2 id="skills-heading" className={`${styles.sectionTitle} fade-in-up hero-gradient`}>
      Core Technologies & Stack
    </h2>
    <div className={styles.skillsContainer}>
      {skills.map((skillGroup, categoryIndex) => (
        <div
          className={`${styles.skillCategory} fade-in-up`}
          key={skillGroup.category}
          style={{ animationDelay: `${categoryIndex * 0.2}s` }}
        >
          <h3 className="text-glow">{skillGroup.category}</h3>
          <div className={styles.skillItems}>
            {skillGroup.items.map((item, skillIndex) => (
              <span
                key={item}
                className={`${styles.skillItem} animated-svg hover-lift subtle-glow`}
                style={{ animationDelay: `${categoryIndex * 0.2 + skillIndex * 0.05}s` }}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Skills;
