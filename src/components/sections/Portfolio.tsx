'use client'

import { useEffect, useRef, useState } from 'react'
import { A } from '@/content/site'
import { PROJECTS, tx } from '@/content/projects'
import { useShell } from '@/lib/shell'
import { Card, Chips, Piece, Section, T } from '../ui'

/**
 * Portfolio: lista a la izquierda; a la derecha, el proyecto elegido con una captura corta
 * y qué es, qué hice y con qué está hecho. Al hacer clic se abre el sitio dentro de la tablet.
 * Los proyectos salen de content/projects.ts.
 */
export default function Portfolio() {
  const { L, lang, open, piece, mobile, zoom } = useShell()
  const [sel, setSel] = useState(PROJECTS[0].id)
  const vp = useRef<HTMLDivElement>(null)
  const cur = PROJECTS.find((p) => p.id === sel)!
  const hover = typeof window !== 'undefined' && matchMedia('(hover:hover)').matches

  /* La captura recorre solo las primeras pantallas: el alto visible le dice cuánto bajar. */
  useEffect(() => {
    const el = vp.current?.querySelector<HTMLElement>('.vp')
    if (el) el.style.setProperty('--vh', el.clientHeight + 'px')
  }, [sel, mobile, zoom])

  /* El sitio se abre dentro de la tablet; si no deja incrustarse, se muestra su captura completa, que se recorre igual. */
  const show = (_p: (typeof PROJECTS)[number], el: HTMLElement) => open('live', el)

  /* Con mouse, pasar el cursor ya eligió y el clic abre; en pantalla táctil el primer toque elige y el segundo abre. */
  const pick = (id: string, el: HTMLElement) => {
    const p = PROJECTS.find((x) => x.id === id)!
    if ((hover || sel === id) && p.url) { setSel(id); show(p, el) } else setSel(id)
  }

  return (
    <Section id="portfolio" title="Portfolio">
      <Card area="1/1/7/5" m={[2, 4]} cls="top">
        <T s={22} ms={16}>{L('Proyectos', 'Projects')}</T>
        <ul className="pjs">
          {PROJECTS.map((p) => (
            <li key={p.id} style={{ display: 'contents' }}>
              <button type="button" aria-pressed={p.id === sel} onClick={(e) => pick(p.id, e.currentTarget)}
                onPointerEnter={(e) => e.pointerType !== 'touch' && setSel(p.id)} onFocus={() => setSel(p.id)}>{p.name}{p.award && <i className="aw" title={tx(p.award, lang)} />}</button>
            </li>
          ))}
        </ul>
      </Card>
      <Card area="1/5/7/13" m={[2, 5]}>
        <div className="emb" ref={vp}>
          {PROJECTS.map((p) => (
            <article key={p.id} hidden={p.id !== sel} style={{ display: p.id === sel ? 'contents' : undefined }}>
              {p.url ? (
                <>
                  <div className="url">
                    <i /><i /><span>{p.url}</span>
                    <a href={`https://${p.url}`} target="_blank" rel="noopener">{L('Abrir', 'Open')}</a>
                  </div>
                  <button type="button" className="vp" onClick={(e) => show(p, e.currentTarget)} data-cta={L('Verlo dentro de la tablet', 'See it inside the tablet')}
                    aria-label={`${L('Ver', 'See')} ${p.name} ${L('dentro de la tablet', 'inside the tablet')}`}>
                    <img src={`${A}w-${p.id}.webp`} alt={`${L('Captura del sitio de', 'Screenshot of the site of')} ${p.name}`} loading="lazy" />
                  </button>
                </>
              ) : (
                <div className="vp" style={{ background: '#10231c', color: '#fff', display: 'grid', placeItems: 'center' }} aria-hidden="true">
                  <T as="span" s={54} ms={36}>{p.name}</T>
                </div>
              )}
              <div className="ds">
                <T s={20} ms={15}>{p.name}</T>
                {p.award && <span className="badge">{tx(p.award, lang)}</span>}
                <p><i>{L('Qué es', 'What it is')}</i>{tx(p.what, lang)}</p>
                <p><i>{L('Qué hice', 'What I did')}</i>{tx(p.did, lang)}</p>
                {typeof p.stack === 'string'
                  ? <div><p><i>{L('Con qué está hecho', 'Built with')}</i></p><Chips glass items={p.stack.split(', ')} /></div>
                  : <p><i>{L('Con qué está hecho', 'Built with')}</i>{tx(p.stack, lang)}</p>}
              </div>
            </article>
          ))}
        </div>
      </Card>

      {/* El sitio en vivo; solo se carga cuando se abre. */}
      <Piece id="live" fill="#fff" light crumb={cur.url}
        extra={<a href={`https://${cur.url}`} target="_blank" rel="noopener">{L('Abrir en otra pestaña', 'Open in a new tab')}</a>}>
        {cur.ext ? (
          <div className="live">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {piece === 'live' && <img src={`${A}w-${cur.id}-full.webp`} alt={`${L('Página completa de', 'Full page of')} ${cur.name}`} />}
          </div>
        ) : (
          <div className="live fr">
            {piece === 'live' && <iframe src={`https://${cur.url}`} title={cur.name} loading="lazy" referrerPolicy="no-referrer" />}
          </div>
        )}
      </Piece>
    </Section>
  )
}
