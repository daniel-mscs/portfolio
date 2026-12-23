import PageLayout from './PageLayout'
import styles from './About.module.css'
import { SKILLS, WORK, EDU } from '../data/profile'

function Entries({ items }) {
  return (
    <ol className={styles.entries}>
      {items.map((it) => (
        <li key={it.role}>
          <span className={styles.date}>{it.date}</span>
          <div>
            <h4>{it.role}</h4>
            <p>{it.place}{it.status && ` · ${it.status}`}</p>
            {it.bullets && <ul>{it.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
          </div>
        </li>
      ))}
    </ol>
  )
}

export default function About() {
  return (
    <PageLayout title="Sobre" intro="Técnico de enfermagem e estudante de Engenharia de Software.">
      <section className={styles.bio}>
        <p>
          Desde 2018 trabalho no <strong>Complexo Hospitalar Astrogildo de Azevedo</strong>, hoje como
          técnico de enfermagem, e curso <strong>Engenharia de Software</strong> na UNOPAR, conciliando
          plantões com estudos e projetos de código.
        </p>
        <p>
          A enfermagem me ensinou a trabalhar sob pressão, a ter atenção aos detalhes e a entender o
          problema de quem está do outro lado. Por isso, além de sites e sistemas pra negócios locais,
          construo <strong>ferramentas pra área da saúde</strong>, como o TurnoZen e o Aferi.
        </p>
        <p>
          Meu foco é <strong>back-end com Java e Spring Boot</strong>. Busco uma vaga de estágio ou júnior
          onde eu possa crescer, e no futuro trabalhar remoto. Fora do código: Muay Thai, academia e café.
        </p>
      </section>

      <section id="habilidades" className={styles.block}>
        <h2>Habilidades</h2>
        <dl className={styles.skills}>
          {SKILLS.map((g) => (
            <div key={g.title}>
              <dt>{g.title}</dt>
              <dd>
                {g.items.map(({ name, icon: Icon, color }) => (
                  <span key={name}><Icon aria-hidden="true" style={{ color }} /> {name}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="trajetoria" className={styles.block}>
        <h2>Trajetória</h2>
        <h3>Experiência</h3>
        <Entries items={WORK} />
        <h3>Formação</h3>
        <Entries items={EDU} />
      </section>
    </PageLayout>
  )
}
