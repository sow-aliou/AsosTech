import SectionTitle from '../components/SectionTitle'

const steps = [
  {
    number: '01',
    title: 'Comprendre',
    description: 'Nous prenons le temps de comprendre votre activité, vos objectifs et vos besoins.',
  },
  {
    number: '02',
    title: 'Concevoir',
    description: 'Nous imaginons une solution adaptée, avec une attention particulière portée à l’expérience utilisateur et à la qualité.',
  },
  {
    number: '03',
    title: 'Déployer',
    description: 'Nous mettons en place la solution et vous accompagnons dans sa prise en main.',
  },
]

export default function OurApproach() {
  return (
    <section className="approach section" id="approche">
      <div className="container">
        <div className="approach__heading" data-reveal="up">
          <SectionTitle
            eyebrow="Notre approche"
            icon="route"
            title="Du besoin à une solution qui vous ressemble."
            description="Un parcours clair, construit avec vous à chaque étape. Une méthode simple, un projet à la fois."
          />
        </div>
        <div className="approach__track" data-reveal="up">
          {steps.map((step) => (
            <article className="approach-step" data-reveal="up" key={step.number}>
              <span className="approach-step__number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
