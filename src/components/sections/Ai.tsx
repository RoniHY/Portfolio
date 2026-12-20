'use client'

import { useEffect, useState } from 'react'
import { A } from '@/content/site'
import { useShell } from '@/lib/shell'
import { Card, Cells, Chips, Piece, S, Section, Stats, T, Tile } from '../ui'

/* Fotos de clases y talleres. Para agregar una, súbela a public/assets y ponla aquí. */
const PHOTOS: { img: string; es: string; en: string }[] = [
  { img: 'g-class.jpg', es: 'Clase de Vibe Code', en: 'Vibe Code class' },
  { img: 'g-tec.jpg', es: 'Grupo de un taller', en: 'A workshop group' },
]

/* Corrida real de Papeleito (Super Intelligence Hackathon): es lo que escribe la terminal de la card de Agentes. */
const RUN: [string, string][] = [
  ['$ agente dictamen.pdf', '$ agent opinion.pdf'],
  ['› leyendo el expediente…', '› reading the file…'],
  ['› 17 de 17 alertas', '› 17 of 17 alerts'],
  ['› 0 datos inventados', '› 0 made-up facts'],
  ['✓ dictamen listo en 9 s', '✓ opinion ready in 9 s'],
]

/** Terminal que escribe la corrida letra por letra y vuelve a empezar. Con movimiento reducido se ve completa. */
function Term({ on }: { on: boolean }) {
  const { lang } = useShell()
  const lines = RUN.map((l) => l[lang === 'en' ? 1 : 0])
  const total = lines.join('\n').length
  const [n, setN] = useState(total)
  useEffect(() => {
    if (!on || matchMedia('(prefers-reduced-motion:reduce)').matches) { setN(total); return }
    let i = 0
    setN(0)
    /* Al terminar se queda unos segundos completa (los pasos de más) y reinicia. */
    const id = setInterval(() => { i = i > total + 80 ? 0 : i + 1; setN(Math.min(i, total)) }, 38)
    return () => clearInterval(id)
  }, [on, total])
  let left = n
  return (
    <pre className="term" aria-hidden="true">
      {lines.map((l, k) => {
        const shown = l.slice(0, Math.max(0, left))
        const cur = left >= 0 && left <= l.length && n < total
        left -= l.length + 1
        return <span key={k} className={k === lines.length - 1 ? 'ok' : ''}>{shown}{cur && <i />}{'\n'}</span>
      })}
    </pre>
  )
}

