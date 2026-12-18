'use client'

import { A, SITE } from '@/content/site'
import { useShell } from '@/lib/shell'
import { Bg, Card, Cells, Piece, Rows, S, Section, Stats, T, Tile } from '../ui'

/** Founder: Trafickads. Video demo, cómo funciona, para quién es, pilotos y quién lo ha apoyado. */
export default function Founder() {
  const { L, f, mobile } = useShell()
  const pitch = L('Le das tu página o tu Instagram, aprende tu marca y te regresa anuncios listos.', 'Give it your site or your Instagram; it learns your brand and hands back ready-made ads.')
  return (
    <Section id="founder" title={L('Founder: Trafickads', 'Founder: Trafickads')}>
      <Card area="1/1/5/9" m={[2, 4]} kind="dark" open="video">
        {/* Portada: el logo de Trafickads, no el primer cuadro del video. */}
        <Bg img="demo-cover.jpg" o={1} />
        <span className="play" aria-hidden="true" style={{ background: 'var(--ink)', color: '#fff', top: '62%' }}>&#9654;</span>
        <div className="rel">
          <T s={24} ms={18}>{L('Demo de Trafickads', 'Trafickads demo')}</T>
          <S>{L(f('Al reproducirlo ocupa toda la pantalla', 'Toca para verlo grande'), f('It fills the whole screen when it plays', 'Tap to watch it large'))}</S>
        </div>
      </Card>
      <Card area="1/9/3/13" m={[2, 2]} open="traf">
        <T s={26} ms={20}>Trafickads</T>
        <S>{f(pitch, L('Aprende tu marca y te regresa anuncios listos.', 'It learns your brand and hands back ready-made ads.'))}</S>
        <S>{L('Cómo funciona', 'How it works')} &rarr;</S>
      </Card>
      <Card area="3/9/5/13" m={[1, 2]} open="paraquien">
        <T s={20} ms={13}>{L('Para quién es', 'Who it is for')}</T>
        <S>{L(f('Agencias de marketing, agencias de diseño y freelancers', 'Agencias y freelancers'), f('Marketing agencies, design agencies and freelancers', 'Agencies and freelancers'))}</S>
      </Card>
      <Card area="5/1/7/6" m={[1, 2]} open="pilotos">
        <T s={17} ms={13}>{L(f('Con quiénes hemos trabajado', 'Pilotos'), f('Who we have worked with', 'Pilots'))}</T>
        <S>{L(f('Los primeros pilotos de Trafickads', 'Los primeros'), f('The first Trafickads pilots', 'The first ones'))}</S>
      </Card>
      <Card area="5/6/7/10" m={[2, 1]}>
        <T s={15} style={mobile ? { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clipPath: 'inset(50%)' } : undefined}>{L('Quién lo ha apoyado', 'Who has backed it')}</T>
        <div className="lgrow sm" style={mobile ? { margin: 0 } : undefined}>
          <Tile img="l-escuelita.png" alt="Escuelita Maker" dark>{f('Escuelita Maker', '')}</Tile>
          <Tile img="l-startup.png" alt="Startup Chihuahua" />
          <Tile>{f('Future Founders Academy', 'FFA')}</Tile>
        </div>
      </Card>
      <Card area="5/10/7/13" m={[2, 1]} kind="solid" href={SITE.trafickads}>
        <T s={15} ms={14}>{L(f('Abrir trafickads.com', 'trafickads.com'), f('Open trafickads.com', 'trafickads.com'))}</T>
      </Card>

      <Piece id="video" fill="#000" crumb={L('Demo de Trafickads', 'Trafickads demo')}>
        <video src={`${A}trafickads-demo.mp4`} poster={`${A}demo-cover.jpg`} controls playsInline preload="none" aria-label={L('Demo de Trafickads', 'Trafickads demo')} />
      </Piece>

      <Piece id="traf" fill="#12281f" crumb="Trafickads">
        <div style={{ flex: 1, minHeight: 0, display: 'flex', gap: f(22, 10), flexDirection: f('row', 'column') }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <T s={40} ms={24}>{L('Cómo funciona', 'How it works')}</T>
            <S s={13} ms={10.5}>{pitch}</S>
            <Stats items={L<[string, string][]>(
              [['Demo Day', 'Future Founders Academy, Tec de Monterrey'], ['CENALTEC', 'reconocimiento en Escuelita Maker'], ['4', 'pilotos con marcas reales']],
              [['Demo Day', 'Future Founders Academy, Tec de Monterrey'], ['CENALTEC', 'recognition at Escuelita Maker'], ['4', 'pilots with real brands']],
            )} />
            <div style={{ margin: f('12px 0 14px', '6px 0 8px') }}>
              <Rows mark="#" items={L<[string, string][]>(
                [['Lee tu marca', 'Saca colores, tipografía, tono y productos de tu página o tu Instagram.'], ['Arma los posts', 'Genera posts, flyers y stories que se ven como tú.'], ['Cambias lo que quieras', 'Cada pieza se edita y se exporta a PSD por capas.'], ['Se maneja desde Claude', 'Tiene su propio servidor MCP.']],
                [['Reads your brand', 'Pulls colors, type, tone and products from your site or your Instagram.'], ['Builds the posts', 'Generates posts, flyers and stories that look like you.'], ['You change what you want', 'Every piece is editable and exports to a layered PSD.'], ['Runs from Claude', 'It has its own MCP server.']],
              )} />
            </div>
            <a className="btn" href={SITE.trafickads} target="_blank" rel="noopener">{L('Abrir trafickads.com', 'Open trafickads.com')}</a>
          </div>
          {!mobile && <img src={`${A}demo-poster.jpg`} alt={L('Anuncios hechos con Trafickads', 'Ads made with Trafickads')} loading="lazy" style={{ width: '40%', height: '100%', objectFit: 'cover', borderRadius: 14 }} />}
        </div>
      </Piece>

      <Piece id="paraquien" fill="#12281f" crumb="Trafickads">
        <T s={36} ms={22}>{L('Para quién es', 'Who it is for')}</T>
        <S s={12.5} ms={10.5}>{L('Para quien hace contenido de varias marcas a la vez', 'For people who make content for several brands at once')}</S>
        <Cells cols={3} mcols={1} items={L<[string, string][]>(
          [['Agencias de marketing', 'Sacan el contenido de varios clientes sin empezar de cero con cada uno.'], ['Agencias de diseño', 'Parten de piezas que ya traen la marca y las terminan en Photoshop, por capas.'], ['Freelancers', 'Entregan más piezas por cliente sin perder la identidad de cada marca.']],
          [['Marketing agencies', 'They produce content for several clients without starting from scratch on each one.'], ['Design agencies', 'They start from pieces already on brand and finish them in Photoshop, layer by layer.'], ['Freelancers', "They deliver more pieces per client without losing each brand's identity."]],
        )} />
      </Piece>

      <Piece id="pilotos" fill="#12281f" crumb="Trafickads">
        <T s={36} ms={20}>{L('Con quiénes hemos trabajado', 'Who we have worked with')}</T>
        <S s={12.5} ms={10.5}>{L('Los primeros pilotos de Trafickads', 'The first Trafickads pilots')}</S>
        <Cells cols={2} mcols={2} items={[
          [<Tile key="r" img="l-remotto.png" alt="Remotto" />, L('Startup. Piloto.', 'Startup. Pilot.')],
          [<Tile key="e" img="l-expertify.png" alt="Expertify" dark />, L('Agencia de Google Ads. Piloto con su equipo de diseño.', 'Google Ads agency. Pilot with its design team.')],
          [<T key="j" as="h4" s={22} ms={15}>{L('Consultoría de negocios', 'Business consulting')}</T>, L('Marketing y ventas. Piloto.', 'Marketing and sales. Pilot.')],
          [<T key="g" as="h4" s={22} ms={15}>{L('Cirugía plástica', 'Plastic surgery')}</T>, L('Piloto.', 'Pilot.')],
        ]} />
      </Piece>
    </Section>
  )
}
