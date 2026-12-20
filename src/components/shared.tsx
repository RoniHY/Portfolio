'use client'

/* Piezas que usan varias secciones: el reloj con clima de Chihuahua y la pieza de contacto. */
import { useEffect, useRef, useState } from 'react'
import { SITE } from '@/content/site'
import { useShell } from '@/lib/shell'
import { Piece, S, T } from './ui'

type Wx = { t: number; c: number } | null
let cache: Wx = null

/** Hora de Chihuahua y, si la API responde, temperatura y cielo (Open-Meteo, sin llave). */
export function Clock({ s, ms }: { s: number; ms?: number }) {
  const { L } = useShell()
  const [time, setTime] = useState('--:--')
  const [wx, setWx] = useState<Wx>(cache)
  useEffect(() => {
    const tick = () => setTime(new Intl.DateTimeFormat('es-MX', { timeZone: 'America/Chihuahua', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date()))
    tick()
    const id = setInterval(tick, 20000)
    if (!cache) {
      fetch('https://api.open-meteo.com/v1/forecast?latitude=28.63&longitude=-106.07&current=temperature_2m,weather_code')
        .then((r) => r.json())
        .then((d) => { cache = { t: d.current.temperature_2m, c: d.current.weather_code }; setWx(cache) })
        .catch(() => {})
    }
    return () => clearInterval(id)
  }, [])
  const sky = (c: number) =>
    c === 0 ? L('despejado', 'clear') : c < 3 ? L('parcialmente nublado', 'partly cloudy') : c === 3 ? L('nublado', 'cloudy')
    : c < 50 ? L('niebla', 'fog') : c < 70 ? L('lluvia', 'rain') : c < 80 ? L('nieve', 'snow') : c < 95 ? L('chubascos', 'showers') : L('tormenta', 'storm')
  return (
    <>
      <T as="b" s={s} ms={ms}><time>{time}</time></T>
      <S>Chihuahua{wx ? ` · ${Math.round(wx.t)} °C, ${sky(wx.c)}` : L(', ahora', ', right now')}</S>
    </>
  )
}

export type Track = { id: string; name: string; artist: string; img: string; url: string }
export type Film = { title: string; year: string; rating: number; img: string; url: string }
const feeds: Record<string, unknown[]> = {}

/** Lista de /api/spotify o /api/letterboxd. Vacía mientras carga o si la fuente no responde. */
export function useFeed<T>(kind: 'spotify' | 'letterboxd', on: boolean): T[] {
  const [list, setList] = useState<T[]>((feeds[kind] as T[]) || [])
  useEffect(() => {
    if (!on || feeds[kind]) return
    fetch(`/api/${kind}`).then((r) => r.json()).then((d) => { feeds[kind] = d.tracks || d.films || []; setList(feeds[kind] as T[]) }).catch(() => {})
  }, [kind, on])
  return list
}

/** Calificación de Letterboxd en estrellas (0.5 a 5). */
export const stars = (n: number) => '★'.repeat(Math.floor(n)) + (n % 1 ? '½' : '')

/* API del reproductor embebido de Spotify: se carga una vez, la primera vez que alguien toca una canción. */
type SpCtl = { play: () => void; destroy: () => void; addListener: (ev: string, fn: (e: { data: { isPaused: boolean } }) => void) => void }
type SpApi = { createController: (el: HTMLElement, o: object, cb: (c: SpCtl) => void) => void }
let spApi: Promise<SpApi> | null = null
const loadSp = () => spApi ||= new Promise<SpApi>((ok) => {
  ;(window as unknown as { onSpotifyIframeApiReady: (a: SpApi) => void }).onSpotifyIframeApiReady = ok
  const sc = document.createElement('script')
  sc.src = 'https://open.spotify.com/embed/iframe-api/v1'
  sc.async = true
  document.body.appendChild(sc)
})

/** Reproductor oficial de Spotify para una canción; empieza a sonar en cuanto carga. */
function Player({ id }: { id: string }) {
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const host = box.current!
    const el = document.createElement('div')
    host.appendChild(el)
    let ctl: SpCtl | null = null, dead = false
    loadSp().then((api) => {
      if (dead) return
      api.createController(el, { uri: `spotify:track:${id}`, height: 80, width: '100%', theme: 'dark' }, (c) => {
        if (dead) { c.destroy(); return }
        ctl = c
        c.addListener('ready', () => c.play())
        c.addListener('playback_update', (e) => { host.dataset.playing = e.data.isPaused ? '0' : '1' })
      })
    })
    return () => { dead = true; ctl?.destroy(); host.replaceChildren() }
  }, [id])
  return <div className="spl" ref={box} />
}

