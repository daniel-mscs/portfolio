import { useScrollReveal } from '../hooks/useScrollReveal'
import styles from './Hero.module.css'
import { Terminal } from './About'
import { FaArrowDown, FaGithub, FaLinkedin, FaMapMarkerAlt } from 'react-icons/fa'

export default function Hero() {
  const [ref, visible] = useScrollReveal()

  return (
    <section ref={ref} className={styles.hero} id="hero">
      <div className={`${styles.left} reveal-stagger ${visible ? 'visible' : ''}`}>
        <p className={styles.tag}>aberto a estágio e júnior</p>
        <h1 className={styles.title}>
          <span className={styles.name}>Daniel Alves, desenvolvedor web</span>
          Do plantão <em>ao código.</em>
        </h1>
        <p className={styles.desc}>
          Técnico de enfermagem e estudante de Engenharia de Software.
          Crio sistemas para negócios locais e ferramentas para a área da saúde,
          com foco em back-end Java e Spring Boot.
        </p>
        <div className={styles.actions}>
          <a href="#projetos" className="btn btn-primary">
            Ver projetos <FaArrowDown aria-hidden="true" />
          </a>
          <a
            href="https://wa.me/5555991975065?text=Olá%20Daniel,%20vim%20pelo%20seu%20portfólio!"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            Fale comigo
          </a>
        </div>
        <div className={styles.meta}>
          <span><FaMapMarkerAlt aria-hidden="true" /> Santa Maria, RS</span>
          <a href="https://github.com/daniel-mscs" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>
          <a href="https://www.linkedin.com/in/daniel-mscs/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
        </div>
      </div>

      <div className={`${styles.termWrap} reveal from-right ${visible ? 'visible' : ''}`}>
        <Terminal run={visible} />
      </div>
    </section>
  )
}
