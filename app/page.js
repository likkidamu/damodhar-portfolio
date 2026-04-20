import Nav from '../components/Nav'
import Hero from '../components/Hero'
import Journey from '../components/Journey'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import Building from '../components/Building'
import Contact from '../components/Contact'
import Cursor from '../components/Cursor'
import ScrollProgress from '../components/ScrollProgress'
import AmbientOrbs from '../components/AmbientOrbs'

export default function Home() {
  return (
    <main className="bg-bg min-h-screen">
      <Cursor />
      <ScrollProgress />
      <AmbientOrbs />
      <Nav />
      <Hero />
      <Journey />
      <Skills />
      <Projects />
      <Building />
      <Contact />
    </main>
  )
}