/** Lo último que escuché: tres canciones con portada. Al tocar una, se vuelve el reproductor de Spotify y suena. */
export function Songs({ tracks, n = 3, on = true }: { tracks: Track[]; n?: number; on?: boolean }) {
  const { L } = useShell()
  const [play, setPlay] = useState('')
  /* Al salir de la sección la música se detiene. */
  useEffect(() => { if (!on) setPlay('') }, [on])
  return (
    <>
      <h3 className={play ? 'sr' : 't'} style={{ fontSize: 15 }}>Spotify</h3>
      <ul className="mini trk">
        {tracks.slice(0, n).map((t) => (
          <li key={t.id}>
            {play === t.id && on ? <Player id={t.id} /> : (
              <button type="button" onClick={() => setPlay(t.id)} aria-label={`${L('Reproducir', 'Play')} ${t.name}, ${t.artist}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={t.img} alt="" loading="lazy" />
                <span><b>{t.name}</b>{t.artist}</span>
                <i aria-hidden="true" />
              </button>
            )}
          </li>
        ))}
        {!tracks.length && <li><span>{L('Lo último que escuché', 'What I played last')}</span></li>}
      </ul>
    </>
  )
}

/** Lo último que vi: tres películas con póster. Cada una abre su entrada en Letterboxd. */
export function Films({ films, n = 3 }: { films: Film[]; n?: number }) {
  const { L } = useShell()
  return (
    <>
      <h3 className="t" style={{ fontSize: 15 }}>{L('Películas', 'Films')}</h3>
      <ul className="mini film trk">
        {films.slice(0, n).map((m) => (
          <li key={m.url}>
            <a href={m.url} target="_blank" rel="noopener" aria-label={`${m.title}, ${L('en Letterboxd', 'on Letterboxd')}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {m.img && <img src={m.img} alt="" loading="lazy" />}
              <span><b>{m.title}</b>{m.year}{m.rating ? <i className="hl"> {stars(m.rating)}</i> : null}</span>
            </a>
          </li>
        ))}
        {!films.length && <li><span>{L('Lo último que vi', 'What I watched last')}</span></li>}
      </ul>
    </>
  )
}

/* Íconos de contacto: marcas rellenas, lo demás en línea. */
const ICONS: Record<string, React.ReactNode> = {
  cal: <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4M8 14h3M8 17h6" /></g>,
  mail: <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 8 8 6 8-6" /></g>,
  linkedin: <path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />,
  github: <path fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />,
  instagram: <g fill="none" stroke="currentColor" strokeWidth="1.9"><rect x="3" y="3" width="18" height="18" rx="5.5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" /></g>,
  x: <path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />,
}

/** "Hablemos": agenda, correo y redes, cada uno con su ícono. Los enlaces salen de content/site.ts. */
export function Contact({ id }: { id: string }) {
  const { L, f } = useShell()
  const items = ([
    ['cal', L('Agendar llamada', 'Book a call'), SITE.booking, true],
    ['mail', L('Correo', 'Email'), `mailto:${SITE.email}`, false],
    ['linkedin', 'LinkedIn', SITE.linkedin, false],
    ['github', 'GitHub', SITE.github, false],
    ['instagram', 'Instagram', SITE.instagram, false],
    ['x', 'X', SITE.x, false],
  ] as [string, string, string, boolean][]).filter(([, , u]) => u)
  return (
    <Piece id={id} fill="#0f1d18" crumb={L('Contacto', 'Contact')}>
      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: f(20, 14) }}>
        <T s={64} ms={40}>{L('Hablemos.', "Let's talk.")}</T>
        <S s={13} ms={11} style={{ margin: 0, maxWidth: '52ch' }}>
          {L('Cuéntame qué quieres automatizar o construir. Contesto el mismo día.', 'Tell me what you want to automate or build. I reply the same day.')}
        </S>
        <ul className="nets">
          {items.map(([k, label, url, main]) => (
            <li key={k}>
              <a className={main ? 'main' : ''} href={url} {...(url.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener me' })}>
                <svg viewBox="0 0 24 24" aria-hidden="true">{ICONS[k]}</svg>
                <span>{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Piece>
  )
}
