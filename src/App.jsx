import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import ScrollProgress from './components/ScrollProgress'
import Hero from './sections/Hero'
import About from './sections/About'
import OurApproach from './sections/OurApproach'
import Services from './sections/Services'
import Portfolio from './sections/Portfolio'
import WhyChooseUs from './sections/WhyChooseUs'
import Contact from './sections/Contact'
import './App.css'

const themeStorageKey = 'asostech-theme'

function getInitialTheme() {
  if (typeof window === 'undefined') return 'light'

  try {
    const savedTheme = window.localStorage.getItem(themeStorageKey)
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme
  } catch (error) {
    console.warn('Impossible de lire le thème mémorisé.', error)
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme)
  const themeTransitionTimeout = useRef(null)

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
  }, [theme])

  function toggleTheme() {
    const nextTheme = theme === 'light' ? 'dark' : 'light'
    window.clearTimeout(themeTransitionTimeout.current)

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.documentElement.classList.add('theme-transition')
      themeTransitionTimeout.current = window.setTimeout(() => {
        document.documentElement.classList.remove('theme-transition')
        themeTransitionTimeout.current = null
      }, 300)
    } else {
      document.documentElement.classList.remove('theme-transition')
    }

    setTheme(nextTheme)

    try {
      window.localStorage.setItem(themeStorageKey, nextTheme)
    } catch (error) {
      console.warn('Impossible de mémoriser le thème sélectionné.', error)
    }
  }

  useEffect(() => () => {
    window.clearTimeout(themeTransitionTimeout.current)
    document.documentElement.classList.remove('theme-transition')
  }, [])

  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]')
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let observer = null

    function updateRevealBehavior() {
      observer?.disconnect()
      observer = null
      document.documentElement.classList.remove('has-scroll-reveal')
      elements.forEach((element) => element.classList.remove('is-visible'))

      if (motionPreference.matches || !('IntersectionObserver' in window)) return

      document.documentElement.classList.add('has-scroll-reveal')
      const currentObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-visible')
          currentObserver.unobserve(entry.target)
        })
      }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' })
      observer = currentObserver

      elements.forEach((element) => currentObserver.observe(element))
    }

    updateRevealBehavior()
    motionPreference.addEventListener('change', updateRevealBehavior)

    return () => {
      motionPreference.removeEventListener('change', updateRevealBehavior)
      observer?.disconnect()
      document.documentElement.classList.remove('has-scroll-reveal')
    }
  }, [])

  return (
    <div className="app">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <ScrollProgress />
      <main>
        <Hero />
        <About />
        <OurApproach />
        <Services />
        <Portfolio />
        <WhyChooseUs />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}

export default App
