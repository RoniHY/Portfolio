import { ShellProvider } from '@/lib/shell'
import { MusicProvider } from '@/lib/music'
import { Frame } from '@/components/Frame'
import Inicio from '@/components/sections/Inicio'
import Founder from '@/components/sections/Founder'
import About from '@/components/sections/About'
import Ai from '@/components/sections/Ai'
import Portfolio from '@/components/sections/Portfolio'
import Resume from '@/components/sections/Resume'

/* Una sola pantalla: la ciudad de fondo, la tablet al centro y las seis secciones adentro.
   El orden de aquí es el orden en el HTML; la barra (content/site.ts, NAV) debe seguir el mismo. */
export default function Home() {
  return (
    <ShellProvider>
      <MusicProvider>
      <Frame>
        <Inicio />
        <Portfolio />
        <About />
        <Ai />
        <Founder />
        <Resume />
      </Frame>
      </MusicProvider>
    </ShellProvider>
  )
}
