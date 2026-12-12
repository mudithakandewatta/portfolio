import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import Designs from './pages/Designs'
import { useLocation } from './lib/router'
import { profile } from './data/profile'

function App() {
  const { pathname, hash, navType, version } = useLocation()
  const isDesigns = pathname === '/designs'

  useEffect(() => {
    document.title = isDesigns ? `Designs — ${profile.name}` : `${profile.name} — Portfolio`
  }, [isDesigns])

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (target) {
        target.scrollIntoView()
        return
      }
    }
    if (navType === 'push') window.scrollTo({ top: 0, behavior: 'instant' })
  }, [version, hash, navType])

  return (
    <>
      <Navbar />
      <main>{isDesigns ? <Designs /> : <Home />}</main>
      <Footer />
      <ScrollToTop />
    </>
  )
}

export default App
