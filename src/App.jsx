import React, { useEffect, useState } from 'react'
import Navbar from './components/headerandfooter/header'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Home from './components/allpages/home.jsx'
import Footer from './components/headerandfooter/footer.jsx'
import './App.css'
import Visionandmission from './components/allpages/visionandmission.jsx'
import ScrollToTop from './components/scroolontop.jsx'
import Cozoneservices from './components/allpages/cozoneservices.jsx'
import Cozonefaqs from './components/allpages/cozonefaqs.jsx'
import Contactus from './components/allpages/contactusmain.jsx'
import BlogList from './components/pages_components/blog/cozoneblogfirstpage.jsx'
import CozonesBlog from './components/pages_components/blog/cozoneblogsec2.jsx'
import Cozonesscrolltotop from './components/cozonesscrolltotop.jsx'
import CozonesLoader from './components/Cozonesscreenloader.jsx'
import Cursoranimation from './components/cursoranimation.jsx'

// ✅ Create a wrapper component that shows loader on route change
const RouteChangeLoader = ({ children }) => {
  const location = useLocation()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    const timer = setTimeout(() => setLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [location]) // ✅ runs every time route changes

  return loading ? <CozonesLoader /> : children
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      {/* <Cursoranimation /> */}
      <Navbar />

      {/* ✅ Wrap routes inside the loader */}
      <RouteChangeLoader>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/vision&mission" element={<Visionandmission />} />
          <Route path="/blog" element={<BlogList />} />
          <Route path="/blog/:id" element={<CozonesBlog />} />
          <Route path="/faq" element={<Cozonefaqs />} />
          <Route path="/services/:serv" element={<Cozoneservices />} />
          <Route path="/survey" element={<Contactus />} />
        </Routes>
      </RouteChangeLoader>

      <Cozonesscrolltotop />
      <Footer />
    </BrowserRouter>
  )
}

export default App
