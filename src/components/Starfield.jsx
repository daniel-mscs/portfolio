import { useEffect, useRef } from 'react'

// Céu estrelado discreto atrás de tudo, com leve parallax no scroll.
export default function Starfield() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let stars = []
    let w = 0, h = 0, raf = 0, last = 0

    function draw(t) {
      ctx.clearRect(0, 0, w, h)
      for (const s of stars) {
        const y = (((s.y - (still ? 0 : window.scrollY * s.depth)) % h) + h) % h
        ctx.globalAlpha = s.alpha * (still ? 1 : 0.7 + 0.3 * Math.sin(t / 900 + s.phase))
        ctx.fillStyle = s.green ? '#6ee7b7' : '#ffffff'
        ctx.fillRect(s.x, y, s.size, s.size)
      }
    }

    function resize() {
      // no celular a barra do navegador muda a altura no scroll; só refaz se a largura mudar
      if (window.innerWidth === w && window.innerHeight <= h) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.min(Math.round((w * h) / 9000), 160)
      stars = Array.from({ length: count }, () => {
        const near = Math.random()
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          size: 0.8 + near * 1.1,
          depth: 0.03 + near * 0.09,
          alpha: 0.15 + near * 0.45,
          phase: Math.random() * 6.28,
          green: Math.random() < 0.2,
        }
      })
      draw(0)
    }

    function loop(t) {
      raf = requestAnimationFrame(loop)
      if (t - last < 33) return // ~30fps já basta
      last = t
      draw(t)
    }

    resize()
    window.addEventListener('resize', resize)
    if (!still) raf = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(raf)
    }
  }, [])

  return <canvas ref={ref} className="starfield" aria-hidden="true" />
}
