'use client'

/* Todo lo que rodea a las secciones: la ciudad de fondo, la barra, el menú de celular y la tablet de vidrio. */
import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { A, NAV, SITE, ZONES, type Sec } from '@/content/site'
import { navLabel, useShell } from '@/lib/shell'
import { useMusic } from '@/lib/music'

/** Botón de música: aparece en una esquina de la tablet cuando hay una canción cargada, en cualquier sección. */
function Now() {
  const { L } = useShell()
  const { song, playing, toggle } = useMusic()
  if (!song) return null
  return (
    <button type="button" className={`now ${playing ? 'on' : ''}`} onClick={toggle} data-quiet=""
      title={`${song.name} · ${song.artist}`} aria-label={`${playing ? L('Pausar', 'Pause') : L('Reproducir', 'Play')} ${song.name}, ${song.artist}`}>
      <i aria-hidden="true" />
    </button>
  )
}

/** La ciudad. Dos capas: al cambiar de sección entra la otra con un corte rápido ("whip"). */
function City() {
  const { sec, whip } = useShell()
  const bg = useRef<HTMLDivElement>(null)
  const layers = useRef<(HTMLDivElement | null)[]>([null, null])
  const anims = useRef<(Animation | null)[]>([null, null])
  const fades = useRef<number[]>([0, 0])
  const top = useRef(0)
  const first = useRef(true)

  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches
    const place = (i: number, k: Sec) => {
      const z = ZONES[k], layer = layers.current[i], im = layer?.querySelector('img'), vd = layer?.querySelector('video')
      if (!layer || !im || !vd) return
      anims.current[i]?.cancel()
      cancelAnimationFrame(fades.current[i])
      layer.classList.toggle('vid', !!z.video)
      if (z.video) {
        /* Zona con video: debajo queda su primer cuadro como imagen fija, y el video se disuelve
           medio segundo al empezar y al terminar para que el reinicio del bucle no corte en seco. */
        im.onload = null
        im.style.transform = 'none'
        im.setAttribute('src', `${A}${z.video}.jpg`)
        if (reduce) { vd.pause(); vd.style.opacity = '0'; return }
        if (!vd.src.endsWith(`${z.video}.mp4`)) vd.src = `${A}${z.video}.mp4`
        vd.currentTime = 0
        vd.play().catch(() => {})
        const tick = () => {
          const d = vd.duration || 8, t = vd.currentTime
          vd.style.opacity = vd.readyState > 2 ? String(Math.max(0, Math.min(1, t / 0.5, (d - t) / 0.5))) : '0'
          fades.current[i] = requestAnimationFrame(tick)
        }
        tick()
        return
      }
      vd.pause()
      vd.style.opacity = '0'
      const run = () => {
        const travel = Math.max(0, im.offsetHeight - innerHeight)
        if (z.fly) {
          im.style.transform = 'translate3d(0,0,0)'
          if (!reduce) anims.current[i] = im.animate([{ transform: 'translate3d(0,0,0) scale(1.04)' }, { transform: `translate3d(0,${-travel}px,0) scale(1.04)` }], { duration: 70000, iterations: Infinity, direction: 'alternate', easing: 'linear' })
        } else {
          const y = -travel * (z.y ?? 0)
          im.style.transform = `translate3d(0,${y}px,0) scale(1.06)`
          if (!reduce) anims.current[i] = im.animate([{ transform: `translate3d(-1%,${y}px,0) scale(1.06)` }, { transform: `translate3d(1.2%,${y - 14}px,0) scale(1.11)` }], { duration: 16000, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' })
        }
      }
      const src = `${A}${z.im}.jpg`
      if (im.getAttribute('src') !== src) { im.onload = run; im.setAttribute('src', src); if (im.complete && im.naturalWidth) run() } else run()
    }
    const swap = () => {
      const n = first.current ? top.current : 1 - top.current
      place(n, sec)
      layers.current.forEach((l, i) => l?.classList.toggle('on', i === n))
      top.current = n
      first.current = false
    }
    if (first.current || reduce) { swap(); return }
    const el = bg.current!
    el.classList.remove('whip'); void el.offsetWidth; el.classList.add('whip')
    const a = setTimeout(swap, 185), b = setTimeout(() => el.classList.remove('whip'), 400)
    return () => { clearTimeout(a); clearTimeout(b) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sec, whip])

  return (
    <div id="bg" ref={bg} aria-hidden="true">
      {[0, 1].map((i) => (
        <div className={`ly ${i === 0 ? 'on' : ''}`} key={i} ref={(el) => { layers.current[i] = el }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" />
          <video muted playsInline loop preload="none" />
        </div>
      ))}
    </div>
  )
}

/** Barra de secciones (escritorio) y botón de menú (celular). Cambiar de sección no suena. */
function Bar() {
  const { sec, go, lang, L, toggleLang, menu, setMenu } = useShell()
  const links = NAV.map((n) => (
    <button type="button" key={n.id} aria-current={sec === n.id ? 'true' : 'false'} onClick={() => go(n.id)}>{lang === 'en' ? n.en : n.es}</button>
  ))
  return (
    <header data-quiet="">
      <h1 className="sr">{L('Pedro Gutiérrez: founder de Trafickads, AI engineer y consultor de automatización en Chihuahua', 'Pedro Gutiérrez: founder of Trafickads, AI engineer and automation consultant in Chihuahua, Mexico')}</h1>
      <nav className="bar" aria-label={L('Secciones', 'Sections')}>
        {links}
        <button type="button" onClick={toggleLang} aria-label={L('Cambiar a inglés', 'Switch to Spanish')}>{L('EN', 'ES')}</button>
      </nav>
      <div className="mbar">
        <span className="pill" id="mlabel">{navLabel(sec, lang)}</span>
        <button type="button" className="pill" id="mbtn" aria-label={L('Menú', 'Menu')} aria-expanded={menu} onClick={() => setMenu(!menu)}><i /><i /><i /></button>
      </div>
      <div id="menu" hidden={!menu}>
        <button type="button" className="x" onClick={() => setMenu(false)}>{L('Cerrar', 'Close')}</button>
        {NAV.map((n) => (
          <button type="button" key={n.id} aria-current={sec === n.id ? 'true' : 'false'} onClick={() => go(n.id)}>{lang === 'en' ? n.en : n.es}</button>
        ))}
        <button type="button" className="lg" style={{ font: '400 14px var(--body)', padding: '12px 16px' }} onClick={toggleLang}>{L('English', 'Español')}</button>
      </div>
    </header>
  )
}

/** La tablet: marco oscuro, vidrio y las secciones adentro. Se inclina hacia el cursor. */
export function Frame({ children }: { children: ReactNode }) {
  const { mobile, ready, zoom, land, frame, toast } = useShell()
  const tab = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = tab.current
    if (!el || mobile || matchMedia('(prefers-reduced-motion:reduce)').matches) return
    const cl = (v: number) => Math.max(-1.15, Math.min(1.15, v)).toFixed(3)
    /* -1 y 1 son las orillas de la tablet: la orilla bajo el cursor se hunde. */
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      el.style.setProperty('--mx', cl((e.clientX - innerWidth / 2) / (440 * zoom)))
      el.style.setProperty('--my', cl((e.clientY - innerHeight / 2 - 22) / (295 * zoom)))
    }
    const rest = () => { el.style.removeProperty('--mx'); el.style.removeProperty('--my') }
    addEventListener('pointermove', move)
    document.documentElement.addEventListener('pointerleave', rest)
    return () => { removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', rest); rest() }
  }, [mobile, zoom])

  useEffect(() => {
    const el = tab.current
    if (!el || !land || mobile) return
    el.classList.remove('go'); void el.offsetWidth; el.classList.add('go')
  }, [land, mobile])

  return (
    <div className={`app ${mobile ? 'm' : ''} ${ready ? 'ready' : ''}`}>
      <City />
      <div className="shade" />
      <Bar />
      <main className="stage" style={{ paddingTop: mobile ? 64 : 44 }}>
        <div className="tab" ref={tab} style={{ zoom } as CSSProperties}>
          <div className="sh" />
          <div className="frame" ref={frame}>
            <div className="gl" />
            {children}
            <Now />
            <div className="sheen" />
          </div>
        </div>
      </main>
      <div id="toast" role="status" hidden={!toast}>{toast}</div>
      <footer className="sr">
        <p>{SITE.name} · Chihuahua, México · <a href={SITE.linkedin}>LinkedIn</a> · <a href={SITE.github}>GitHub</a> · <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
      </footer>
    </div>
  )
}
