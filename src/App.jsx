import Sidebar from './components/Sidebar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'

function App() {
  return (
    <>
      <Sidebar />
      <main className="mx-auto max-w-3xl px-6 pb-24 lg:ml-64 lg:max-w-none lg:px-16">
        <div className="mx-auto max-w-3xl">
          <Hero />
          <Stats />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Contact />
        </div>
      </main>
    </>
  )
}

export default App
