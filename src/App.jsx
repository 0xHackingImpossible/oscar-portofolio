import About from './components/About'
import Backdrop from './components/Backdrop'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Nav from './components/Nav'
import Process from './components/Process'
import ScrollProgress from './components/ScrollProgress'
import Services from './components/Services'
import Skills from './components/Skills'
import Stats from './components/Stats'
import Testimonials from './components/Testimonials'
import ToTop from './components/ToTop'
import { useReveal } from './hooks/useReveal'
import { useTheme } from './hooks/useTheme'

export default function App() {
  const [theme, toggleTheme] = useTheme()

  // One observer wires up every .reveal element after the tree mounts
  useReveal([])

  return (
    <>
      <Backdrop />
      <ScrollProgress />
      <Nav theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <Hero />
        <Marquee />
        <Stats />
        <About />
        <Services />
        <Testimonials />
        <Skills />
        <Process />
        <Contact />
      </main>

      <Footer />
      <ToTop />
    </>
  )
}