/** AI Engineer/Consultant: la promesa, cómo trabajo, agentes, consejos, clases y con quién he trabajado. */
export default function Ai() {
  const { L, f, sec, piece } = useShell()
  /* La lista se repite hasta tener al menos cuatro fotos, para que el carrusel siempre llene la pieza. */
  const list = Array.from({ length: Math.max(1, Math.ceil(4 / PHOTOS.length)) }, () => PHOTOS).flat()
  return (
    <Section id="ai" title="AI Engineer/Consultant">
      <Card area="1/1/3/7" m={[2, 2]}>
        <T s={24} ms={17}>{L('Llevo la automatización de tu empresa a la realidad', "I make your company's automation real")}</T>
        <Stats items={L<[string, string][]>(
          [['2', f('hackathons de IA ganados en 2026', 'hackathons de IA ganados')], ['6', f('grupos formados en IA', 'grupos formados')], ['MCP', f('servidor propio en producción', 'servidor propio')]],
          [['2', f('AI hackathons won in 2026', 'AI hackathons won')], ['6', f('cohorts trained in AI', 'cohorts trained')], ['MCP', f('own server in production', 'own server')]],
        )} />
      </Card>
      <Card area="3/1/5/7" m={[2, 2]} open="trabajo">
        <T s={18} ms={15}>{L('Cómo trabajo', 'How I work')}</T>
        <S s={12} ms={10.5}>{L('De una tarea que se repite a un agente que es tuyo, en cuatro pasos.', 'From a task that repeats to an agent you own, in four steps.')}</S>
        <S>{L('Ver los pasos', 'See the steps')} &rarr;</S>
      </Card>
      <Card area="5/1/7/4" m={[1, 2]} kind="dark" cls="top" open="agentes" label={L('Agentes: los que he hecho y con qué', 'Agents: the ones I have built, and with what')}>
        <Term on={sec === 'ai' && !piece} />
        <div style={{ marginTop: 'auto' }}>
          <T s={20} ms={16}>{L('Agentes', 'Agents')}</T>
          <S>{L('Ver los siete', 'See all seven')} &rarr;</S>
        </div>
      </Card>
      <Card area="5/4/7/7" m={[1, 2]} open="consejos">
        <T s={15}>{L(f('Consejos para automatizar', 'Consejos'), f('Automation tips', 'Tips'))}</T>
        <S>{L(f('Cuatro notas cortas', 'Para automatizar'), f('Four short notes', 'On automation'))} &rarr;</S>
      </Card>
      <Card area="1/7/5/13" m={[2, 2]} open="clases">
        <T s={20} ms={16}>{L('Clases y talleres', 'Classes and workshops')}</T>
        <S s={12} ms={10.5}>{L('Fotos de las clases y talleres que he dado.', 'Photos from the classes and workshops I have given.')}</S>
        <S>{L('Ver las fotos', 'See the photos')} &rarr;</S>
      </Card>
      <Card area="5/7/7/13" m={[2, 3]}>
        <T s={15} ms={13}>{L('Con quién he trabajado', 'Who I have worked with')}</T>
        <div className="lgrow sm">
          <Tile img="l-startup.png" alt="Startup Chihuahua" />
          <Tile img="l-cc.png" alt="Change and Code" />
          <Tile img="l-nmp.png" alt="">{f('Nacional Monte de Piedad', 'Monte de Piedad')}</Tile>
          <Tile img="l-somos.png" alt="Somos Unión A.C." />
          <Tile img="l-coppel.png" alt="Coppel Emprende" />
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
        <ol className="flow">
          {L<[string, string, string][]>(
            [
              ['Vemos qué se repite', 'Revisamos tu operación y elegimos una tarea que hoy se hace a mano y vale la pena automatizar.', 'Una tarea elegida y medida'],
              ['Lo montamos juntos', 'Lo instalo contigo, en tu equipo o en una Raspberry, para que veas cómo está armado.', 'El agente instalado'],
              ['Queda corriendo', 'El agente trabaja solo, con tus datos y tus cuentas.', 'Corre sin que lo cuides'],
              ['Es tuyo', 'Te lo quedas y lo usas por tu cuenta, sin depender de mí.', 'Documentado y a tu nombre'],
            ],
            [
              ['We find what repeats', 'We go through your operation and pick a task that is done by hand today and is worth automating.', 'One task, chosen and measured'],
              ['We set it up together', 'I install it with you, on your machine or on a Raspberry Pi, so you see how it is built.', 'The agent, installed'],
              ['It stays running', 'The agent works on its own, with your data and your accounts.', 'Runs without babysitting'],
              ['It is yours', 'You keep it and use it on your own, without depending on me.', 'Documented and in your name'],
            ],
          ).map(([t, d, out], i) => (
            <li key={t} style={{ ['--k' as string]: i }}>
              <b className="t" aria-hidden="true">{i + 1}</b>
              <T as="h4" s={18} ms={14}>{t}</T>
              <S s={12} ms={10}>{d}</S>
              <S s={11} ms={9.5} style={{ marginTop: 'auto', paddingTop: 8 }}><span className="hl" style={{ display: 'block' }}>{L('Te quedas con', 'You get')}</span>{out}</S>
            </li>
          ))}
        </ol>
      </Piece>

      {/* Agentes reales; las cifras salen del CV vigente. Sin nombres de clientes. */}
      <Piece id="agentes" fill="#0d1c2b">
        <T s={36} ms={22}>{L('Agentes', 'Agents')}</T>
        <S s={12.5} ms={10.5}>{L('Los que he hecho, qué lograron y con qué están armados', 'The ones I have built, what they achieved and what they run on')}</S>
        <ul className="cells tight" style={{ gridTemplateColumns: `repeat(${f(4, 2)},minmax(0,1fr))` }}>
          {L<[string, string, string, string][]>(
            [
              ['Papeleito', 'Lee el expediente de una empresa y arma el dictamen legal, con la fuente de cada dato.', '17 de 17 alertas, 0 datos inventados, 9 s', 'Ganó su track en hackathon'],
              ['Backfilm', 'Desglosa un guion de cine escena por escena y por departamento.', '8 guiones procesados', 'LangGraph, MongoDB, Azure'],
              ['Prospección', 'Busca empresas, las clasifica con un LLM y las carga al CRM.', '220 hoteles de 7 ciudades y unas 500 empresas', 'Firecrawl, LLM, CRM'],
              ['MCP de Trafickads', 'Un servidor MCP propio para operar la plataforma desde Claude: crear marcas y generar piezas.', 'En producción', 'MCP, Next.js, OpenAI'],
              ['Klai', 'Contesta preguntas sobre lo que ves en pantalla con una interfaz que se genera al momento.', '1.er lugar en New Interfaces', 'Platanus Hack 26'],
              ['Operación diaria', 'Resume agenda y correo cada mañana y da seguimiento a lo que quedó sin respuesta.', 'Todo en un solo resumen', 'Claude, Gmail, Calendar, CRM'],
              ['Reclutamiento', 'Hecho en Remotto: atiende por WhatsApp a quien responde a una vacante, filtra, pide el CV y lo lee.', 'Candidato listo para la llamada', 'WhatsApp, Claude'],
            ],
            [
              ['Papeleito', "Reads a company's file and drafts the legal opinion, with the source of every fact.", '17 of 17 alerts, 0 made-up facts, 9 s', 'Won its hackathon track'],
              ['Backfilm', 'Breaks a screenplay down scene by scene and by department.', '8 screenplays processed', 'LangGraph, MongoDB, Azure'],
              ['Prospecting', 'Finds companies, classifies them with an LLM and loads them into the CRM.', '220 hotels in 7 cities and about 500 companies', 'Firecrawl, LLM, CRM'],
              ['Trafickads MCP', 'An MCP server of its own to run the platform from Claude: create brands and generate pieces.', 'In production', 'MCP, Next.js, OpenAI'],
              ['Klai', 'Answers questions about what is on your screen with an interface generated on the spot.', '1st place in New Interfaces', 'Platanus Hack 26'],
              ['Daily operations', 'Sums up calendar and email every morning and follows up on what went unanswered.', 'Everything in one summary', 'Claude, Gmail, Calendar, CRM'],
              ['Recruiting', 'Built at Remotto: on WhatsApp, it answers people who reply to an opening, screens them, asks for the résumé and reads it.', 'Candidate ready for the call', 'WhatsApp, Claude'],
            ],
          ).map(([t, d, res, how]) => (
            <li className="cell" key={t}>
              <T as="h4" s={15} ms={12}>{t}</T>
              <S s={10.5} ms={9}>{d}</S>
              <S s={10.5} ms={9}><span className="hl">{res}</span></S>
              <S s={9.5} ms={8.5} style={{ opacity: 0.7 }}>{how}</S>
            </li>
          ))}
          {/* La octava celda cierra la rejilla con las herramientas. */}
          <li className="cell">
            <T as="h4" s={16} ms={13}>{L('Con qué los armo', 'What I build them with')}</T>
            <Chips glass items={['Claude Code', L('API de Claude', 'Claude API'), L('API de OpenAI', 'OpenAI API'), 'MCP', 'LangGraph', 'n8n', 'Raspberry Pi']} />
          </li>
        </ul>
      </Piece>

      <Piece id="consejos" fill="#0d1c2b">
        <T s={36} ms={22}>{L('Consejos para automatizar', 'Automation tips')}</T>
        <S s={12.5} ms={10.5}>{L('Cuatro notas cortas antes de empezar', 'Four short notes before you start')}</S>
        <Cells cols={2} mcols={1} items={L<[string, string][]>(
          [
            ['Empieza por lo que más se repite', 'La mejor primera automatización es la tarea que haces igual cada semana. Ahí se nota el ahorro desde el primer mes.'],
            ['Un agente, una tarea', 'Un agente que hace una sola cosa se puede revisar y corregir. Cuando hace de todo, nadie sabe dónde falló.'],
            ['Tus datos, en tus cuentas', 'Que corra con tus accesos y en tu equipo. Si cambias de proveedor, el trabajo se queda contigo.'],
            ['Mide antes y después', 'Anota cuánto tardas hoy en esa tarea. Con ese número sabrás si el agente valió la pena.'],
          ],
          [
            ['Start with what repeats the most', 'The best first automation is the task you do the same way every week. The savings show up in the first month.'],
            ['One agent, one task', 'An agent that does a single thing can be reviewed and fixed. When it does everything, nobody knows where it failed.'],
            ['Your data, in your accounts', 'Have it run with your access and on your machine. If you change providers, the work stays with you.'],
            ['Measure before and after', 'Write down how long that task takes you today. That number tells you whether the agent was worth it.'],
          ],
        )} />
      </Piece>
    </Section>
  )
}
