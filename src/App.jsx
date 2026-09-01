import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import CybersecurityFocus from './components/CybersecurityFocus'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-[#05070A] text-white">
      <Navbar />

      <main>
        <Hero />
        <About />
        <CybersecurityFocus />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>

      <Footer />
      
    </div>
  )
}

export default App