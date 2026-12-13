import SectionTitle from './SectionTitle.jsx'
import ProjectCard from './ProjectCard.jsx'
import { projects } from '../data.js'

export default function Projects() {
  return (
    <section className="section projects-section" id="projetos">
      <div className="container">
        <SectionTitle label="03 / NA PRÁTICA" title="Projetos em destaque" description="Dois exemplos do que já construí durante meus estudos." />
        <div className="projects-grid">
          {projects.map((project) => <ProjectCard key={project.number} project={project} />)}
        </div>
      </div>
    </section>
  )
}
