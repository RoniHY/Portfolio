'use client'

/* Estado de toda la pantalla: idioma, sección activa, pieza abierta y tamaño de la tablet.
   Las secciones solo leen de aquí con useShell(). */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { NAV, ZONES, type Lang, type Sec } from '@/content/site'
import { clickSound } from './sound'

type Shell = {
  lang: Lang
  /** Elige el texto según el idioma. */
  L: <T>(es: T, en: T) => T
  /** Elige el valor según el tamaño: escritorio o celular. */
  f: <T>(desktop: T, phone: T) => T
  mobile: boolean
  ready: boolean
  sec: Sec
  /** Cambia de sección; `then` abre una pieza al llegar. */
  go: (sec: Sec, then?: string) => void
  piece: string | null
  phase: 'in' | 'on' | 'out'
  from: string
  /** Abre una pieza que llena la tablet, creciendo desde el elemento tocado. */
  open: (id: string, el?: HTMLElement | null) => void
  close: () => void
  toggleLang: () => void
  whip: number
  land: number
  menu: boolean
  setMenu: (v: boolean) => void
  toast: string
  say: (t: string) => void
  frame: React.RefObject<HTMLDivElement>
  zoom: number
}

const Ctx = createContext<Shell | null>(null)
export const useShell = () => {
  const c = useContext(Ctx)
  if (!c) throw new Error('useShell fuera de ShellProvider')
  return c
}

const CENTER = 'inset(42% 42% 42% 42% round 22px)'
const isSec = (h: string): h is Sec => h in ZONES

export function ShellProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>('es')
  const [mobile, setMobile] = useState(false)
  const [ready, setReady] = useState(false)
  const [zoom, setZoom] = useState(1)
  const [sec, setSec] = useState<Sec>('inicio')
  const [piece, setPiece] = useState<string | null>(null)
  const [phase, setPhase] = useState<'in' | 'on' | 'out'>('on')
  const [from, setFrom] = useState(CENTER)
  const [whip, setWhip] = useState(0)
  const [land, setLand] = useState(0)
  const [menu, setMenu] = useState(false)
  const [toast, setToast] = useState('')
  const frame = useRef<HTMLDivElement>(null)
  const busy = useRef(false)
  const secRef = useRef<Sec>('inicio')
  const timers = useRef<number[]>([])
  const reduce = useRef(false)

  /* Tamaño: la tablet se diseña a 880x590 (350x650 en celular) y se escala para caber. */
  useEffect(() => {
    reduce.current = matchMedia('(prefers-reduced-motion:reduce)').matches
    const fit = () => {
      const w = innerWidth, h = innerHeight
      const m = w < 820 || w < h * 0.85
      const z = m ? Math.min((w - 20) / 350, (h - 96) / 650, 1.5) : Math.min((w - 150) / 880, (h - 190) / 590, 1.7)
      setMobile(m)
      setZoom(Math.max(0.4, z))
      setReady(true)
    }
    fit()
    addEventListener('resize', fit)
    if (navigator.language?.toLowerCase().startsWith('en')) setLang('en')
    const h = location.hash.slice(1)
    if (isSec(h)) { secRef.current = h; setSec(h) }
    return () => removeEventListener('resize', fit)
  }, [])

  useEffect(() => { document.documentElement.lang = lang }, [lang])

  const rectOf = useCallback((el?: HTMLElement | null) => {
    const fr = frame.current
    if (!el || !fr || !fr.contains(el)) return CENTER
    const W = fr.clientWidth, H = fr.clientHeight
    let x = 0, y = 0, e: HTMLElement | null = el
    while (e && e !== fr) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent as HTMLElement | null }
    return `inset(${(y / H) * 100}% ${((W - x - el.offsetWidth) / W) * 100}% ${((H - y - el.offsetHeight) / H) * 100}% ${(x / W) * 100}% round 22px)`
  }, [])

  const open = useCallback((id: string, el?: HTMLElement | null) => {
    const card = (el?.closest('.c') as HTMLElement | null) || el
    setFrom(rectOf(card))
    setPhase('in')
    setPiece(id)
    requestAnimationFrame(() => requestAnimationFrame(() => setPhase('on')))
  }, [rectOf])

  const close = useCallback(() => {
    if (reduce.current) { setPiece(null); return }
    setPhase('out')
    timers.current.push(window.setTimeout(() => { setPiece(null); setPhase('on') }, 430))
  }, [])

  const go = useCallback((k: Sec, then?: string) => {
    setMenu(false)
    if (busy.current) return
    if (secRef.current === k) { if (then) open(then); else setPiece(null); return }
    secRef.current = k
    setSec(k)
    setPiece(null)
    setPhase('on')
    setWhip((n) => n + 1)
    setLand((n) => n + 1)
    busy.current = true
    timers.current.push(window.setTimeout(() => { busy.current = false }, 400))
    if (then) timers.current.push(window.setTimeout(() => open(then), reduce.current ? 0 : 520))
    try { history.replaceState(null, '', k === 'inicio' ? location.pathname : '#' + k) } catch {}
  }, [open])

  const say = useCallback((t: string) => {
    setToast(t)
    timers.current.push(window.setTimeout(() => setToast(''), 3600))
  }, [])

  /* Teclado, hash y el clic de los botones (la barra y los cambios de sección van en silencio). */
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (menu) setMenu(false)
      else if (piece) close()
      else go('inicio')
    }
    const hash = () => { const h = location.hash.slice(1) || 'inicio'; if (isSec(h)) go(h) }
    const click = (e: MouseEvent) => {
      const b = (e.target as Element).closest?.('button,a')
      if (b && !b.closest('[data-quiet]')) clickSound()
    }
    addEventListener('keydown', key)
    addEventListener('hashchange', hash)
    document.addEventListener('click', click)
    return () => { removeEventListener('keydown', key); removeEventListener('hashchange', hash); document.removeEventListener('click', click) }
  }, [menu, piece, close, go])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const value = useMemo<Shell>(() => ({
    lang, mobile, ready, sec, piece, phase, from, whip, land, menu, toast, frame, zoom,
    L: (es, en) => (lang === 'en' ? en : es),
    f: (d, p) => (mobile ? p : d),
    go, open, close, setMenu, say,
    toggleLang: () => setLang((l) => (l === 'es' ? 'en' : 'es')),
  }), [lang, mobile, ready, sec, piece, phase, from, whip, land, menu, toast, zoom, go, open, close, say])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const navLabel = (id: Sec, lang: Lang) => { const n = NAV.find((x) => x.id === id)!; return lang === 'en' ? n.en : n.es }
