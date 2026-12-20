/* Proyectos del Portfolio. Para agregar uno: copia un bloque, pon su captura en public/assets/w-<id>.webp
   y deja `url` vacío si todavía no tiene sitio público. */
import type { Lang } from './site'

type Tx = [es: string, en: string]
const L = (es: string, en: string): Tx => [es, en]
export const tx = (t: Tx | string, lang: Lang) => (typeof t === 'string' ? t : t[lang === 'en' ? 1 : 0])

/** `award` es el premio que se muestra como insignia. Si `stack` es una lista separada por comas, se ve como etiquetas. */
export type Project = { id: string; name: string; url: string; what: Tx; did: Tx; stack: Tx | string; award?: Tx; /** El sitio no deja incrustarse: dentro de la tablet se muestra su captura completa (w-<id>-full.webp). */ ext?: boolean }

/* Sitios que bloquean verse dentro de la tablet (X-Frame-Options). */
const EXT = ['remotto']

const rows: [string, string, string, Tx, Tx, Tx | string, Tx?][] = [
['fronterario','Fronterario','fronterario.com',
  L('Plataforma donde los espacios culturales de la frontera publican sus eventos y venden boletos.','A platform where cultural venues on the border publish their events and sell tickets.'),
  L('Todo el sistema, no solo la página: cuentas con roles (admin, editor y moderador), alta de eventos y espacios con aprobación, y cobro de boletos con Stripe.','The whole system, not just the page: accounts with roles (admin, editor, moderator), event and venue submissions with approval, and ticket payments with Stripe.'),
  'Next.js 15, MongoDB, NextAuth, Stripe, Tailwind'],
 ['banners','Banners by Luisa','banners-by-luisa.art',
  L('Landing en inglés para un negocio de banners de fiesta pintados a mano en papel kraft, en Estados Unidos.','An English landing page for a US business that hand-paints party banners on kraft paper.'),
  L('La construí y la publiqué: galería de 14 banners que se filtra por tamaño, precios por tamaño con extras, preguntas frecuentes y pedidos por Instagram.','I built and shipped it: a 14-banner gallery you filter by size, pricing by size with add-ons, FAQ, and orders through Instagram.'),
  'Next.js, Vercel'],
 ['hn','HN Productions','hnproductions.com.mx',
  L('Sitio y blog del artista Gabriel García, música en vivo para eventos.','Site and blog for the artist Gabriel García, live music for events.'),
  L('Lo construí y lo publiqué: blog de noticias con galería, videos, patrocinadores, redes y contacto por correo y WhatsApp.','I built and shipped it: a news blog with gallery, videos, sponsors, social links, and contact by email and WhatsApp.'),
  'Next.js, Vercel'],
 ['remotto','Remotto','remotto.ai',
  L('Landing de una startup de reclutamiento operativo en volumen con IA.','Landing page for a startup doing high-volume operational hiring with AI.'),
  L('Como Head of Marketing, de principio a fin: el copy, la estructura y la especificación, con el mensaje «Tu proyecto no se detiene por falta de gente», el brief para el diseñador de la marca y la programación de la página.','As Head of Marketing, end to end: the copy, structure and spec, with the message "Your project does not stop for lack of people", the brief for the brand designer, and the programming of the page.'),
  'Next.js'],
 ['klai','Klai','www.klai.pro',
  L('Extensión de navegador que contesta preguntas sobre lo que estás viendo: fútbol, series o películas.','A browser extension that answers questions about what you are watching: football, shows or films.'),
  L('La idea, el producto y la interfaz, que se genera al momento según la pregunta y sabe callarse para no pisar la jugada. Primer lugar en New Interfaces, Platanus Hack 26.','The idea, the product and the interface, which is generated on the spot for each question and knows when to stay quiet. First place in New Interfaces, Platanus Hack 26.'),
  L('Extensión de navegador con interfaz generativa','Browser extension with generative UI'),
  L('1.er lugar · Platanus Hack 26','1st place · Platanus Hack 26')],
 ['papeleito','Papeleito','papeleito.vercel.app',
  L('Lee el expediente completo de una empresa y arma el dictamen legal.','Reads a company\'s full file and drafts the legal opinion.'),
  L('En equipo de dos: el flujo que lee escrituras y documentos y llena el dictamen; cada dato cita documento, página y texto. Ganó su track en el Super Intelligence Hackathon.','In a team of two: the workflow that reads deeds and documents and fills in the opinion; every fact cites document, page and text. It won its track at the Super Intelligence Hackathon.'),
  'Next.js, Vercel',
  L('Ganó su track · Super Intelligence Hackathon','Won its track · Super Intelligence Hackathon')],
 ['artemisa','Artemisa','hacklatam-psi.vercel.app',
  L('Herramienta gratuita que detecta si imágenes íntimas tuyas, reales o deepfakes, circulan en la web.','A free tool that detects whether intimate images of you, real or deepfaked, are circulating online.'),
  L('En equipo, en Hacklatam: la búsqueda en la web abierta, el reporte en PDF con URLs y capturas para denunciar, y un chatbot con información legal. La imagen de referencia se procesa en tu dispositivo.','With a team, at Hacklatam: the open-web search, the PDF report with URLs and screenshots for filing a complaint, and a chatbot with legal information. The reference image is processed on your device.'),
  L('Aplicación web con procesamiento en el dispositivo','Web app with on-device processing')],
 ['backfilm','Backfilm','backfilm.pro',
  L('Subes un guion de cine en PDF y un flujo de agentes lo desglosa escena por escena, por departamento.','Upload a screenplay as a PDF and an agent workflow breaks it down scene by scene, by department.'),
  L('La app y la landing completas, en tres meses: el flujo de agentes, las cuentas de usuario y el almacenamiento de guiones. Procesó ocho guiones.','The full app and landing page, in three months: the agent workflow, user accounts and screenplay storage. It processed eight screenplays.'),
  'Next.js, LangGraph, MongoDB, NextAuth, Azure Blob'],
 ['hally','Hally','',
  L('App para dar seguimiento a los clientes de entrenamiento personal. Nació en 2023 como startup, con el Challenge Universitario.','An app to follow up with personal-training clients. It started in 2023 as a startup, at the University Challenge.'),
  L('La capa de entrenador y cliente: vínculo por código, registro de dolor por sesión y notas para el entrenador. Antes, el modelo de negocio, la validación con 50 encuestas y dos focus groups, y el diseño de la interfaz.','The trainer and client layer: linking by code, a pain log per session and notes for the trainer. Before that, the business model, validation with 50 surveys and two focus groups, and the interface design.'),
  L('Fork de openGym, en español e inglés. Todavía sin sitio público.','A fork of openGym, in Spanish and English. No public site yet.')]]

export const PROJECTS: Project[] = rows.map(([id, name, url, what, did, stack, award]) => ({ id, name, url, what, did, stack, award, ext: EXT.includes(id) }))
