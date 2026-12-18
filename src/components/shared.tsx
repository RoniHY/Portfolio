'use client'

/* Piezas que usan varias secciones: el reloj con clima de Chihuahua y la pieza de contacto. */
import { useEffect, useState } from 'react'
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

/** "Hablemos": agenda, correo y redes. Los enlaces salen de content/site.ts. */
export function Contact({ id }: { id: string }) {
  const { L, f } = useShell()
  const nets: [string, string][] = [
    ['LinkedIn', SITE.linkedin],
    ['GitHub', SITE.github],
    ['Instagram', SITE.instagram],
    ['X', SITE.x],
  ].filter(([, u]) => u) as [string, string][]
  const ghost = { background: 'none', color: '#fff', border: '1px solid var(--ln)' }
  return (
    <Piece id={id} fill="#0f1d18" crumb={L('Contacto', 'Contact')}>
      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: f(20, 14) }}>
        <T s={64} ms={40}>{L('Hablemos.', "Let's talk.")}</T>
        <S s={13} ms={11} style={{ margin: 0, maxWidth: '52ch' }}>
          {L('Cuéntame qué quieres automatizar o construir. Contesto el mismo día.', 'Tell me what you want to automate or build. I reply the same day.')}
        </S>
        <ul style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <li><a className="btn" href={SITE.booking} target="_blank" rel="noopener">{L('Agendar llamada', 'Book a call')}</a></li>
          <li><a className="btn" style={ghost} href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
        </ul>
        <ul style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {nets.map(([n, u]) => (
            <li key={n}><a className="btn" style={ghost} href={u} target="_blank" rel="noopener me">{n}</a></li>
          ))}
        </ul>
      </div>
    </Piece>
  )
}
