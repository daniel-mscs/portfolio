import { useEffect, useRef, useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { PROJECTS, DEMOS } from '../data/projects'
import SectionHead from './SectionHead'
import styles from './Projects.module.css'
import { FaBarcode, FaCalendarAlt, FaExternalLinkAlt, FaGithub, FaRegClock, FaTimes } from 'react-icons/fa'
import { SiSpringboot } from 'react-icons/si'

const [FEATURED, ...REST] = PROJECTS

const FILTERS = [
  { id: 'todos', label: 'Todos' },
  { id: 'saude', label: 'Saúde' },
  { id: 'negocios', label: 'Negócios locais' },
  { id: 'estudos', label: 'Estudos' },
]

const STATS = [
  { value: PROJECTS.length + DEMOS.length, label: 'projetos feitos' },
  { value: [...PROJECTS, ...DEMOS].filter((p) => p.live).length, label: 'no ar pra testar' },
  { value: PROJECTS.filter((p) => p.code).length, label: 'com código aberto' },
]

const ICONS = { barcode: FaBarcode, calendar: FaCalendarAlt, spring: SiSpringboot }

const byFilter = (id) => (id === 'todos' ? REST : REST.filter((p) => p.category === id))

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

function Featured({ p }) {
  const [ref, visible] = useScrollReveal()
  return (
    <article ref={ref} className={`${styles.featured} reveal ${visible ? 'visible' : ''}`}>
      <a href={p.live} target="_blank" rel="noopener noreferrer" className={styles.featuredShot} aria-label={`Abrir ${p.name}`}>
        <Browser p={p} />
      </a>
      <div>
        <Status status={p.status} />
        <h3 className={styles.featuredName}>{p.name}</h3>
        <p className={styles.featuredDesc}>
          Os horários eram marcados na conversa do WhatsApp e a agenda organizada na mão.
          Hoje a barbearia roda num sistema próprio, usado no dia a dia pelo dono e pela equipe.
        </p>
        <ul className={styles.highlights}>
          {p.highlights.map((h) => (
            <li key={h.title}>
              <strong>{h.title}</strong>
              <span>{h.text}</span>
            </li>
          ))}
        </ul>
        <Tags tags={p.tags} />
        <Links p={p} />
      </div>
    </article>
  )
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
          <h3 id="projeto-titulo" className={styles.featuredName}>{p.name}</h3>
          <p className={styles.dialogTitle}>{p.title}</p>
          <p>{p.desc}</p>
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
    <section className="section" id="projetos">
      <div className={styles.head}>
        <SectionHead num="01" label="projetos">
          Feitos pra <em>gente usar</em>, não pra ficar no repositório
        </SectionHead>
        <dl className={styles.stats}>
          {STATS.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <Featured p={FEATURED} />

      <div className={styles.filters} role="group" aria-label="Filtrar projetos">
        {FILTERS.map((f) => (
          <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
            {f.label} <span>{byFilter(f.id).length}</span>
          </button>
        ))}
      </div>

      <div className={styles.grid} data-filter={filter}>
        {shown.map((p) => (
          <article key={p.name} className={`glass ${styles.card}`}>
            <Media p={p} />
            <div className={styles.cardBody}>
              <p className={styles.kind}>{p.kind.split(' · ')[0]} <Status status={p.status} /></p>
              <h3>
                <button type="button" className={styles.cardOpen} onClick={() => setOpen(p)}>{p.name}</button>
              </h3>
              <p className={styles.cardDesc}>{p.summary}</p>
              <Tags tags={p.tags.slice(0, 4)} />
            </div>
          </article>
        ))}
      </div>

      <h3 className={styles.demosTitle}>Sites demonstrativos</h3>
      <p className={styles.demosDesc}>Landing pages e propostas que criei para negócios locais.</p>
      <div className={styles.demos}>
        {DEMOS.map((d) => (
          <a key={d.name} href={d.live} target="_blank" rel="noopener noreferrer" className={`glass ${styles.demo}`}>
            <img src={d.image} alt="" loading="lazy" />
            <strong>{d.name}</strong>
            <span>{d.note}</span>
          </a>
        ))}
      </div>

      {open && <Details p={open} onClose={() => setOpen(null)} />}
    </section>
  )
}
