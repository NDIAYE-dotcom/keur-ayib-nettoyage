import { useEffect, useState } from 'react'
import { FaWhatsapp } from 'react-icons/fa6'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import Home from './pages/Home/Home'
import About from './pages/About/About'
import Services from './pages/Services/Services'
import Contact from './pages/Contact/Contact'

function App() {
  const location = useLocation()
  const [showWhatsAppCard, setShowWhatsAppCard] = useState(false)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.16 },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [location.pathname])

  useEffect(() => {
    const interval = window.setInterval(() => {
      setShowWhatsAppCard(true)
    }, 5000)

    return () => window.clearInterval(interval)
  }, [])

  useEffect(() => {
    if (!showWhatsAppCard) {
      return undefined
    }

    const timeout = window.setTimeout(() => {
      setShowWhatsAppCard(false)
    }, 3200)

    return () => window.clearTimeout(timeout)
  }, [showWhatsAppCard])

  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <div className={`whatsapp-card ${showWhatsAppCard ? 'show' : ''}`}>
        <p>Discuter maintenant</p>
        <a
          className="whatsapp-btn"
          href="https://wa.me/221770000000"
          target="_blank"
          rel="noreferrer"
        >
          <FaWhatsapp />
          WhatsApp
        </a>
      </div>
      <Footer />
    </div>
  )
}

export default App
