import { useEffect, useState } from 'react'

const EXTS = ['.dev', '.html', '.css', '.js', '.java']

export default function Logo() {
  const [ext, setExt] = useState(EXTS[0])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let alive = true
    let timer
    const sleep = (ms) => new Promise((r) => { timer = setTimeout(r, ms) })

    async function run() {
      for (let i = 0; alive; i = (i + 1) % EXTS.length) {
        await sleep(2200)
        const next = EXTS[(i + 1) % EXTS.length]
        for (let n = EXTS[i].length; n >= 0 && alive; n--) { setExt(EXTS[i].slice(0, n)); await sleep(60) }
        for (let n = 1; n <= next.length && alive; n++) { setExt(next.slice(0, n)); await sleep(80) }
      }
    }
    run()
    return () => { alive = false; clearTimeout(timer) }
  }, [])

  return (
    <span className="logo" role="img" aria-label="daniel.dev">
      daniel<em>{ext}</em><i />
    </span>
  )
}
