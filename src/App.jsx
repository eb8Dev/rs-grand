import React, { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import AOS from 'aos'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Grandeur from './pages/Grandeur'
import Footer from './components/Footer'
import AnnouncementModal from './components/AnnouncementModal'
import ScrollToHash from './components/ScrollToHash'

function App() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-out-cubic',
      offset: 80,
    })
  }, [])

  return (
    <Router>
      <div className="min-h-screen bg-white">
        <ScrollToHash />
        <AnnouncementModal />
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/grandeur" element={<Grandeur />} />
            <Route path="/granduer" element={<Grandeur />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
