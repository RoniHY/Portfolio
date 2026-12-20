/* Saca el refresh token de Spotify, una sola vez. Uso:
     node scripts/spotify-token.mjs <client_id> <client_secret>
   Antes, en la app de developer.spotify.com agrega este Redirect URI: http://127.0.0.1:8888/callback
   Se abre el navegador solo; autoriza, y copia las tres variables que salen a .env.local y a Vercel. */
import http from 'node:http'
import { exec } from 'node:child_process'

const [id, secret] = process.argv.slice(2)
if (!id || !secret) { console.error('Uso: node scripts/spotify-token.mjs <client_id> <client_secret>'); process.exit(1) }
const redirect = 'http://127.0.0.1:8888/callback'
const auth = 'https://accounts.spotify.com/authorize?' + new URLSearchParams({ client_id: id, response_type: 'code', redirect_uri: redirect, scope: 'user-read-recently-played' })

http.createServer(async (req, res) => {
  const code = new URL(req.url, redirect).searchParams.get('code')
  if (!code) { res.end('Falta el código.'); return }
  const r = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: { Authorization: 'Basic ' + Buffer.from(`${id}:${secret}`).toString('base64'), 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'authorization_code', code, redirect_uri: redirect }),
  }).then((x) => x.json())
  res.end(r.refresh_token ? 'Listo. Regresa a la terminal.' : 'Spotify no devolvió el token; revisa la terminal.')
  if (r.refresh_token) console.log(`\nSPOTIFY_CLIENT_ID=${id}\nSPOTIFY_CLIENT_SECRET=${secret}\nSPOTIFY_REFRESH_TOKEN=${r.refresh_token}\n`)
  else console.error(r)
  process.exit(0)
}).listen(8888, '127.0.0.1', () => {
  console.log('Abriendo el navegador para autorizar. Si no se abre, copia esta dirección:\n\n' + auth + '\n')
  /* Abre el navegador solo, para no tener que copiar la dirección de la terminal. */
  const open = process.platform === 'win32' ? `start "" "${auth}"` : process.platform === 'darwin' ? `open "${auth}"` : `xdg-open "${auth}"`
  exec(open, () => {})
})
