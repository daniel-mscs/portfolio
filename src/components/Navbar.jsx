import { useEffect, useState } from 'react'
import styles from './Navbar.module.css'

const EXTS = ['.dev', '.html', '.css', '.js', '.java']

const NAV = [
  { id: 'projetos', label: 'projetos' },
  { id: 'habilidades', label: 'habilidades' },
  { id: 'sobre', label: 'sobre' },
  { id: 'trajetoria', label: 'trajetória' },
  { id: 'contato', label: 'contato' },
]

export default function Navbar() {
  const [displayed, setDisplayed] = useState('.dev')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  // marca no menu a seção que está no meio da tela
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) setActive(e.target.id)
        else setActive((cur) => (cur === e.target.id ? '' : cur))
      }),
      { rootMargin: '-50% 0px -50% 0px' }
    )
    NAV.forEach((n) => {
      const el = document.getElementById(n.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    let timeout
    let i = 0

    function cycle() {
      i = (i + 1) % EXTS.length
      const next = EXTS[i]
      const prev = EXTS[i - 1] ?? EXTS[EXTS.length - 1]
      let step = 0

      function erase() {
        if (step <= prev.length) {
          setDisplayed(prev.slice(0, prev.length - step))
          step++
          timeout = setTimeout(erase, 60)
        } else {
          step = 0
          type()
        }
      }

      function type() {
        if (step <= next.length) {
          setDisplayed(next.slice(0, step))
          step++
          timeout = setTimeout(type, 80)
        } else {
          timeout = setTimeout(cycle, 1800)
        }
      }

      erase()
    }

    timeout = setTimeout(cycle, 1800)
    return () => clearTimeout(timeout)
  }, [])

  function handleLink() {
    setOpen(false)
  }

  return (
    <>
      <nav className={styles.nav}>
        <a href="#hero" className={styles.logo} aria-label="Daniel Alves, início">
          daniel<span className={styles.ext}>{displayed}</span>
          <span className={styles.cursor} />
        </a>

        <ul className={styles.links}>
          {NAV.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} aria-current={active === n.id ? 'true' : undefined}>
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="/curriculo.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.cta} ${styles.ctaDesktop}`}
        >
          ver currículo
        </a>

        <button
          className={styles.hamburger}
          onClick={() => setOpen(!open)}
          aria-label="Menu"
          aria-expanded={open}
        >
          <span className={`${styles.bar} ${open ? styles.bar1Open : ''}`} />
          <span className={`${styles.bar} ${open ? styles.bar2Open : ''}`} />
          <span className={`${styles.bar} ${open ? styles.bar3Open : ''}`} />
        </button>
      </nav>

      {/* Menu mobile */}
      <div className={`${styles.mobileMenu} ${open ? styles.mobileMenuOpen : ''}`}>
        <ul className={styles.mobileLinks}>
          {NAV.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} onClick={handleLink}>
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="/curriculo.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.ctaMobile}
          onClick={handleLink}
        >
          ver currículo
        </a>
      </div>
    </>
  )
}