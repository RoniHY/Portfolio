'use client'

import { A } from '@/content/site'
import { useShell } from '@/lib/shell'
import { Card, Cells, Piece, S, Section, T } from '../ui'
import { Clock } from '../shared'

/** About Me: foto, quién soy, Spotify, películas, programas y premios, anime y Chihuahua. */
export default function About() {
  const { L, f } = useShell()
  return (
    <Section id="about" title="About Me">
      <Card area="1/1/5/5" m={[1, 3]}>
        <img className="me" src={`${A}me-cut.webp`} alt={L('Retrato de Pedro Gutiérrez', 'Portrait of Pedro Gutiérrez')} style={{ left: '8%', width: '84%' }} loading="lazy" />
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
      <Card area="3/5/5/9" m={[1, 2]} open="spotify">
        <T s={20} ms={15}>Spotify</T>
        <S>{L(f('Lo último que escuché (ejemplo)', 'Lo último'), f('What I played last (sample)', 'Latest'))}</S>
      </Card>
      <Card area="5/5/7/9" m={[2, 1]} open="programas">
        <T s={15} ms={13}>{L(f('Programas, premios y charlas', 'Programas y premios'), f('Programs, awards and talks', 'Programs and awards'))}</T>
        <S>{f('Future Founders, Escuelita Maker, Platanus Hack', L('Y charlas', 'And talks'))}</S>
      </Card>
      <Card area="3/9/5/13" m={[1, 2]} open="movies">
        <T s={17} ms={13}>{L(f('Películas y series', 'Pelis y series'), f('Movies and shows', 'Movies, shows'))}</T>
        <S>{L(f('Lo último que vi (ejemplo)', 'Lo último'), f('What I watched last (sample)', 'Latest'))}</S>
      </Card>
      <Card area="5/9/7/13" m={[1, 2]}>
        <T s={16} ms={14}>{L(f('Anime favorito', 'Anime'), f('Favorite anime', 'Anime'))}</T>
        <S>{f('Tengen Toppa Gurren Lagann', 'Gurren Lagann')}</S>
      </Card>
      <Card area="5/1/7/5" m={[1, 2]}>
        <Clock s={30} ms={22} />
      </Card>

      {/* Datos de ejemplo hasta conectar la cuenta de Spotify. */}
      <Piece id="spotify" fill="#121212" crumb="Spotify">
        <T s={30} ms={22}>{L('Mi playlist', 'My playlist')}</T>
        <S>{L('Datos de ejemplo hasta conectar la cuenta', 'Sample data until the account is connected')}</S>
        <ul style={{ flex: 1, minHeight: 0, overflow: 'hidden', marginTop: 8 }}>
          {Array.from({ length: f(7, 8) }, (_, i) => (
            <li className="li" style={{ alignItems: 'center' }} key={i}>
              <i style={{ width: f(32, 26), height: f(32, 26), borderRadius: 6, background: '#2a2a2a', flex: 'none' }} />
              <span style={{ flex: 1 }}>{L('Canción', 'Track')} {i + 1}</span>
              <span style={{ opacity: 0.6 }}>{L('Artista', 'Artist')}</span>
            </li>
          ))}
        </ul>
      </Piece>

      {/* Datos de ejemplo hasta tener la lista real. */}
      <Piece id="movies" fill="#111214" crumb={L('Películas y series', 'Movies and shows')}>
        <T s={30} ms={22}>{L('Lo que he visto', 'What I have watched')}</T>
        <S>{L('Datos de ejemplo hasta tener la lista', 'Sample data until the list is in')}</S>
        <ul className="cells" style={{ gridTemplateColumns: `repeat(${f(5, 3)},minmax(0,1fr))`, gridTemplateRows: 'repeat(2,minmax(0,1fr))' }}>
          {Array.from({ length: f(10, 6) }, (_, i) => (
            <li key={i} style={{ display: 'flex', flexDirection: 'column', gap: 6, minHeight: 0 }}>
              <span style={{ flex: 1, minHeight: 0, borderRadius: 12, background: 'linear-gradient(160deg,#2a2d33,#1a1c20)', border: '1px solid rgba(255,255,255,.14)' }} />
              <span style={{ fontSize: 12 }}>{L('Título', 'Title')} {i + 1}</span>
            </li>
          ))}
        </ul>
      </Piece>

      <Piece id="programas" fill="#111214">
        <T s={34} ms={20}>{L('Programas, premios y charlas', 'Programs, awards and talks')}</T>
        <Cells cols={3} mcols={2} ts={16} mts={12.5} ss={11.5} mss={9.5} items={L<[string, string][]>(
          [
            ['Future Founders Academy', 'Batch 3, Tec de Monterrey, 2026. Trafickads quedó entre las 25 startups que avanzaron, de 52.'],
            ['Escuelita Maker', 'Startup Chihuahua. Batch 5 con Trafickads en 2026, con reconocimiento de CENALTEC, y 3.ª generación con Backfilm en 2025.'],
            ['Platanus Hack 26', 'Primer lugar en New Interfaces con Klai. Ciudad de México, 2026.'],
            ['Super Intelligence Hackathon', 'Papeleito ganó su track, en empate, y tuvo mención honorífica en la final. Chihuahua, 2026.'],
            ['Beca Orión', 'Beca de incubación del Parque Tecnológico Orión, del Tec de Monterrey. 25,000 USD en créditos de Google for Startups.'],
            ['Charlas', 'IA aplicada para arquitectos, Principios de marketing con IA en Chihuahua Tech Week, masterclass Innovación para mi oficio y mentor en Innovathon 2.0.'],
          ],
          [
            ['Future Founders Academy', 'Batch 3, Tec de Monterrey, 2026. Trafickads was among the 25 startups that advanced, out of 52.'],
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
