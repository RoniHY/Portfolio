'use client'

/* Piezas con las que se arman todas las secciones: Section, Card, T (título), S (texto), Tile (logo), Piece (lo que llena la tablet). */
import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { A, type Sec } from '@/content/site'
import { navLabel, useShell } from '@/lib/shell'

/** Una sección de la tablet. Todas viven en el HTML (para buscadores); solo la activa se ve. */
export function Section({ id, title, children }: { id: Sec; title: string; children: ReactNode }) {
  const { sec } = useShell()
  return (
    <section id={id} className={`scr ${id}`} hidden={sec !== id} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`} className="sr">{title}</h2>
      {children}
    </section>
  )
}

type CardProps = {
  /** Lugar en la rejilla de escritorio (12 columnas x 6 filas): "fila/col/fila/col". */
  area: string
  /** Columnas y filas que ocupa en celular; null la oculta ahí. */
  m: [number, number] | null
  kind?: '' | 'solid' | 'dark'
  cls?: string
  children: ReactNode
  /** Abre una pieza. */
  open?: string
  /** Va a otra sección (y opcionalmente abre una pieza allá). */
  go?: Sec
  then?: string
  href?: string
  download?: boolean
  onClick?: (el: HTMLElement) => void
  onHover?: () => void
  label?: string
}

/** Rectángulo redondeado de vidrio. Si lleva acción es un botón o enlace y se enciende en verde. */
export function Card({ area, m, kind = '', cls = '', children, open, go, then, href, download, onClick, onHover, label }: CardProps) {
  const sh = useShell()
  if (sh.mobile && !m) return null
  const style: CSSProperties = sh.mobile && m ? { gridColumn: `span ${m[0]}`, gridRow: `span ${m[1]}` } : { gridArea: area }
  const className = `c ${kind} ${cls}`
  /* Con una pieza abierta, las cards de atrás no reciben foco ni clics. */
  const off = (sh.piece ? { inert: '' } : {}) as object
  if (href) return <a className={className} style={style} href={href} aria-label={label} {...off} {...(download ? { download: true } : { target: '_blank', rel: 'noopener' })}>{children}</a>
  if (open || go || onClick) {
    const act = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (onClick) onClick(e.currentTarget)
      else if (go) sh.go(go, then)
      else if (open) sh.open(open, e.currentTarget)
    }
    return (
      <button type="button" className={className} style={style} onClick={act} aria-label={label} {...off}
        onPointerEnter={(e) => e.pointerType !== 'touch' && onHover?.()} onFocus={onHover} {...(go ? { 'data-quiet': '' } : {})}>
        {children}
      </button>
    )
  }
  return <div className={className} style={style} {...off}>{children}</div>
}

/** Título. `s` es el tamaño en escritorio y `ms` en celular. */
export function T({ as: Tag = 'h3', s = 20, ms, children, style }: { as?: 'h1' | 'h2' | 'h3' | 'h4' | 'b' | 'span'; s?: number; ms?: number; children: ReactNode; style?: CSSProperties }) {
  const { f } = useShell()
  return <Tag className="t" style={{ fontSize: Math.round(f(s, ms ?? s) * 1.12), ...style }}>{children}</Tag>
}

/** Texto de apoyo. */
export function S({ s = 10.5, ms, children, as: Tag = 'p', style }: { s?: number; ms?: number; children: ReactNode; as?: 'p' | 'span'; style?: CSSProperties }) {
  const { f } = useShell()
  return <Tag className="s" style={{ fontSize: Math.round(f(s, ms ?? s) * 1.22 * 2) / 2, ...style }}>{children}</Tag>
}

/** Logo sobre un cuadro blanco (u oscuro con `dark`). Sin imagen, muestra solo el texto. */
export function Tile({ img, alt = '', dark, children, style }: { img?: string; alt?: string; dark?: boolean; children?: ReactNode; style?: CSSProperties }) {
  return (
    <span className={`lgt ${dark ? 'dk' : ''}`} style={style}>
      {img && <img src={A + img} alt={alt} loading="lazy" />}
      {children}
    </span>
  )
}

/** Fondo con imagen y degradado para que el texto se lea encima. */
export const Bg = ({ img, o = 0.5, cls = '' }: { img: string; o?: number; cls?: string }) => (
  <>
    <img className={`bgi ${cls}`} src={A + img} alt="" style={{ opacity: o }} loading="lazy" />
    <span className="grad" />
  </>
)

/**
 * Una pieza que llena toda la tablet. Vive dentro de su sección, oculta, y se abre con open(id).
 * `fill` es el color de fondo; `light` cambia el texto a oscuro.
 */
export function Piece({ id, fill, fg, light, crumb, extra, children }: { id: string; fill: string; fg?: string; light?: boolean; crumb?: string; extra?: ReactNode; children: ReactNode }) {
  const { piece, phase, from, close, L, sec, lang } = useShell()
  const ref = useRef<HTMLElement>(null)
  const on = piece === id
  useEffect(() => {
    const v = ref.current?.querySelector('video')
    if (on) { v?.play().catch(() => {}); ref.current?.querySelector<HTMLElement>('.back button')?.focus({ preventScroll: true }) }
    else v?.pause()
  }, [on])
  const style = { '--fill': fill, '--fg': fg || (light ? '#1d1d1b' : '#fff'), clipPath: phase === 'on' ? 'inset(0 0 0 0 round 0px)' : from } as CSSProperties
  return (
    <article ref={ref} className={`det ${light ? 'light' : ''}`} hidden={!on} style={style}>
      <div className="back">
        <button type="button" onClick={close}>&larr; {L('Volver', 'Back')}</button>
        <span>{crumb ?? navLabel(sec, lang)}</span>
        {extra}
      </div>
      {children}
    </article>
  )
}

/** Cifras en fila: el número grande y debajo qué mide. */
export function Stats({ items, big }: { items: [string, string][]; big?: boolean }) {
  return (
    <ul className={`stats ${big ? 'big' : ''}`}>
      {items.map(([n, label]) => <li key={label}><b className="t">{n}</b><span>{label}</span></li>)}
    </ul>
  )
}

/** Etiquetas en fila. `glass` las deja transparentes, para piezas oscuras. */
export function Chips({ items, glass }: { items: string[]; glass?: boolean }) {
  return <div className={`chips ${glass ? 'gl2' : ''}`}>{items.map((x) => <span key={x}>{x}</span>)}</div>
}

/** Rejilla de celdas con título y texto, para las piezas. */
export function Cells({ items, cols, mcols, ts = 19, mts = 14, ss = 12, mss = 10 }: { items: [ReactNode, ReactNode][]; cols: number; mcols: number; ts?: number; mts?: number; ss?: number; mss?: number }) {
  const { f } = useShell()
  return (
    <ul className="cells" style={{ gridTemplateColumns: `repeat(${f(cols, mcols)},minmax(0,1fr))` }}>
      {items.map(([a, b], i) => (
        <li className="cell" key={i}>
          {typeof a === 'string' ? <T as="h4" s={ts} ms={mts}>{a}</T> : <div className="lgrow" style={{ margin: 0 }}>{a}</div>}
          <S s={ss} ms={mss}>{b}</S>
        </li>
      ))}
    </ul>
  )
}

/** Lista con viñeta de marca (+ o número). */
export function Rows({ items, mark = '+', sub }: { items: (string | [string, string])[]; mark?: '+' | '#'; sub?: boolean }) {
  return (
    <ul>
      {items.map((it, i) => (
        <li className="li" key={i}>
          <b aria-hidden="true">{mark === '#' ? i + 1 : '+'}</b>
          <span>{typeof it === 'string' ? it : <>{it[0]}<S as="span" s={sub ? 11 : 11} ms={9.5} style={{ marginTop: 2 }}>{it[1]}</S></>}</span>
        </li>
      ))}
    </ul>
  )
}
