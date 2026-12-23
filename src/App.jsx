import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Starfield from './components/Starfield'
import Home from './components/Home'
import Projects from './components/Projects'
import About from './components/About'

// Cada página é um hash: o botão voltar funciona e dá pra mandar o link direto.
const PAGES = {
  projetos: { title: 'Projetos', Page: Projects },
  sobre: { title: 'Sobre', Page: About },
  // links antigos do site
  habilidades: { title: 'Sobre', Page: About, section: 'habilidades' },
  trajetoria: { title: 'Sobre', Page: About, section: 'trajetoria' },
}

const BASE_TITLE = document.title
const readHash = () => window.location.hash.slice(1)

export default function App() {
  const [hash, setHash] = useState(readHash)
  const homeScroll = useRef(0)
  const page = PAGES[hash]
  const isHome = !page

  useEffect(() => {
    const onHash = () => setHash(readHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  // guarda onde a pessoa estava na home pra voltar no mesmo ponto
  useEffect(() => {
    if (!isHome) return
    const save = () => { if (!PAGES[readHash()]) homeScroll.current = window.scrollY }
    window.addEventListener('scroll', save, { passive: true })
    return () => window.removeEventListener('scroll', save)
  }, [isHome])

  useLayoutEffect(() => {
    document.title = page ? `${page.title} · Daniel Alves` : BASE_TITLE
    const section = page?.section && document.getElementById(page.section)
    if (section) section.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: page ? 0 : homeScroll.current, behavior: 'instant' })
  }, [page])

  return (
    <>
      <Starfield />
      {page ? <page.Page key={page.title} /> : <Home />}
    </>
  )
}
