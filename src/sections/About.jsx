import SectionTitle from '../components/SectionTitle'
import Icon from '../components/Icon'
import TiltCard from '../components/TiltCard'

const values = [
  ['Écoute des besoins', 'Nous partons de vos objectifs et de votre réalité.'],
  ['Solutions personnalisées', 'Chaque solution est adaptée à votre activité.'],
  ['Travail soigné', 'Une attention constante portée aux détails.'],
  ['Accompagnement', 'Une relation simple et accessible à chaque étape.'],
]

export default function About() {
  return (
    <section className="about section" id="apropos">
      <div className="container">
        <div className="about__heading" data-reveal="up">
          <SectionTitle
            eyebrow="À propos d’AsosTech"
            icon="people"
            title="Le numérique au service de votre réussite."
            description="AsosTech existe pour rendre les solutions numériques utiles, accessibles et réellement adaptées aux besoins des entreprises."
          />
        </div>
        <div className="about__grid">
          <div className="about__visual" data-reveal="left">
            <div className="about__visual-grid" />
            <div className="about__monogram">
              <span>ASOSTECH / DIGITAL PARTNER</span>
              <strong>Idées<br />en <em>action.</em></strong>
              <div className="about__orbit about__orbit--one" />
              <div className="about__orbit about__orbit--two" />
              <i className="about__visual-index">A<span>.</span></i>
              <small>Le numérique, avec intention.</small>
            </div>
            <div className="about-accent">
              <span>Notre engagement</span>
              <strong>Du sens.<br />Du sur mesure.</strong>
            </div>
          </div>
          <div className="about__content" data-reveal="right">
            <p className="about__text">
              Nous accompagnons les commerçants, entrepreneurs, organisations et entreprises dans la compréhension de leurs besoins numériques. De l’idée à la mise en place, nous recherchons des solutions simples, performantes et évolutives.
            </p>
            <div className="value-grid">
              {values.map(([title, text]) => (
                <TiltCard as="div" className="value-item" data-reveal="up" key={title}>
                  <span><Icon name="check" size={16} strokeWidth={2.5} /></span>
                  <div><h3>{title}</h3><p>{text}</p></div>
                </TiltCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
