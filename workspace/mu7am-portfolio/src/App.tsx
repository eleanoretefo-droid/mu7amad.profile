import './App.css'
import { BackgroundScene } from './components/BackgroundScene'
import NeonTitle from './components/NeonTitle'
import { projects } from './data/projects'
import { motion } from 'framer-motion'
import { FaEnvelope, FaPhone, FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

function App() {
  const fullName = 'mohamedatefabdelsttar'
  const email = 'eleanoretefo@gmail.com'
  const phone = '01227866673'

  return (
    <div className="site-root">
      <div className="canvas-wrap">
        <BackgroundScene />
      </div>

      <header className="site-header">
        <a className="brand" href="#top">mu7am</a>
        <nav className="nav">
          <a href="#projects">المشروعات</a>
          <a href="#contact">تواصل</a>
        </nav>
      </header>

      <main className="content" id="top">
        <section className="hero">
          <NeonTitle name={fullName} />
          <motion.p className="hero-caption" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
            شغوف ببناء تجارب تفاعلية حديثة بالويب و3D. عندي شهادات متنوعة في التطوير وتقنيات الحاسبات.
          </motion.p>
          <div className="cta">
            <a className="btn primary" href="#projects">أعمالي</a>
            <a className="btn outline" href="#contact">تواصل معي</a>
          </div>
        </section>

        <section id="projects" className="projects">
          <h2>المشروعات</h2>
          <div className="grid">
            {projects.map((p) => (
              <motion.article key={p.id} className="card" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="tags">
                  {p.tags.map((t) => (<span key={t} className="tag">{t}</span>))}
                </div>
                <div className="links">
                  <a href={p.url} target="_blank" rel="noreferrer" className="link">
                    <FaExternalLinkAlt /> فتح
                  </a>
                  <a href="https://github.com/" target="_blank" rel="noreferrer" className="link">
                    <FaGithub /> كود
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="contact" className="contact">
          <h2>تواصل</h2>
          <div className="contact-grid">
            <a className="contact-item" href={`mailto:${email}`}>
              <FaEnvelope /> {email}
            </a>
            <a className="contact-item" href={`tel:${phone}`}>
              <FaPhone /> {phone}
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} {fullName}</span>
        <a href="https://mu7am.netlify.app/" target="_blank" rel="noreferrer">Netlify</a>
      </footer>
    </div>
  )
}

export default App
