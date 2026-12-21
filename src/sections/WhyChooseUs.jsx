import SectionTitle from '../components/SectionTitle'
import Icon from '../components/Icon'
import TiltCard from '../components/TiltCard'

const reasons = [
  { icon: 'people', title: 'Solutions adaptées', text: 'Chaque proposition est construite à partir de vos besoins.' },
  { icon: 'sparkle', title: 'Approche orientée résultats', text: 'Nous privilégions l’utilité concrète de chaque solution.' },
  { icon: 'check', title: 'Attention à la qualité', text: 'Un travail précis, lisible et conçu pour durer.' },
  { icon: 'support', title: 'Accompagnement accessible', text: 'Des échanges simples, directs et compréhensibles.' },
  { icon: 'route', title: 'Solutions évolutives', text: 'Les outils peuvent évoluer avec votre activité.' },
]

export default function WhyChooseUs() {
  return (
    <section className="why section">
      <div className="container why__grid">
        <div className="why__heading" data-reveal="up">
          <SectionTitle
            eyebrow="Pourquoi AsosTech"
            icon="sparkle"
            title="Une technologie simple, utile et maîtrisée."
            description="Notre objectif est de transformer vos besoins numériques en solutions fiables, faciles à comprendre et adaptées à votre rythme."
          />
          <a className="text-link" href="#contact">
            Échanger sur votre projet
            <span className="text-link__icon"><Icon name="arrow" size={18} /></span>
          </a>
        </div>
        <div className="reason-list">
          {reasons.map(({ icon, title, text }) => (
            <TiltCard className="reason-item" data-reveal="up" key={title}>
              <span className="reason-item__icon"><Icon name={icon} size={22} /></span>
              <div className="reason-item__content"><h3>{title}</h3><p>{text}</p></div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}
