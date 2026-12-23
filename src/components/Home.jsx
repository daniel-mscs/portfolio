import Logo from './Logo'
import Socials from './Socials'
import styles from './Home.module.css'
import { FaChevronRight } from 'react-icons/fa'
import avatar from '../assets/avatar.webp'
import rezenha from '../assets/rezenha.webp'
import nukze from '../assets/nukze.webp'
import curriculo from '../assets/curriculo.webp'

const EXTERNAL = { target: '_blank', rel: 'noopener noreferrer' }

function LinkCard({ title, note, badge, image, children, ...link }) {
  return (
    <a className={styles.card} {...link}>
      {image ? <img src={image} alt="" loading="lazy" /> : children}
      {badge && <span className={styles.badge}>{badge}</span>}
      <span className={styles.label}>
        <span>
          <strong>{title}</strong>
          <small>{note}</small>
        </span>
        <FaChevronRight aria-hidden="true" />
      </span>
    </a>
  )
}

export default function Home() {
  return (
    <>
      <main className={styles.hero}>
        <Logo />

        <div className={styles.center}>
          <img src={avatar} alt="Daniel Alves" width="810" height="1080" className={styles.photo} />
          <h1 className={styles.name}>Daniel Alves</h1>
          <p className={styles.role}>Desenvolvedor Web, Java e Spring Boot</p>
          <p className={styles.open}>Aberto a estágio e júnior</p>
          <Socials />
        </div>

        <a
          href="#mais"
          className={styles.scroll}
          aria-label="Ver mais"
          onClick={(e) => {
            e.preventDefault()
            document.getElementById('mais').scrollIntoView()
          }}
        >
          <i />
        </a>
      </main>

      <nav className={styles.cards} id="mais" aria-label="Seções">
        <LinkCard href="#projetos" title="Projetos" note="Apps, sites e APIs que construí" image={rezenha} />
        <LinkCard
          href="https://nukze.com.br"
          {...EXTERNAL}
          title="Nukze"
          note="Site e agenda pra negócios"
          badge="Meu produto"
          image={nukze}
        />
        <LinkCard href="#sobre" title="Sobre" note="Habilidades e trajetória">
          <span className={styles.term} aria-hidden="true">
            <span><b>PS C:\daniel&gt;</b> whoami</span>
            <span>técnico de enfermagem</span>
            <span>estudante de eng. de software</span>
          </span>
        </LinkCard>
        <LinkCard href="/curriculo.pdf" {...EXTERNAL} title="Currículo" note="Abrir em PDF" image={curriculo} />
      </nav>

      <footer className={styles.footer}>© {new Date().getFullYear()} Daniel Alves · Santa Maria, RS</footer>
    </>
  )
}
