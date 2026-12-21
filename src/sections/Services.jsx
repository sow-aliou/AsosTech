import SectionTitle from '../components/SectionTitle'
import Icon from '../components/Icon'
import TiltCard from '../components/TiltCard'

const services = [
  {
    icon: 'web',
    title: 'Création de sites web',
    text: 'Des sites vitrines professionnels, modernes et adaptés aux écrans pour présenter clairement votre activité.',
    features: ['Design sur mesure', 'Responsive & accessible', 'Optimisé pour le référencement'],
  },
  {
    icon: 'app',
    title: 'Applications & logiciels',
    text: 'Des applications web et logiciels de gestion conçus pour répondre précisément à vos processus.',
    features: ['Solutions personnalisées', 'Interface simple', 'Outils évolutifs'],
  },
  {
    icon: 'automation',
    title: 'Automatisation',
    text: 'Des automatisations utiles pour réduire les tâches répétitives et gagner du temps au quotidien.',
    features: ['Gain de temps', 'Moins d’erreurs', 'Processus optimisés'],
  },
  {
    icon: 'support',
    title: 'Maintenance & assistance',
    text: 'Un accompagnement technique pour préserver la stabilité, la sécurité et la performance de vos outils.',
    features: ['Mises à jour', 'Assistance', 'Accompagnement continu'],
  },
]

export default function Services() {
  return (
    <section className="services section" id="services">
      <div className="container">
        <div data-reveal="up">
          <SectionTitle
            eyebrow="Nos expertises"
            icon="web"
            title="Des solutions numériques utiles à votre activité."
            description="Chaque service est pensé pour apporter une réponse claire à un besoin concret."
          />
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <TiltCard className="service-card" data-reveal="up" key={service.title}>
              <div className="service-card__icon"><Icon name={service.icon} size={28} /></div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <ul>
                {service.features.map((feature) => (
                  <li key={feature}><Icon name="check" size={15} strokeWidth={2.5} /> {feature}</li>
                ))}
              </ul>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}
