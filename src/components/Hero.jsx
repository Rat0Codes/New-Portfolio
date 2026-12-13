export default function Hero() {
  return (
    <section className="hero container" id="inicio" aria-labelledby="hero-title">
      <div className="hero-content">
        <p className="eyebrow"><span className="eyebrow-line" /> Olá, eu sou</p>
        <h1 id="hero-title">Rudson <span>Santos Araujo.</span></h1>
        <p className="hero-role">Estudante de Engenharia da Computação <span>•</span> Desenvolvedor em formação</p>
        <p className="hero-description">Gosto de transformar ideias em projetos simples, úteis e fáceis de usar. Este espaço reúne um pouco do que venho aprendendo e construindo.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projetos">Conhecer projetos</a>
          <a className="button button-outline" href="#contato">Entrar em contato</a>
        </div>
      </div>
      <div className="hero-visual" aria-hidden="true">
        <div className="code-window">
          <div className="window-top"><span /><span /><span /><small>sobre-mim.jsx</small></div>
          <div className="code-lines">
            <p><em>const</em> estudante = {'{'}</p>
            <p className="indent">nome: <strong>'Rudson'</strong>,</p>
            <p className="indent">foco: <strong>'Web & React'</strong>,</p>
            <p className="indent">atitude: <strong>'Sempre aprendendo'</strong></p>
            <p>{'}'}</p>
          </div>
        </div>
        <div className="visual-tag">&lt; criar · aprender · evoluir /&gt;</div>
      </div>
    </section>
  )
}
