import { projects } from './data/projects.js'

const PROFILE = {
  name: 'Jesus Alfredo Navarrete Perez',
  alias: 'FreddySiik',
  title: 'Desarrollador React en formación',
  email: 'jesusalfredonavarreteperez@gmail.com',
  github: 'https://github.com/FreddySiik',
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>

      <header className="site-header">
        <nav className="nav" aria-label="Navegación principal">
          <a className="brand" href="#inicio" aria-label={`Inicio, ${PROFILE.alias}`}>
            <span className="brand-mark" aria-hidden="true">
              FS
            </span>
            <span>{PROFILE.alias}</span>
          </a>
          <ul className="nav-links">
            <li>
              <a href="#sobre-mi">Sobre mí</a>
            </li>
            <li>
              <a href="#proyectos">Proyectos</a>
            </li>
            <li>
              <a href="#contacto">Contacto</a>
            </li>
          </ul>
        </nav>
      </header>

      <main id="contenido">
        <section id="inicio" className="hero" aria-labelledby="hero-title">
          <div className="container hero-grid">
            <div>
              <p className="eyebrow">Portafolio · React · GitHub Pages</p>
              <h1 id="hero-title">{PROFILE.name}</h1>
              <p className="hero-alias">También: {PROFILE.alias}</p>
              <p className="hero-subtitle">{PROFILE.title}</p>
              <p className="hero-text">
                Construyo un portafolio honesto mientras aprendo y creo proyectos
                pequeños con React. Busco oportunidades de empleo y proyectos
                freelance donde pueda aprender, aportar y entregar código claro.
              </p>
              <div className="hero-actions">
                <a className="button primary" href="#proyectos">
                  Ver proyectos
                </a>
                <a className="button secondary" href={PROFILE.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
                <a className="button ghost" href={`mailto:${PROFILE.email}`}>
                  Contactar
                </a>
              </div>
            </div>

            <aside className="hero-card" aria-label="Resumen rápido">
              <h2>Resumen</h2>
              <dl>
                <div>
                  <dt>Enfoque</dt>
                  <dd>Frontend con React</dd>
                </div>
                <div>
                  <dt>Nivel honesto</dt>
                  <dd>En formación / junior</dd>
                </div>
                <div>
                  <dt>Objetivo</dt>
                  <dd>Empleo, clientes y aprender</dd>
                </div>
                <div>
                  <dt>Estado</dt>
                  <dd>Construyendo proyectos públicos</dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        <section id="sobre-mi" className="section" aria-labelledby="sobre-mi-title">
          <div className="container narrow">
            <p className="eyebrow">Sobre mí</p>
            <h2 id="sobre-mi-title">Aprendo construyendo y muestro el proceso</h2>
            <p>
              Soy {PROFILE.name}. Trabajo principalmente con React y estoy
              reforzando JavaScript, estructura de componentes, consumo de APIs,
              enrutamiento, estilos, accesibilidad básica y despliegue.
            </p>
            <p>
              No voy a inventar experiencia laboral. Este sitio es mi primer
              portafolio público y sirve para mostrar proyectos reales, código
              ordenado, lo que aprendí y lo que todavía estoy mejorando.
            </p>
            <ul className="skills" aria-label="Habilidades que estoy desarrollando">
              <li>React</li>
              <li>JavaScript</li>
              <li>Vite</li>
              <li>Git / GitHub</li>
              <li>HTML</li>
              <li>CSS</li>
              <li>Consumo de APIs</li>
              <li>Responsive design</li>
            </ul>
          </div>
        </section>

        <section id="proyectos" className="section section-muted" aria-labelledby="proyectos-title">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Proyectos</p>
                <h2 id="proyectos-title">Casos simples, reales y mejorables</h2>
              </div>
              <p>
                Empiezo con este portafolio y voy sumando mini-proyectos
                terminados. Aquí no hay relleno: si no hay demo o repo público,
                queda marcado.
              </p>
            </div>

            <div className="projects-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.slug}>
                  <div className="project-meta">
                    <span className="badge">{project.status}</span>
                    <span>{project.technologies.join(' · ')}</span>
                  </div>
                  <h3>{project.name}</h3>
                  <p className="project-description">{project.description}</p>

                  <dl className="project-details">
                    <div>
                      <dt>Problema</dt>
                      <dd>{project.problem}</dd>
                    </div>
                    <div>
                      <dt>Mi rol</dt>
                      <dd>{project.myRole}</dd>
                    </div>
                    <div>
                      <dt>Aprendí</dt>
                      <dd>{project.learned}</dd>
                    </div>
                  </dl>

                  <div className="project-links">
                    {project.repo ? (
                      <a href={project.repo} target="_blank" rel="noreferrer">
                        Repositorio
                      </a>
                    ) : (
                      <span>Repositorio: pendiente de publicar</span>
                    )}
                    {project.demo ? (
                      <a href={project.demo} target="_blank" rel="noreferrer">
                        Demo en vivo
                      </a>
                    ) : (
                      <span>Demo: pendiente</span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contacto" className="section" aria-labelledby="contacto-title">
          <div className="container narrow contact">
            <p className="eyebrow">Contacto</p>
            <h2 id="contacto-title">¿Hablamos?</h2>
            <p>
              Si tienes una oportunidad, un proyecto pequeño o feedback sobre mi
              código, escríbeme. Prefiero claridad sobre expectativas y honestidad
              sobre mi nivel actual.
            </p>
            <div className="contact-actions">
              <a className="button primary" href={`mailto:${PROFILE.email}`}>
                {PROFILE.email}
              </a>
              <a className="button secondary" href={PROFILE.github} target="_blank" rel="noreferrer">
                Ver GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. Hecho con React + Vite.
          </p>
        </div>
      </footer>
    </>
  )
}
