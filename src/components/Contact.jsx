import GitHubProfile from './GitHubProfile.jsx'

export default function Contact() {
  return (
    <section className="section contact-section" id="contato" aria-labelledby="contato-title">
      <div className="container contact-inner">
        <p className="section-label">04 / VAMOS CONVERSAR</p>
        <h2 id="contato-title">Aberto a aprender, <span>criar e colaborar.</span></h2>
        <p>Quer conhecer meus códigos ou conversar sobre tecnologia? Veja meus projetos no GitHub. No LinkedIn, você me encontra como Rudson Santos Araujo.</p>
        <GitHubProfile />
        <a className="button button-primary" href="https://github.com/Rat0Codes" target="_blank" rel="noopener noreferrer">Visitar meu GitHub</a>
      </div>
    </section>
  )
}
