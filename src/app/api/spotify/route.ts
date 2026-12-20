/* Lo último que escuchó Pedro en Spotify. Las llaves viven en variables de entorno (ver CLAUDE.md, "Spotify y Letterboxd");
   sin ellas responde una lista vacía. La respuesta se guarda 5 minutos en la CDN. */
export const dynamic = 'force-dynamic'

type Item = { track: { id: string; name: string; artists: { name: string }[]; album: { images: { url: string }[] }; external_urls: { spotify: string } } }

export async function GET() {
  const { SPOTIFY_CLIENT_ID: id, SPOTIFY_CLIENT_SECRET: secret, SPOTIFY_REFRESH_TOKEN: refresh } = process.env
  const out = (tracks: unknown[]) => Response.json({ tracks }, { headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=900' } })
  if (!id || !secret || !refresh) return out([])
  try {
    const tok = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: { Authorization: 'Basic ' + Buffer.from(`${id}:${secret}`).toString('base64'), 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: refresh }),
      cache: 'no-store',
    }).then((r) => r.json())
    if (!tok.access_token) return out([])
    const d = await fetch('https://api.spotify.com/v1/me/player/recently-played?limit=30', { headers: { Authorization: `Bearer ${tok.access_token}` }, cache: 'no-store' }).then((r) => r.json())
    const seen = new Set<string>()
    const tracks = ((d.items || []) as Item[])
      .filter((it) => it.track && !seen.has(it.track.id) && seen.add(it.track.id))
      .slice(0, 8)
      .map(({ track: t }) => ({ id: t.id, name: t.name, artist: t.artists.map((a) => a.name).join(', '), img: t.album.images.at(-1)?.url || '', url: t.external_urls.spotify }))
    return out(tracks)
  } catch {
    return out([])
  }
}
