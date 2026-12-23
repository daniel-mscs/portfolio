import { useScrollReveal } from '../hooks/useScrollReveal'
import SectionHead from './SectionHead'
import styles from './Timeline.module.css'

const WORK = [
  {
    date: 'Set 2026 — Atual',
    role: 'Desenvolvedor Web Freelancer',
    place: 'Autônomo · Santa Maria, RS',
    bullets: [
      'Sistema de agendamento e gestão da Rezenha Barbearia, em uso pelo cliente',
      'Landing pages e propostas para negócios locais',
      'SaaS de agendamento multiempresa em construção',
    ],
  },
  {
    date: 'Ago 2018 — Atual',
    role: 'Técnico de Enfermagem',
    place: 'Complexo Hospitalar Astrogildo de Azevedo · Santa Maria, RS',
    bullets: [
      'Uso diário do ERP MV PEP: prontuário eletrônico, prescrições e evolução',
      'Farmácia hospitalar com o módulo MV SOUL: estoque e dispensação',
      'Suporte a novos colaboradores no uso dos sistemas',
      'Promovido internamente após concluir o curso técnico',
      'Vivência que inspirou o TurnoZen e o Aferi',
    ],
  },
]

const EDU = [
  {
    date: 'Out 2025 — 2029',
    role: 'Engenharia de Software',
    place: 'UNOPAR',
    status: 'cursando',
  },
  {
    date: '2026',
    role: 'Imersão IA em Engenharia de Software',
    place: 'Alura',
    status: 'concluído',
  },
]

function Item({ item }) {
  const current = item.date.includes('Atual') || item.status === 'cursando'
  return (
    <li className={styles.item}>
      <span className={`${styles.dot} ${current ? styles.dotOn : ''}`} aria-hidden="true" />
      <div className={`glass ${styles.card}`}>
        <div className={styles.date}>
          {item.date}
          {item.status && <span className={styles.status}>{item.status}</span>}
        </div>
        <h4 className={styles.role}>{item.role}</h4>
        <div className={styles.place}>{item.place}</div>
        {item.bullets && (
          <ul className={styles.bullets}>
            {item.bullets.map((b) => <li key={b}>{b}</li>)}
          </ul>
        )}
      </div>
    </li>
  )
}

export default function Timeline() {
  const [ref, visible] = useScrollReveal()

  return (
    <section ref={ref} id="trajetoria" className="section">
      <SectionHead num="04" label="trajetória">
        De onde venho, <em>pra onde vou</em>
      </SectionHead>

      <div className={styles.cols}>
        {[['Experiência', WORK], ['Formação', EDU]].map(([title, items]) => (
          <div key={title}>
            <h3 className={styles.colTitle}>{title}</h3>
            <ol className={`${styles.list} reveal-stagger slide-left ${visible ? 'visible' : ''}`}>
              {items.map((it) => <Item key={it.role} item={it} />)}
            </ol>
          </div>
        ))}
      </div>
    </section>
  )
}
