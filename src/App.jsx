import Navigation from './components/Navigation'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Experience from "./components/Experience";
import Projects from './components/Projects'
import Education from './components/Education'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="app">
      <Navigation />
      <Hero />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Footer />
    </div>
  )
}

export default App
