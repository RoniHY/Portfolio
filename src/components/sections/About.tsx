'use client'

import { A, FEEDS } from '@/content/site'
import { useState } from 'react'
import { useShell } from '@/lib/shell'
import { Card, Cells, Piece, S, Section, T } from '../ui'
import { Clock, stars, useFeed, type Film, type Track } from '../shared'

/** About Me: foto, quién soy, programas y premios, Spotify, películas y Chihuahua. */
export default function About() {
  const { L, f, sec, piece } = useShell()
  /* La canción que suena en la pieza de Spotify; sin elegir, la más reciente. */
  const [play, setPlay] = useState('')
  /* Spotify y Letterboxd se prenden en content/site.ts (FEEDS). Apagados, su card no existe y la de abajo crece. */
  const sp = FEEDS.spotify, lb = !!FEEDS.letterboxd
  const tracks = useFeed<Track>('spotify', sp && sec === 'about')
  const films = useFeed<Film>('letterboxd', lb && sec === 'about')
  const now = tracks.find((t) => t.id === play) || tracks[0]
  return (
    <Section id="about" title="About Me">
      <Card area="1/1/5/5" m={[1, 3]}>
        <img className="me" src={`${A}me-cut.webp`} alt={L('Retrato de Pedro Gutiérrez', 'Portrait of Pedro Gutiérrez')} style={f({ left: '50%', width: 'auto', height: '106%', maxWidth: 'none', transform: 'translateX(-50%)' }, { left: '50%', width: 'auto', height: '108%', maxWidth: 'none', transform: 'translateX(-50%)' })} loading="lazy" />
      </Card>
      <Card area="1/5/3/13" m={[1, 3]}>
        <T s={34} ms={24}>{L('Soy Pedro.', "I'm Pedro.")}</T>
        <S s={12} ms={10.5}>
          {L(
            f('Vendo, enseño, programo e invento. Desde Chihuahua. Vengo de marketing y producto, así que sé para quién construyo.', 'Vendo, enseño, programo e invento. Desde Chihuahua.'),
            f('I sell, teach, code and invent. From Chihuahua. I come from marketing and product, so I know who I build for.', 'I sell, teach, code and invent. From Chihuahua.'),
          )}
        </S>
      </Card>
      <Card area="3/5/7/9" m={[1, 3]} open="programas">
        <ul className="wins">
          {L<[string, string][]>(
            [['1.er lugar', 'Platanus Hack 26'], ['Ganador de track', 'Super Intelligence Hackathon'], ['Demo Day', 'Future Founders Academy']],
            [['1st place', 'Platanus Hack 26'], ['Track winner', 'Super Intelligence Hackathon'], ['Demo Day', 'Future Founders Academy']],
          ).map(([a, b]) => <li key={b}><b className="hl">{a}</b><span>{b}</span></li>)}
        </ul>
        <T s={15} ms={13}>{L(f('Programas, premios y charlas', 'Programas y premios'), f('Programs, awards and talks', 'Programs and awards'))}</T>
        <S>{L('Ver todos', 'See all')} &rarr;</S>
      </Card>
      {/* Columna derecha: Spotify arriba y películas abajo, como lista corta con portada chica. Si falta uno, el otro ocupa todo. */}
      {(sp || lb) && (
        <Card area="3/9/5/13" m={[1, 2]} cls="top emb2">
          <h3 className="sr">Spotify</h3>
          {/* El reproductor oficial de Spotify va en la card: se le da play ahí mismo. Las filas de abajo cambian la canción. */}
          {now && sec === 'about' && !piece && (
            <iframe key={now.id} title={`${now.name}, ${now.artist}`} src={`https://open.spotify.com/embed/track/${now.id}?theme=0`}
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" />
          )}
          <ul className="mini trk">
            {tracks.filter((t) => t.id !== now?.id).slice(0, f(2, 1)).map((t) => (
              <li key={t.id}>
                <button type="button" onClick={() => setPlay(t.id)} aria-label={`${L('Poner', 'Load')} ${t.name}, ${t.artist}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={t.img} alt="" loading="lazy" />
                  <span><b>{t.name}</b>{t.artist}</span>
                  <i aria-hidden="true" />
                </button>
              </li>
            ))}
            {!tracks.length && <li><span>{sp ? 'Spotify' : L('Pronto: lo último que escuché', 'Soon: what I played last')}</span></li>}
          </ul>
        </Card>
      )}
      {lb && (
        <Card area="5/9/7/13" m={[1, 2]} cls="top" open="movies">
          <T s={15} ms={13}>{L('Películas', 'Films')}</T>
          <ul className="mini film">
            {films.slice(0, f(3, 2)).map((m) => (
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
      <Card area="5/1/7/5" m={[1, 2]}>
        <Clock s={30} ms={22} />
      </Card>

      {sp && (
        <Piece id="spotify" fill="#121212" crumb="Spotify"
          extra={now && <a href={now.url} target="_blank" rel="noopener">{L('Abrir en Spotify', 'Open in Spotify')}</a>}>
          <T s={30} ms={22}>{L('Lo último que escuché', 'What I played last')}</T>
          <div className="spot">
            <ul className="mini trk">
              {tracks.slice(0, 8).map((t) => (
                <li key={t.id}>
                  <button type="button" aria-pressed={now?.id === t.id} onClick={() => setPlay(t.id)} aria-label={`${L('Reproducir', 'Play')} ${t.name}, ${t.artist}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={t.img} alt="" loading="lazy" />
                    <span><b>{t.name}</b>{t.artist}</span>
                    <i aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
            {/* Reproductor oficial de Spotify; solo se carga con la pieza abierta. */}
            {piece === 'spotify' && now && (
              <iframe key={now.id} title={`${now.name}, ${now.artist}`} src={`https://open.spotify.com/embed/track/${now.id}?theme=0`}
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" />
            )}
          </div>
        </Piece>
      )}

      {lb && (
        <Piece id="movies" fill="#111214" crumb="Letterboxd"
          extra={<a href={`https://letterboxd.com/${FEEDS.letterboxd}/`} target="_blank" rel="noopener">{L('Mi perfil', 'My profile')}</a>}>
          <T s={30} ms={22}>{L('Lo último que vi', 'What I watched last')}</T>
          <ul className="cells" style={{ gridTemplateColumns: `repeat(${f(5, 3)},minmax(0,1fr))`, gridTemplateRows: 'repeat(2,minmax(0,1fr))' }}>
            {films.slice(0, f(10, 6)).map((m) => (
              <li key={m.url} style={{ display: 'flex', flexDirection: 'column', gap: 6, minHeight: 0 }}>
                <a href={m.url} target="_blank" rel="noopener" style={{ flex: 1, minHeight: 0, borderRadius: 12, overflow: 'hidden', border: '1px solid rgba(255,255,255,.14)', background: '#1a1c20' }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {m.img && <img src={m.img} alt="" loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />}
                </a>
                <span style={{ fontSize: 12, lineHeight: 1.2 }}>{m.title} <span className="hl">{stars(m.rating)}</span></span>
              </li>
            ))}
          </ul>
        </Piece>
      )}

      <Piece id="programas" fill="#111214">
        <T s={34} ms={20}>{L('Programas, premios y charlas', 'Programs, awards and talks')}</T>
        <Cells cols={3} mcols={2} ts={16} mts={12.5} ss={11.5} mss={9.5} items={L<[string, string][]>(
          [
            ['Future Founders Academy', 'Batch 3, Tec de Monterrey, 2026. Trafickads fue una de las 11 startups seleccionadas para el Demo Day.'],
            ['Escuelita Maker', 'Startup Chihuahua. Batch 5 con Trafickads en 2026, con reconocimiento de CENALTEC, y 3.ª generación con Backfilm en 2025.'],
            ['Platanus Hack 26', 'Primer lugar en New Interfaces con Klai. Ciudad de México, 2026.'],
            ['Super Intelligence Hackathon', 'Papeleito ganó su track, en empate, y tuvo mención honorífica en la final. Chihuahua, 2026.'],
            ['Beca Orión', 'Beca de incubación del Parque Tecnológico Orión, del Tec de Monterrey. 25,000 USD en créditos de Google for Startups.'],
            ['Charlas', 'IA aplicada para arquitectos, Principios de marketing con IA en Chihuahua Tech Week, masterclass Innovación para mi oficio y mentor en Innovathon 2.0.'],
          ],
          [
            ['Future Founders Academy', 'Batch 3, Tec de Monterrey, 2026. Trafickads was one of the 11 startups selected for Demo Day.'],
            ['Escuelita Maker', 'Startup Chihuahua. Batch 5 with Trafickads in 2026, with a CENALTEC recognition, and 3rd generation with Backfilm in 2025.'],
            ['Platanus Hack 26', 'First place in New Interfaces with Klai. Mexico City, 2026.'],
            ['Super Intelligence Hackathon', 'Papeleito won its track, in a tie, and got an honorable mention in the final. Chihuahua, 2026.'],
            ['Orión grant', "Incubation grant from Tec de Monterrey's Orión Technology Park. 25,000 USD in Google for Startups credits."],
            ['Talks', 'Applied AI for architects, Marketing principles with AI at Chihuahua Tech Week, the masterclass Innovation for my trade, and mentor at Innovathon 2.0.'],
          ],
        )} />
      </Piece>
    </Section>
  )
}
