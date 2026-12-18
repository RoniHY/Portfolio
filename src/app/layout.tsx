import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { SITE } from '@/content/site'
import './globals.css'

/* Host Grotesk variable (300 a 800), servida desde el propio sitio. */
const host = localFont({ src: './fonts/HostGrotesk-latin.woff2', weight: '300 800', variable: '--font-host', display: 'swap' })

const title = 'Pedro Gutiérrez | Founder de Trafickads, AI engineer y consultor de automatización'
const description =
  'Portafolio de Pedro Gutiérrez, en Chihuahua, México. Fundador de Trafickads, desarrollo de agentes de IA y automatización para empresas, proyectos web y trayectoria en marketing y producto.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: title, template: '%s | Pedro Gutiérrez' },
  description,
  keywords: ['Pedro Gutiérrez', 'Trafickads', 'AI engineer', 'automatización con IA', 'agentes de IA', 'consultor de automatización', 'desarrollador Next.js', 'Chihuahua'],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'profile',
    url: '/',
    siteName: SITE.name,
    title,
    description,
    locale: 'es_MX',
    alternateLocale: ['en_US'],
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Portafolio de Pedro Gutiérrez: una tablet de vidrio sobre una ciudad solarpunk' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/og.jpg'] },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#0b1512' }

/* Datos estructurados: quién es Pedro y dónde encontrarlo. */
const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Pedro Daniel Gutiérrez Carrera',
  alternateName: 'Pedro Gutiérrez',
  url: SITE.url,
  image: `${SITE.url}/assets/me-cut.webp`,
  jobTitle: 'Founder de Trafickads, AI engineer y consultor de automatización',
  address: { '@type': 'PostalAddress', addressLocality: 'Chihuahua', addressCountry: 'MX' },
  email: `mailto:${SITE.email}`,
  worksFor: { '@type': 'Organization', name: 'Trafickads', url: SITE.trafickads },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidad Tecnológica de Chihuahua' },
  knowsAbout: ['Agentes de IA', 'Automatización', 'Next.js', 'React', 'MCP', 'LangGraph', 'Marketing digital', 'Meta Ads'],
  sameAs: [SITE.linkedin, SITE.github, SITE.instagram, SITE.x].filter(Boolean),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={host.variable}>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </body>
    </html>
  )
}
