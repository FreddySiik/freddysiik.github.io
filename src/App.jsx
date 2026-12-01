import { projects } from './data/projects.js'
import { experience, education, skills } from './data/experience.js'
import logoUrl from './assets/logo-freddysiik.png'

const PROFILE = {
  name: 'Jesús Alfredo Navarrete Pérez',
  alias: 'FreddySiik',
  title: 'Desarrollador Full Stack · React',
  email: 'jesusalfredonavarreteperez@gmail.com',
  github: 'https://github.com/FreddySiik',
  linkedin: 'https://linkedin.com/in/jesusanavarrete',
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
            <img className="brand-logo" src={logoUrl} alt="" width="40" height="40" />
            <span>{PROFILE.alias}</span>
          </a>
          <ul className="nav-links">
            <li>
              <a href="#sobre-mi">Sobre mí</a>
            </li>
            <li>
              <a href="#experiencia">Experiencia</a>
            </li>
            <li>
              <a href="#educacion">Educación</a>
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
              <p className="eyebrow">Portafolio · React · Full Stack · GitHub Pages</p>
              <h1 id="hero-title">{PROFILE.name}</h1>
              <p className="social-handle">FreddySiik</p>
              <p className="hero-subtitle">{PROFILE.title}</p>
              <p className="hero-text">
                Desarrollo aplicaciones web con React, JavaScript, .NET/C#, SQL y
                APIs REST. Experiencia en plataformas educativas, retail, energía,
                finanzas y equipos de desarrollo.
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
                  <dd>React + Full Stack</dd>
                </div>
                <div>
                  <dt>Stack</dt>
                  <dd>React · .NET/C# · SQL</dd>
                </div>
                <div>
                  <dt>Experiencia</dt>
                  <dd>Productos reales, equipos y APIs</dd>
                </div>
                <div>
                  <dt>Objetivo</dt>
                  <dd>Empleo y proyectos freelance</dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        <section id="sobre-mi" className="section" aria-labelledby="sobre-mi-title">
          <div className="container narrow">
            <p className="eyebrow">Sobre mí</p>
            <h2 id="sobre-mi-title">Desarrollador full stack con enfoque en React</h2>
            <p>
              Soy {PROFILE.name}. Trabajo con React, Redux, JavaScript, .NET/C#,
              Java, SQL, APIs, bases de datos, integraciones, Scrum y Agile.
            </p>
            <p>
              Desarrollo interfaces claras, código mantenible y documentación
              técnica. Busco empleo y proyectos freelance.
            </p>

            <ul className="skills" aria-label="Habilidades">
              {skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="experiencia" className="section section-muted" aria-labelledby="experiencia-title">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Experiencia</p>
                <h2 id="experiencia-title">Experiencia</h2>
              </div>
            </div>

            <div className="projects-grid experience-list">
              {experience.map((job) => (
                <article className="project-card" key={`${job.company}-${job.period}`}>
                  <div className="project-meta">
                    <span className="badge">{job.role}</span>
                    <span>{job.period}</span>
                  </div>
                  <h3>{job.company}</h3>
                  <p className="project-description">{job.location}</p>
                  <p>{job.summary}</p>
                  <ul className="compact-list">
                    {job.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <p className="technologies">
                    <strong>Tecnologías:</strong> {job.technologies.join(' · ')}
                  </p>
                </article>
              ))}
            </div>

          </div>
        </section>

        <section id="educacion" className="section" aria-labelledby="educacion-title">
          <div className="container narrow">
            <h2 id="educacion-title">Educación</h2>

            <div className="education-list">
              {education.map((item) => (
                <article className="education-item" key={item.degree}>
                  <p className="education-period">{item.period}</p>
                  <h3>{item.degree}</h3>
                  <p>{item.school}</p>
                </article>
              ))}
            </div>

            <div className="languages-block">
              <h3>Idiomas</h3>
              <p>Español nativo; inglés B2/C1 / professional working proficiency.</p>
            </div>
          </div>
        </section>

        <section id="proyectos" className="section" aria-labelledby="proyectos-title">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Proyectos</p>
                <h2 id="proyectos-title">Proyectos</h2>
              </div>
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

        <section id="contacto" className="section section-muted" aria-labelledby="contacto-title">
          <div className="container narrow contact">
            <p className="eyebrow">Contacto</p>
            <h2 id="contacto-title">Contacto</h2>
            <p>
              Disponible para empleo y proyectos freelance. Escríbeme para
              conversar sobre una oportunidad, un proyecto o feedback sobre código.
            </p>
            <div className="contact-actions">
              <a className="button primary" href={`mailto:${PROFILE.email}`}>
                {PROFILE.email}
              </a>
              <a className="button secondary" href={PROFILE.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a className="button ghost" href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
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
