/* Las últimas películas del diario público de Letterboxd (feed RSS, sin llave). El usuario se pone en content/site.ts.
   La respuesta se guarda una hora en la CDN. */
import { FEEDS } from '@/content/site'

export const dynamic = 'force-dynamic'

const tag = (s: string, t: string) => (s.match(new RegExp(`<${t}>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</${t}>`)) || [])[1]?.trim() || ''
const plain = (s: string) => s.replace(/&amp;/g, '&').replace(/&#0?39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>')

export async function GET() {
  const out = (films: unknown[]) => Response.json({ films }, { headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' } })
  if (!/^[A-Za-z0-9_]+$/.test(FEEDS.letterboxd)) return out([])
  try {
    const xml = await fetch(`https://letterboxd.com/${FEEDS.letterboxd}/rss/`, { cache: 'no-store', headers: { 'User-Agent': 'Mozilla/5.0 (portfolio feed)' } }).then((r) => (r.ok ? r.text() : ''))
    const films = xml.split('<item>').slice(1)
      .map((it) => ({
        title: plain(tag(it, 'letterboxd:filmTitle')),
        year: tag(it, 'letterboxd:filmYear'),
        rating: Number(tag(it, 'letterboxd:memberRating')) || 0,
        img: (it.match(/<img src="([^"]+)"/) || [])[1] || '',
        url: tag(it, 'link'),
      }))
      /* Una película registrada dos veces en el diario sale una sola vez. */
      .filter((f, i, all) => f.title && all.findIndex((x) => x.title === f.title && x.year === f.year) === i)
      .slice(0, 10)
    return out(films)
  } catch {
    return out([])
  }
}
