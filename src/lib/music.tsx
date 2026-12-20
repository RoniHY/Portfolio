'use client'

/* Música: un solo reproductor de Spotify para todo el sitio. Vive fuera de las secciones,
   así la canción sigue sonando al cambiar de sección, y cualquier parte puede pausarla. */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'

export type Song = { id: string; name: string; artist: string; img: string; url: string }

type Music = {
  /** La canción cargada, o null si no se ha tocado ninguna. */
  song: Song | null
  playing: boolean
  /** Avance de 0 a 1. */
  pos: number
  /** Toca esa canción; si ya es la cargada, pausa o reanuda. */
  play: (s: Song) => void
  toggle: () => void
}

/* Lo que usamos de la API del reproductor embebido de Spotify. */
type Ctl = {
  play: () => void; togglePlay: () => void; loadUri: (uri: string) => void; destroy: () => void
  addListener: (ev: string, fn: (e: { data: { isPaused: boolean; isBuffering: boolean; duration: number; position: number } }) => void) => void
}
type Api = { createController: (el: HTMLElement, o: object, cb: (c: Ctl) => void) => void }

let api: Promise<Api> | null = null
/** La API se descarga hasta que alguien toca una canción. */
const load = () => api ||= new Promise<Api>((ok) => {
  ;(window as unknown as { onSpotifyIframeApiReady: (a: Api) => void }).onSpotifyIframeApiReady = ok
  const sc = document.createElement('script')
  sc.src = 'https://open.spotify.com/embed/iframe-api/v1'
  sc.async = true
  document.body.appendChild(sc)
})

const Ctx = createContext<Music | null>(null)
export const useMusic = () => {
  const c = useContext(Ctx)
  if (!c) throw new Error('useMusic fuera de MusicProvider')
  return c
}

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const host = useRef<HTMLDivElement>(null)
  const ctl = useRef<Ctl | null>(null)
  const making = useRef(false)
  const want = useRef('')
  const [song, setSong] = useState<Song | null>(null)
  const [playing, setPlaying] = useState(false)
  const [pos, setPos] = useState(0)

  const toggle = useCallback(() => ctl.current?.togglePlay(), [])

  const play = useCallback((s: Song) => {
    if (want.current === s.id && ctl.current) { ctl.current.togglePlay(); return }
    want.current = s.id
    setSong(s)
    setPos(0)
    const uri = `spotify:track:${s.id}`
    if (ctl.current) { ctl.current.loadUri(uri); ctl.current.play(); return }
    if (making.current) return
    making.current = true
    load().then((a) => {
      const el = document.createElement('div')
      host.current!.appendChild(el)
      a.createController(el, { uri: `spotify:track:${want.current}`, width: 300, height: 80 }, (c) => {
        ctl.current = c
        c.addListener('ready', () => c.play())
        c.addListener('playback_update', ({ data }) => {
          setPlaying(!data.isPaused)
          setPos(data.duration ? Math.min(1, data.position / data.duration) : 0)
        })
        /* Si mientras cargaba se eligió otra canción, se pone esa. */
        if (want.current !== s.id) { c.loadUri(`spotify:track:${want.current}`); c.play() }
      })
    })
  }, [])

  useEffect(() => () => ctl.current?.destroy(), [])

  const value = useMemo(() => ({ song, playing, pos, play, toggle }), [song, playing, pos, play, toggle])
  return (
    <Ctx.Provider value={value}>
      {children}
      {/* El reproductor de Spotify, fuera de la vista: solo se usa su sonido. */}
      <div ref={host} className="sphost" aria-hidden="true" />
    </Ctx.Provider>
  )
}
