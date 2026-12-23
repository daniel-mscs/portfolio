import Socials from './Socials'
import { FaArrowLeft } from 'react-icons/fa'

export default function PageLayout({ title, intro, children }) {
  return (
    <>
      <header className="topbar">
        <a href="#" className="back"><FaArrowLeft aria-hidden="true" /> Início</a>
        <nav aria-label="Páginas">
          <a href="#projetos" aria-current={title === 'Projetos' ? 'page' : undefined}>Projetos</a>
          <a href="#sobre" aria-current={title === 'Sobre' ? 'page' : undefined}>Sobre</a>
          <a href="/curriculo.pdf" target="_blank" rel="noopener noreferrer">Currículo</a>
        </nav>
      </header>
      <main className="page">
        <h1>{title}</h1>
        <p className="intro">{intro}</p>
        {children}
      </main>
      <footer className="page-footer">
        <Socials />
        <p>© {new Date().getFullYear()} Daniel Alves · Santa Maria, RS</p>
      </footer>
    </>
  )
}
