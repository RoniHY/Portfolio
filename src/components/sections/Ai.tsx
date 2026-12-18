'use client'

import { A } from '@/content/site'
import { useShell } from '@/lib/shell'
import { Card, Cells, Piece, S, Section, T, Tile } from '../ui'

/* Fotos de clases y talleres. Para agregar una, súbela a public/assets y ponla aquí. */
const PHOTOS: { img: string; es: string; en: string }[] = [
  { img: 'g-class.jpg', es: 'Clase de Vibe Code', en: 'Vibe Code class' },
  { img: 'g-tec.jpg', es: 'Grupo de un taller', en: 'A workshop group' },
]

/** AI Engineer/Consultant: la promesa, cómo trabajo, agentes, consejos, clases y con quién he trabajado. */
export default function Ai() {
  const { L, f } = useShell()
  /* La lista se repite hasta tener al menos cuatro fotos, para que el carrusel siempre llene la pieza. */
  const list = Array.from({ length: Math.max(1, Math.ceil(4 / PHOTOS.length)) }, () => PHOTOS).flat()
  return (
    <Section id="ai" title="AI Engineer/Consultant">
      <Card area="1/1/3/7" m={[2, 2]}>
        <T s={24} ms={17}>{L('Llevo la automatización de tu empresa a la realidad', "I make your company's automation real")}</T>
      </Card>
      <Card area="3/1/5/7" m={[2, 2]} open="trabajo">
        <T s={18} ms={15}>{L('Cómo trabajo', 'How I work')}</T>
        <S s={12} ms={10.5}>{L('De una tarea que se repite a un agente que es tuyo, en cuatro pasos.', 'From a task that repeats to an agent you own, in four steps.')}</S>
        <S>{L('Ver los pasos', 'See the steps')} &rarr;</S>
      </Card>
      <Card area="5/1/7/4" m={[1, 2]} kind="solid" open="agentes">
        <T s={20} ms={16}>{L('Agentes', 'Agents')}</T>
        <S>{L(f('Los que he hecho y con qué', 'Los que he hecho'), f('The ones I have built, and with what', 'The ones I built'))}</S>
      </Card>
      <Card area="5/4/7/7" m={[1, 2]} open="consejos">
        <T s={15}>{L(f('Consejos para automatizar', 'Consejos'), f('Automation tips', 'Tips'))}</T>
        <S>{L(f('Notas cortas', 'Para automatizar'), f('Short notes', 'On automation'))}</S>
      </Card>
      <Card area="1/7/5/13" m={[2, 3]} open="clases">
        <T s={20} ms={16}>{L('Clases y talleres', 'Classes and workshops')}</T>
        <S s={12} ms={10.5}>{L('Fotos de las clases y talleres que he dado.', 'Photos from the classes and workshops I have given.')}</S>
        <S>{L('Ver las fotos', 'See the photos')} &rarr;</S>
      </Card>
      <Card area="5/7/7/13" m={[2, 2]}>
        <T s={15} ms={13}>{L('Con quién he trabajado', 'Who I have worked with')}</T>
        <div className="lgrow sm">
          <Tile img="l-startup.png" alt="Startup Chihuahua" />
          <Tile img="l-cc.png" alt="Change and Code" />
          <Tile img="l-nmp.png" alt="">{f('Nacional Monte de Piedad', 'Monte de Piedad')}</Tile>
        </div>
      </Card>

      {/* Las fotos bajan una tras otra, como lista. La segunda copia es solo para que el bucle no tenga corte. */}
      <Piece id="clases" fill="#0d1c2b">
        <div className="vwrap">
          <div>
            <T s={36} ms={22}>{L('Clases y talleres', 'Classes and workshops')}</T>
            <S s={12.5} ms={10.5}>{L('Fotos de las clases y talleres que he dado', 'Photos from the classes and workshops I have given')}</S>
          </div>
          <div className="vcar">
            <ul style={{ animationDuration: `${list.length * 9}s` }}>
              {[0, 1].flatMap((k) => list.map((p, i) => (
                <li key={`${k}-${i}`} aria-hidden={k === 1 || i >= PHOTOS.length ? true : undefined}>
                  <img src={A + p.img} alt={k === 0 && i < PHOTOS.length ? L(p.es, p.en) : ''} loading="lazy" />
                  <S s={11.5} ms={10}>{L(p.es, p.en)}</S>
                </li>
              )))}
            </ul>
          </div>
        </div>
      </Piece>

      {/* Borrador: Pedro va a corregir estos cuatro pasos. */}
      <Piece id="trabajo" fill="#0d1c2b">
        <T s={36} ms={22}>{L('Cómo trabajo', 'How I work')}</T>
        <S s={12.5} ms={10.5}>{L('De una tarea que se repite a un agente que es tuyo', 'From a task that repeats to an agent you own')}</S>
        <Cells cols={2} mcols={1} items={L<[string, string][]>(
          [['1. Vemos qué se repite', 'Revisamos tu operación y elegimos una tarea que hoy se hace a mano y vale la pena automatizar.'], ['2. Lo montamos juntos', 'Lo instalo contigo, en tu equipo o en una Raspberry, para que veas cómo está armado.'], ['3. Queda corriendo', 'El agente trabaja solo, con tus datos y tus cuentas.'], ['4. Es tuyo', 'Te lo quedas y lo usas por tu cuenta, sin depender de mí.']],
          [['1. We find what repeats', 'We go through your operation and pick a task that is done by hand today and is worth automating.'], ['2. We set it up together', 'I install it with you, on your machine or on a Raspberry Pi, so you see how it is built.'], ['3. It stays running', 'The agent works on its own, with your data and your accounts.'], ['4. It is yours', 'You keep it and use it on your own, without depending on me.']],
        )} />
      </Piece>

      {/* Pendiente: la lista real de agentes. */}
      <Piece id="agentes" fill="#0d1c2b">
        <T s={36} ms={22}>{L('Agentes', 'Agents')}</T>
        <S s={12.5} ms={10.5}>{L('Mi portafolio de agentes', 'My agent portfolio')}</S>
        <Cells cols={2} mcols={1} items={L<[string, string][]>(
          [['Agentes que he hecho', 'Cada uno con qué hace y para quién (lista pendiente)'], ['Herramientas', 'Claude, MCP, LangGraph, n8n, Raspberry Pi'], ['Con qué trabajo', 'Lo que uso a diario para armarlos'], ['Otras cosas que he usado', 'OpenAI, Cursor, Playwright']],
          [['Agents I have built', 'Each with what it does and for whom (list pending)'], ['Tools', 'Claude, MCP, LangGraph, n8n, Raspberry Pi'], ['What I work with', 'What I use every day to build them'], ['Other things I have used', 'OpenAI, Cursor, Playwright']],
        )} />
      </Piece>

      {/* Pendiente: los consejos reales. */}
      <Piece id="consejos" fill="#0d1c2b">
        <T s={36} ms={22}>{L('Consejos para automatizar', 'Automation tips')}</T>
        <S s={12.5} ms={10.5}>{L('Notas cortas, como un blog', 'Short notes, like a blog')}</S>
        <Cells cols={2} mcols={1} items={[1, 2, 3, 4].map((i) => [`${L('Consejo', 'Tip')} ${i}`, L('Texto de ejemplo, pendiente', 'Sample text, pending')] as [string, string])} />
      </Piece>
    </Section>
  )
}
