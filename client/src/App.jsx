import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Cursor from './components/Cursor'
import Loader from './components/Loader'
import { Toaster } from 'react-hot-toast'

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 900)
    return () => clearTimeout(timer)
  }, [])

  if (loading) return <Loader />

  return (
    <div className="bg-bg min-h-screen">
      <Cursor />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#182638',
            color: '#F3F0E8',
            border: '1px solid #334355',
            fontFamily: 'DM Sans',
          },
          success: { iconTheme: { primary: '#D66A3C', secondary: '#111D2D' } },
          error: { iconTheme: { primary: '#ff4d4d', secondary: '#111D2D' } },
        }}
      />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
