import { useEffect, useState } from 'react'
import Icon from '../components/Icon'

const welcomeMessage = 'Bienvenue chez AsosTech.'

export default function Hero() {
  const [welcomeText, setWelcomeText] = useState(() => (
    typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? welcomeMessage
      : ''
  ))
  const [isTyping, setIsTyping] = useState(false)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reducedMotion.matches) return

    let characterIndex = 0
    let intervalId
    const startTimeoutId = window.setTimeout(() => {
      setIsTyping(true)
      intervalId = window.setInterval(() => {
        characterIndex += 1
        setWelcomeText(welcomeMessage.slice(0, characterIndex))

        if (characterIndex === welcomeMessage.length) {
          window.clearInterval(intervalId)
          setIsTyping(false)
        }
      }, 90)
    }, 250)

    const finishTypingForReducedMotion = (event) => {
      if (!event.matches) return
      window.clearTimeout(startTimeoutId)
      window.clearInterval(intervalId)
      setWelcomeText(welcomeMessage)
      setIsTyping(false)
    }

    reducedMotion.addEventListener('change', finishTypingForReducedMotion)
    return () => {
      window.clearTimeout(startTimeoutId)
      window.clearInterval(intervalId)
      reducedMotion.removeEventListener('change', finishTypingForReducedMotion)
    }
  }, [])

  return (
    <section className="hero section" id="accueil">
      <div className="container hero__grid">
        <div className="hero__content" data-reveal="left">
          <p className="hero__welcome" aria-label={welcomeMessage}>
            {welcomeText}
            {isTyping && <span className="hero__caret" aria-hidden="true" />}
          </p>
          <h1 aria-label="Donnons vie à vos ambitions numériques.">
            <span className="hero__title-line" aria-hidden="true">Donnons vie à</span>{' '}
            <span className="hero__title-line hero__title-line--second" aria-hidden="true">vos ambitions</span>{' '}
            <span className="hero__title-line hero__title-line--accent" aria-hidden="true">numériques.</span>
          </h1>
          <p className="hero__description">
            Sites web, applications et automatisations : nous créons des solutions numériques sur mesure pour simplifier votre quotidien et soutenir votre activité.
          </p>
          <div className="hero__actions">
            <a className="btn btn-primary" href="#services">Découvrir nos services <Icon name="arrow" size={18} /></a>
            <a className="btn btn-secondary" href="#contact">Parlons de votre projet</a>
          </div>
        </div>
      </div>
    </section>
  )
}
