'use client'

import { useState } from 'react'
import { SITE } from '@/content/site'
import { JOBS, pick, type Job } from '@/content/jobs'
import { useShell } from '@/lib/shell'
import { Card, Chips, Piece, Rows, S, Section, Stats, T, Tile } from '../ui'
import { Contact } from '../shared'

/* Lugar de cada puesto en la rejilla de escritorio: dos columnas de cuatro; el octavo lugar es "Ver más". */
const AT = ['1/1/2/5', '2/1/3/5', '3/1/4/5', '4/1/5/5', '1/5/2/9', '2/5/3/9', '3/5/4/9']

/** Resume: puestos, panel con logo y descripción, habilidades, CV y contacto. Los puestos salen de content/jobs.ts. */
export default function Resume() {
  const { L, f, lang, open } = useShell()
  const [sel, setSel] = useState(JOBS[0].id)
  const cur = JOBS.find((j) => j.id === sel)!
  const hover = typeof window !== 'undefined' && matchMedia('(hover:hover)').matches
  const name = (j: Job) => pick(j.n, lang)

  /** Logo del puesto; mientras no haya logo, su nombre sobre el color de la marca. */
  const Logo = ({ j, still }: { j: Job; still?: boolean }) => {
    const st = still ? { position: 'static' as const, alignSelf: 'flex-start', marginBottom: f(16, 10) } : undefined
    return j.lg
      ? <Tile img={j.lg} alt={name(j)} style={st} />
      : <Tile style={{ background: j.bg, color: j.fg, borderColor: 'rgba(255,255,255,.4)', ...st }}><b className="t" style={{ fontSize: 22, color: j.ac }}>{pick(j.sn, lang)}</b></Tile>
  }

  return (
    <Section id="resume" title="Resume">
      {JOBS.map((j, i) => (
        <Card key={j.id} area={AT[i]} m={[1, 1]} cls={`jb ${j.id === sel ? 'on' : ''}`} onHover={() => setSel(j.id)}
          onClick={(el) => { if (hover || sel === j.id) { setSel(j.id); open('job', el) } else setSel(j.id) }}>
          <T s={name(j).length > 20 ? 16 : 19} ms={15}>{f(name(j), pick(j.sn, lang))}</T>
        </Card>
      ))}
      <Card area="4/5/5/9" m={[1, 1]} cls="jb" open="mas">
        <T s={15}>{L('Ver más', 'See more')} +</T>
      </Card>
      <Card area="1/9/5/13" m={[2, 3]} open="job">
        <Logo j={cur} />
        <T s={pick(cur.ro, lang).length > 24 ? 17 : 21} ms={15}>{pick(cur.ro, lang)}</T>
        <S s={11.5} ms={10}>{name(cur)} &middot; {pick(cur.w, lang)} &middot; {pick(cur.t, lang)}</S>
        {cur.k && <Stats items={[pick(cur.k, lang)]} />}
        {f(<ul className="pts">{pick(cur.li, lang).slice(0, 2).map((x) => <li key={x}>{x}</li>)}</ul>, null)}
        <S s={11} ms={10}>{L('Ver todo lo que hice', 'See everything I did')} &rarr;</S>
      </Card>
      <Card area="5/9/6/13" m={[1, 1]} kind="solid" href={SITE.cv[lang]} download>
        <T s={14}>{L('Descargar CV', 'Download CV')}</T>
      </Card>
      <Card area="6/9/7/13" m={[1, 1]} kind="solid" open="contact-resume">
        <T s={14}>{L('Contáctame', 'Contact me')}</T>
      </Card>
      <Card area="5/1/7/9" m={[2, 2]} open="skills">
        {f(<Stats items={[L<[string, string]>(['Desde 2022', 'en marketing, producto y desarrollo'], ['Since 2022', 'in marketing, product and development']), L<[string, string]>(['7', 'puestos y proyectos propios'], ['7', 'roles and own ventures'])]} />, null)}
        <T s={16}>{L('Habilidades y estudios', 'Skills and education')}</T>
        <S>
          {L(
            f('React, Next.js, Node, MongoDB, Claude, MCP, LangGraph. Innovación de Negocios y Mercadotecnia, UTCH.', 'React, Next.js, Node, Claude, MCP.'),
            f('React, Next.js, Node, MongoDB, Claude, MCP, LangGraph. B.A. in Business Innovation and Marketing, UTCH.', 'React, Next.js, Node, Claude, MCP.'),
          )}
        </S>
      </Card>

      {/* El puesto elegido, con los colores de su marca. */}
      <Piece id="job" fill={cur.bg} fg={cur.fg} light={['#ffffff', '#e9e7e2'].includes(cur.bg)}>
        <div className="jobp" style={{ ['--ac' as string]: cur.ac }}>
          <div>
            <Logo j={cur} still />
            <span style={{ width: f(56, 40), height: 6, borderRadius: 9, background: cur.ac, marginBottom: f(12, 8), flex: 'none' }} />
            <T s={40} ms={26}>{name(cur)}</T>
            <T as="h4" s={17} ms={13} style={{ marginTop: 6 }}>{pick(cur.ro, lang)}</T>
            <S s={12} ms={10.5}>{pick(cur.w, lang)} &middot; {pick(cur.t, lang)}</S>
            <S s={12.5} ms={10.5} style={{ marginTop: f(12, 8) }}>{pick(cur.p, lang)}</S>
            {cur.k && <Stats big items={[pick(cur.k, lang)]} />}
          </div>
          <div>
            <T as="h4" s={12} ms={11} style={{ fontWeight: 400, opacity: 0.7, letterSpacing: 0 }}>{L('Lo que hice ahí', 'What I did there')}</T>
            <Rows items={pick(cur.li, lang)} />
          </div>
        </div>
      </Piece>

      <Piece id="mas" fill="#111214">
        <T s={34} ms={20}>{L('Trayectoria completa', 'Full work history')}</T>
        <div style={{ flex: 1, minHeight: 0, overflow: 'auto', scrollbarWidth: 'thin', marginTop: f(10, 6) }}>
          {/* Todos los puestos con lo que se hizo en cada uno: también es lo que leen los buscadores. */}
          <Rows items={JOBS.map((j) => [name(j), `${pick(j.r, lang)} ${pick(j.p, lang)} ${pick(j.li, lang).join('. ')}.`] as [string, string])} />
        </div>
        <p className="note">{L('Aquí se irán sumando los puestos nuevos.', 'New roles will be added here.')}</p>
      </Piece>

      <Piece id="skills" fill="#111214">
        <T s={34} ms={20}>{L('Habilidades y estudios', 'Skills and education')}</T>
        <ul className="cells tight" style={{ gridTemplateColumns: `repeat(${f(4, 2)},minmax(0,1fr))` }}>
          {L<[string, string, boolean?][]>(
            [['Interfaz', 'React, Next.js, JavaScript, Tailwind, Figma', true], ['Datos y back end', 'Node, MongoDB, Supabase, Stripe, Vercel', true], ['IA y agentes', 'Claude Code, API de Claude, OpenAI, MCP, LangGraph, n8n, Playwright', true], ['Trabajo en equipo', 'Git, GitHub, Vitest, Linear', true], ['Estudios', 'Lic. en Innovación de Negocios y Mercadotecnia, UTCH, modalidad bilingüe, 2024. TSU en Desarrollo de Negocios, UTCH, promedio 10.0. Inglés B2 certificado (iTEP, 2023).'], ['Certificados', 'Full Stack · CENALTEC 2026, Full Stack · Change and Code 2025, Campañas digitales · Platzi 2026, Modelos de negocio · Platzi 2026, UI/UX · Change and Code 2024, SCRUM · Change and Code 2024, Escuelita Maker 2025, Fotografía · UTCH 2023', true]],
            [['Interface', 'React, Next.js, JavaScript, Tailwind, Figma', true], ['Data and back end', 'Node, MongoDB, Supabase, Stripe, Vercel', true], ['AI and agents', 'Claude Code, Claude API, OpenAI, MCP, LangGraph, n8n, Playwright', true], ['Teamwork', 'Git, GitHub, Vitest, Linear', true], ['Education', 'B.A. in Business Innovation and Marketing, UTCH, bilingual track, 2024. Associate degree in Business Development, UTCH, GPA 10.0. Certified B2 English (iTEP, 2023).'], ['Certificates', 'Full Stack · CENALTEC 2026, Full Stack · Change and Code 2025, Digital campaigns · Platzi 2026, Business models · Platzi 2026, UI/UX · Change and Code 2024, SCRUM · Change and Code 2024, Escuelita Maker 2025, Photography · UTCH 2023', true]],
          ).map(([t, d, chips], i) => (
            <li className="cell" key={t} style={i > 3 ? { gridColumn: f('span 2', undefined) } : undefined}>
              <T as="h4" s={17} ms={13}>{t}</T>
              {chips ? <Chips glass items={d.split(', ')} /> : <S s={11.5} ms={9.5}>{d}</S>}
            </li>
          ))}
        </ul>
      </Piece>

      <Contact id="contact-resume" />
    </Section>
  )
}
