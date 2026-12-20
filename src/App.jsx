import './App.css'

function App() {
  const projects = [
    {
      title: 'Project One',
      type: 'Product design',
      description: 'A focused digital experience built around a clear problem and a simple solution.',
      accent: 'coral',
    },
    {
      title: 'Project Two',
      type: 'Web development',
      description: 'A fast, accessible web product that turns complex information into an intuitive journey.',
      accent: 'blue',
    },
    {
      title: 'Project Three',
      type: 'Creative coding',
      description: 'An interactive concept exploring motion, visual systems, and playful interactions.',
      accent: 'gold',
    },
  ]

  return (
    <div className="site-shell">
      <nav className="nav" aria-label="Main navigation">
        <a className="wordmark" href="#top" aria-label="Soham Takale, back to top">
          ST<span>.</span>
        </a>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a className="nav-contact" href="#contact">Let&apos;s talk</a>
        </div>
      </nav>

      <main>
        <section className="hero" id="top">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Available for opportunities</p>
            <h1>Building ideas into <em>digital experiences.</em></h1>
            <p className="intro">
              I&apos;m Soham — a designer and developer crafting thoughtful products,
              memorable interfaces, and useful things for the web.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">View my work <span>↘</span></a>
              <a className="text-link" href="#about">About me <span>→</span></a>
            </div>
          </div>
          <div className="hero-art" aria-label="Abstract portrait placeholder">
            <div className="portrait">
              <div className="portrait-glow" />
              <div className="portrait-shape" />
              <span className="shape shape-one" />
              <span className="shape shape-two" />
              <span className="shape shape-three" />
            </div>
            <p>Based in India<br /><span>Working worldwide</span></p>
          </div>
        </section>

        <section className="work" id="work">
          <div className="section-heading">
            <p>01 / Selected work</p>
            <h2>A few things I&apos;ve <em>made.</em></h2>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.title}>
                <a href="#" aria-label={`View ${project.title}`}>
                  <div className={`project-visual ${project.accent}`}>
                    <span className="project-number">0{index + 1}</span>
                    <div className="browser">
                      <div className="browser-bar"><i /><i /><i /></div>
                      <div className="browser-content">
                        <b />
                        <div><span /><span /></div>
                      </div>
                    </div>
                  </div>
                  <div className="project-meta">
                    <div>
                      <p>{project.type}</p>
                      <h3>{project.title}</h3>
                    </div>
                    <span className="arrow">↗</span>
                  </div>
                  <p className="project-description">{project.description}</p>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="about" id="about">
          <div className="section-heading">
            <p>02 / About</p>
            <h2>Curious by nature.<br /><em>Intentional by design.</em></h2>
          </div>
          <div className="about-copy">
            <p>
              I enjoy turning ambiguous ideas into clear, engaging products.
              My approach combines design thinking, clean development, and attention
              to the details that make an experience feel right.
            </p>
            <div className="skills">
              <p>What I do</p>
              <ul>
                <li>UI / UX Design</li>
                <li>Front-end Development</li>
                <li>Creative Direction</li>
                <li>Interaction Design</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <p>03 / Let&apos;s work together</p>
          <h2>Have an idea?<br /><em>Let&apos;s make it real.</em></h2>
          <a href="mailto:hello@sohamtakale.com" className="contact-link">
            hello@sohamtakale.com <span>↗</span>
          </a>
        </section>
      </main>

      <footer>
        <a className="wordmark" href="#top">ST<span>.</span></a>
        <p>© 2026 Soham Takale</p>
        <div>
          <a href="https://github.com/Soham-Takale" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </footer>
    </div>
  )
}

export default App
