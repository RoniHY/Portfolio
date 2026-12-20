/* Datos generales del sitio: enlaces, secciones y zonas de la ciudad. */

export const SITE = {
  name: 'Pedro Gutiérrez',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://portfolio-eta-six-i19i61poi3.vercel.app',
  /* Enlace para agendar: evento de 15 min en Calendly. Se cambia solo aquí. */
  booking: 'https://calendly.com/pdgutierrezcarrera/charlemos-un-momento',
  email: 'pdgutierrezcarrera@gmail.com',
  linkedin: 'https://www.linkedin.com/in/pedro-daniel-gutierrez-carrera-7ab250254/',
  github: 'https://github.com/RoniHY',
  instagram: 'https://www.instagram.com/roniel_gc/',
  x: 'https://x.com/Pedro_gtz55',
  trafickads: 'https://trafickads.com',
  cv: { es: '/cv/CV-Pedro-Gutierrez-ES.pdf', en: '/cv/CV-Pedro-Gutierrez-EN.pdf' },
}

/* Datos en vivo de About Me e Inicio. Mientras uno esté apagado, su card no aparece y otra ocupa el lugar.
   spotify: ponlo en true cuando existan las tres variables SPOTIFY_* (ver CLAUDE.md). letterboxd: el nombre de usuario. */
export const FEEDS = { spotify: false, letterboxd: 'Cinesolo' }

export type Sec = 'inicio' | 'founder' | 'about' | 'ai' | 'portfolio' | 'resume'
export type Lang = 'es' | 'en'

export const NAV: { id: Sec; es: string; en: string }[] = [
  { id: 'inicio', es: 'Inicio', en: 'Home' },
  { id: 'portfolio', es: 'Portfolio', en: 'Portfolio' },
  { id: 'about', es: 'About Me', en: 'About Me' },
  { id: 'ai', es: 'AI Engineer/Consultant', en: 'AI Engineer/Consultant' },
  { id: 'founder', es: 'Founder', en: 'Founder' },
  { id: 'resume', es: 'Resume', en: 'Resume' },
]

/* Fondo por sección: imagen (o video cuando exista) y dónde descansa la cámara (0 arriba, 1 abajo).
   Inicio sobrevuela la ciudad. Para usar video, agrega `video: 'z-zona'`: City busca public/assets/z-zona.mp4 y su primer cuadro z-zona.jpg. */
export const ZONES: Record<Sec, { im: 'day' | 'night'; y?: number; fly?: boolean; video?: string }> = {
  inicio: { im: 'day', fly: true, video: 'z-inicio' },
  founder: { im: 'day', y: 0.62, video: 'z-founder' },
  about: { im: 'day', y: 0.05, video: 'z-about' },
  ai: { im: 'night', y: 0.1, video: 'z-ai' },
  portfolio: { im: 'day', y: 1, video: 'z-portfolio' },
  resume: { im: 'night', y: 0.75, video: 'z-resume' },
}

export const A = '/assets/'
