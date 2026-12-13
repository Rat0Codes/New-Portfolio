import SectionTitle from './SectionTitle.jsx'
import { skills } from '../data.js'

export default function Skills() {
  return (
    <section className="section" id="habilidades">
      <div className="container">
        <SectionTitle label="02 / FERRAMENTAS" title="O que estou aprendendo" description="Tecnologias que uso nos meus estudos e projetos." />
        <div className="skills-grid">
          {skills.map((skill) => (
            <article className="skill-card" key={skill.name}>
              <span className="skill-mark" aria-hidden="true">✳</span>
              <h3>{skill.name}</h3>
              <p>{skill.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
