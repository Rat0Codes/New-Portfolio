export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className={`project-art ${project.className}`} aria-hidden="true">
        <span className="project-symbol">{project.symbol}</span>
        <span className="project-art-name">{project.title}</span>
      </div>
      <div className="project-body">
        <p className="project-number">PROJETO {project.number}</p>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul className="tags" aria-label="Tecnologias utilizadas">
          {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        <div className="project-links">
          {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">Ver projeto</a>}
          <a href={project.codeUrl} target="_blank" rel="noopener noreferrer">Ver código</a>
        </div>
      </div>
    </article>
  )
}
