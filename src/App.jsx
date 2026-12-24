import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import Contact from './pages/Contact'

function Site() {
  const {pathname} = useLocation()
  useEffect(() => {
    document.getElementById('main').focus({ preventScroll: true })
    window.scrollTo(0,0)
  }, [pathname])
  return <>
    <a href="#main" className="skip">Skip to content</a>
    <Navbar />
    <main id="main" tabIndex={-1}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:slug" element={<Projects />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<section><h1>Page not found</h1><Link to="/">Back home</Link></section>} />
      </Routes>
    </main>
    <footer><span>© Abhishek C N</span><a href="https://github.com/Abhi200550">GitHub ↗</a><a href="https://www.linkedin.com/in/abhishekcn26/">LinkedIn ↗</a></footer>
  </>
}
export default function App() {
  return <BrowserRouter><Site /></BrowserRouter>
}
