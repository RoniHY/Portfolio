'use client'

import { useEffect, useState } from 'react'
import { A, FEEDS } from '@/content/site'
import { PROJECTS } from '@/content/projects'
import { useShell } from '@/lib/shell'
import { Card, S, Section, T } from '../ui'
import { Clock, Contact, stars, useFeed, type Film, type Track } from '../shared'

/** Inicio: una card por sección, más lo personal. Cada card lleva a su sección. */
export default function Inicio() {
  const { L, f, sec } = useShell()
  const sp = FEEDS.spotify, lb = !!FEEDS.letterboxd
  const tracks = useFeed<Track>('spotify', sp && sec === 'inicio')
  const films = useFeed<Film>('letterboxd', lb && sec === 'inicio')
  /* Las capturas de los proyectos van pasando en la card grande. */
  const shots = PROJECTS.filter((p) => p.url)
  const [n, setN] = useState(0)
  useEffect(() => {
    if (sec !== 'inicio' || matchMedia('(prefers-reduced-motion:reduce)').matches) return
    const id = setInterval(() => setN((x) => (x + 1) % shots.length), 3200)
    return () => clearInterval(id)
  }, [sec, shots.length])
  /* Abajo a la izquierda hay dos lugares: los ocupan Spotify y Películas si están conectados; si no, los premios. */
  const wide = sp !== lb
  return (
    <Section id="inicio" title={L('Inicio', 'Home')}>
      <Card area="1/1/5/6" m={[2, 3]} go="portfolio">
        <div className="car" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {shots.map((p, i) => <img key={p.id} className={i === n ? 'on' : ''} src={`${A}w-${p.id}.webp`} alt="" loading="lazy" />)}
        </div>
        <span className="grad" />
        <div className="rel">
          <T s={46} ms={32}>Portfolio</T>
          <S s={12} ms={10.5}>{PROJECTS.length} {L('proyectos', 'projects')} · {shots[n].name}</S>
        </div>
      </Card>
      <Card area="1/6/3/10" m={[1, 2]} go="ai">
        <T s={19} ms={14}>AI Engineer/ Consultant</T>
        <S>{L(f('Agentes y automatización. 2 hackathons de IA ganados.', 'Agentes y automatización'), f('Agents and automation. 2 AI hackathons won.', 'Agents and automation'))}</S>
      </Card>
      <Card area="1/10/4/13" m={[1, 2]} go="about">
        <img className="me" src={`${A}me-cut.webp`} alt={L('Retrato de Pedro Gutiérrez', 'Portrait of Pedro Gutiérrez')} style={{ left: '50%', width: 'auto', height: '108%', maxWidth: 'none', transform: 'translateX(-50%)' }} />
        <div className="rel"><T s={17} ms={14}>About Me</T></div>
      </Card>
      <Card area="3/6/5/10" m={[1, 2]} go="founder">
        <T s={22} ms={16}>Founder</T>
        <S>Trafickads</S>
      </Card>
      <Card area="4/10/6/13" m={[1, 2]} go="resume">
        <T s={20} ms={16}>Resume</T>
        <S>{L('Desde 2022', 'Since 2022')}</S>
      </Card>
      {sp && (
        <Card area={wide ? '5/1/7/7' : '5/1/7/4'} m={wide ? [2, 2] : [1, 2]} go="about" then="spotify">
          <T s={15} ms={13}>Spotify</T>
          <ul className="mini">
            {tracks.slice(0, wide ? f(2, 1) : 1).map((t) => (
              <li key={t.url}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {t.img && <img src={t.img} alt="" loading="lazy" />}
                <span><b>{t.name}</b>{t.artist}</span>
              </li>
            ))}
            {!tracks.length && <li><span>{L('Lo último que escuché', 'What I played last')}</span></li>}
          </ul>
        </Card>
      )}
      {lb && (
        <Card area={wide ? '5/1/7/7' : '5/4/7/7'} m={wide ? [2, 2] : [1, 2]} go="about" then="movies">
          <T s={15} ms={13}>{L('Películas', 'Films')}</T>
          <ul className="mini film">
            {films.slice(0, wide ? f(2, 1) : 1).map((m) => (
              <li key={m.url}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {m.img && <img src={m.img} alt="" loading="lazy" />}
                <span><b>{m.title}</b>{m.year}{m.rating ? <i className="hl"> {stars(m.rating)}</i> : null}</span>
              </li>
            ))}
            {!films.length && <li><span>{L('Lo último que vi', 'What I watched last')}</span></li>}
          </ul>
        </Card>
      )}
      {!sp && !lb && (
        <Card area="5/1/7/7" m={[2, 2]} go="about" then="programas">
          <T s={17} ms={15}>{L('Premios y programas', 'Awards and programs')}</T>
          <S>{L('1.er lugar en Platanus Hack 26, ganador de track en Super Intelligence Hackathon y Demo Day de Future Founders Academy.', '1st place at Platanus Hack 26, track winner at Super Intelligence Hackathon and Demo Day at Future Founders Academy.')}</S>
        </Card>
      )}
      <Card area="5/7/7/10" m={null}>
        <Clock s={26} />
      </Card>
      <Card area="6/10/7/13" m={[2, 1]} kind="solid" open="contact">
        <T s={16}>{L('Hablemos', "Let's talk")}</T>
      </Card>
      <Contact id="contact" />
    </Section>
  )
}
