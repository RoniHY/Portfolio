'use client'

import { A } from '@/content/site'
import { PROJECTS } from '@/content/projects'
import { useShell } from '@/lib/shell'
import { Card, S, Section, T } from '../ui'
import { Clock, Contact } from '../shared'

/** Inicio: una card por sección, más lo personal. Cada card lleva a su sección. */
export default function Inicio() {
  const { L, f } = useShell()
  return (
    <Section id="inicio" title={L('Inicio', 'Home')}>
      <Card area="1/1/5/6" m={[2, 3]} go="portfolio">
        <T s={46} ms={32}>Portfolio</T>
        <S s={12} ms={10.5}>{PROJECTS.length} {L('proyectos', 'projects')}</S>
      </Card>
      <Card area="1/6/3/10" m={[1, 2]} go="ai">
        <T s={19} ms={14}>AI Engineer/ Consultant</T>
        <S>{L('Agentes y automatización', 'Agents and automation')}</S>
      </Card>
      <Card area="1/10/4/13" m={[1, 2]} go="about">
        <img className="me" src={`${A}me-cut.webp`} alt={L('Retrato de Pedro Gutiérrez', 'Portrait of Pedro Gutiérrez')} />
        <div className="rel"><T s={17} ms={14}>About Me</T></div>
      </Card>
      <Card area="3/6/5/10" m={[1, 2]} go="founder">
        <T s={22} ms={16}>Founder</T>
        <S>Trafickads</S>
      </Card>
      <Card area="4/10/6/13" m={[1, 2]} go="resume">
        <T s={20} ms={16}>Resume</T>
        <S>{L('Desde 2022', 'Since 2022')}</S>
      </Card>
      <Card area="5/1/7/4" m={[1, 2]} go="about" then="spotify">
        <T s={17} ms={15}>Spotify</T>
        <S>{L(f('Lo último que escuché', 'Lo último'), f('What I played last', 'Latest'))}</S>
      </Card>
      <Card area="5/4/7/7" m={[1, 2]} go="about" then="movies">
        <T s={15} ms={13}>{L(f('Películas y series', 'Pelis y series'), f('Movies and shows', 'Movies, shows'))}</T>
        <S>{L(f('Lo último que vi', 'Lo último'), f('What I watched last', 'Latest'))}</S>
      </Card>
      <Card area="5/7/7/10" m={null}>
        <Clock s={26} />
      </Card>
      <Card area="6/10/7/13" m={[2, 1]} kind="solid" open="contact">
        <T s={16}>{L('Hablemos', "Let's talk")}</T>
      </Card>
      <Contact id="contact" />
    </Section>
  )
}
