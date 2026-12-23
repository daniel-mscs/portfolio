import { useEffect, useRef, useState } from 'react'
import { PROJECTS, DEMOS } from '../data/projects'
import PageLayout from './PageLayout'
import styles from './Projects.module.css'
import { FaBarcode, FaExternalLinkAlt, FaGithub, FaRegClock, FaTimes } from 'react-icons/fa'
import { SiSpringboot } from 'react-icons/si'

const FILTERS = [
  { id: 'todos', label: 'Todos' },
  { id: 'saude', label: 'Saúde' },
  { id: 'negocios', label: 'Negócios locais' },
  { id: 'estudos', label: 'Estudos' },
]

const ICONS = { barcode: FaBarcode, spring: SiSpringboot }

const byFilter = (id) => (id === 'todos' ? PROJECTS : PROJECTS.filter((p) => p.category === id))

function Status({ status }) {
  const tone = status.startsWith('no ar') ? styles.live : status.startsWith('em ') ? styles.build : ''
  return <span className={`${styles.status} ${tone}`}>{status}</span>
}

function Links({ p }) {
  return (
    <div className={styles.actions}>
      {p.live && (
        <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          Ver ao vivo <FaExternalLinkAlt aria-hidden="true" size={12} />
        </a>
      )}
      {p.code && (
        <a href={p.code} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
          <FaGithub aria-hidden="true" size={18} /> Código
        </a>
      )}
      {!p.live && !p.code && (
        <span className={styles.soon}><FaRegClock aria-hidden="true" /> em breve</span>
      )}
    </div>
  )
}

function Tags({ tags }) {
  return (
    <ul className={styles.tags}>
      {tags.map((t) => <li key={t}>{t}</li>)}
    </ul>
  )
}

function Browser({ p }) {
  return (
    <div className={styles.browser}>
      <div className={styles.browserBar} aria-hidden="true">
        <span /><span /><span />
        <em>{p.domain}</em>
      </div>
      <img src={p.image} alt={`Tela do ${p.name}`} loading="lazy" />
    </div>
  )
}

function Media({ p }) {
  if (p.mobile) {
    return (
      <div className={`${styles.media} ${styles.mediaPhone}`}>
        <img src={p.mobile} alt={`Tela do ${p.name} no celular`} loading="lazy" />
      </div>
    )
  }
  if (p.image) {
    return (
      <div className={styles.media}>
        <img src={p.image} alt={`Tela do ${p.name}`} loading="lazy" />
      </div>
    )
  }
  const Icon = ICONS[p.icon]
  return <div className={`${styles.media} ${styles.mediaIcon}`}><Icon aria-hidden="true" /></div>
}

function Details({ p, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = ''
      dialog.close()
    }
  }, [])

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby="projeto-titulo"
      onClose={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className={styles.dialogBody}>
        <button type="button" className={styles.close} onClick={onClose} aria-label="Fechar"><FaTimes /></button>
        {p.mobile
          ? <img src={p.mobile} alt={`Tela do ${p.name} no celular`} className={styles.dialogPhone} />
          : p.image && <Browser p={p} />}
        <div className={styles.dialogText}>
          <p className={styles.kind}>{p.kind} <Status status={p.status} /></p>
          <h2 id="projeto-titulo">{p.name}</h2>
          <p className={styles.dialogTitle}>{p.title}</p>
          <p>{p.desc}</p>
          {p.highlights && (
            <ul className={styles.highlights}>
              {p.highlights.map((h) => <li key={h.title}><strong>{h.title}.</strong> {h.text}</li>)}
            </ul>
          )}
          <p><strong>Pra quem:</strong> {p.forWho}</p>
          <Tags tags={p.tags} />
          <Links p={p} />
        </div>
      </div>
    </dialog>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('todos')
  const [open, setOpen] = useState(null)
  const shown = byFilter(filter)

  return (
    <PageLayout title="Projetos" intro="Clique num projeto pra ver o problema, a solução e o código.">
      <div className={styles.filters} role="group" aria-label="Filtrar projetos">
        {FILTERS.map((f) => (
          <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
            {f.label}
          </button>
        ))}
      </div>

      <div className={styles.grid}>
        {shown.map((p) => (
          <article key={p.name} className={styles.card}>
            <Media p={p} />
            <div className={styles.cardHead}>
              <h2>
                <button type="button" className={styles.cardOpen} onClick={() => setOpen(p)}>{p.name}</button>
              </h2>
              <Status status={p.status} />
            </div>
            <p>{p.title}</p>
          </article>
        ))}
      </div>

      <section className={styles.demos}>
        <h2>Sites demonstrativos</h2>
        <ul>
          {DEMOS.map((d) => (
            <li key={d.name}>
              <a href={d.live} target="_blank" rel="noopener noreferrer">
                <img src={d.image} alt="" loading="lazy" />
                <span><strong>{d.name}</strong><small>{d.note}</small></span>
                <FaExternalLinkAlt aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      {open && <Details p={open} onClose={() => setOpen(null)} />}
    </PageLayout>
  )
}
