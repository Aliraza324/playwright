import { MotionConfig } from 'motion/react'
import Header from './components/Header.jsx'
import Menu from './components/Menu.jsx'
import Plate from './components/Plate.jsx'
import { Catering, Footer, Reviews, Terrace } from './components/Sections.jsx'
import Visit from './components/Visit.jsx'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#menu"
        className="sr-only z-50 bg-ink px-4 py-3 font-semibold text-paper focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Skip to the menu
      </a>
      <Header />
      <main>
        <Plate />
        <Menu />
        <Terrace />
        <Reviews />
        <Catering />
        <Visit />
      </main>
      <Footer />
    </MotionConfig>
  )
}
