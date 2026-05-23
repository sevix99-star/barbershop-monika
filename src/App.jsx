import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import ServicesSection from './components/ServicesSection.jsx'
import AboutSection from './components/AboutSection.jsx'
import BookingSection from './components/BookingSection.jsx'
import MapSection from './components/MapSection.jsx'
import Footer from './components/Footer.jsx'
import AdminPanel from './components/AdminPanel.jsx'

export default function App() {
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get('key') === 'monika2024') {
      setIsAdmin(true)
    }
  }, [])

  if (isAdmin) return <AdminPanel />

  return (
    <div style={{ background: 'var(--paper)', minHeight: '100vh' }}>
      <a href="#main-content" className="skip-link">
        Przejdź do treści
      </a>
      <Header />
      <Hero />
      <div style={{ borderTop: '2px solid var(--ink)', borderBottom: '2px solid var(--ink)', margin: '0' }}>
        <p className="section-band">✦ Cennik Zabiegów i Usługi ✦</p>
      </div>
      <ServicesSection />
      <div style={{ borderTop: '2px solid var(--ink)', borderBottom: '2px solid var(--ink)', margin: '0' }}>
        <p className="section-band">✦ O Zakładzie i Mistrzyni ✦</p>
      </div>
      <AboutSection />
      <div style={{ borderTop: '2px solid var(--ink)', borderBottom: '2px solid var(--ink)', margin: '0' }}>
        <p className="section-band">✦ Rezerwacja Wizyty ✦</p>
      </div>
      <BookingSection />
      <div style={{ borderTop: '2px solid var(--ink)', borderBottom: '2px solid var(--ink)', margin: '0' }}>
        <p className="section-band">✦ Jak Nas Znaleźć ✦</p>
      </div>
      <MapSection />
      <Footer />
    </div>
  )
}
