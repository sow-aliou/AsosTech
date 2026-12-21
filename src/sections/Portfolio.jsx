import SectionTitle from '../components/SectionTitle'
import TiltCard from '../components/TiltCard'

const projects = [
  {
    category: 'Site vitrine',
    title: 'Présence digitale entreprise',
    text: 'Un concept de présentation claire, responsive et orienté conversion.',
    type: 'demo-site',
  },
  {
    category: 'Application web',
    title: 'Tableau de gestion',
    text: 'Une interface de démonstration pour organiser les activités et les indicateurs.',
    type: 'demo-app',
  },
  {
    category: 'Automatisation',
    title: 'Pilotage des tâches',
    text: 'Un exemple de flux pour simplifier les opérations répétitives.',
    type: 'demo-flow',
  },
]

export default function Portfolio() {
  return (
    <section className="portfolio section" id="realisations">
      <div className="container">
        <div className="portfolio__heading" data-reveal="up">
          <SectionTitle
            eyebrow="Réalisations"
            icon="briefcase"
            title="Des concepts pensés pour les besoins réels."
            description="Les premiers projets réels d’AsosTech pourront compléter cette sélection."
          />
          <span className="demo-label">Projets de démonstration</span>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <TiltCard className="project-card" data-reveal="up" key={project.title}>
              <div className={`project-card__visual ${project.type}`}>
                {project.type === 'demo-site' && (
                  <div className="mini-site"><div><i /><i /><i /></div><b /><span /><span /><span /></div>
                )}
                {project.type === 'demo-app' && (
                  <div className="mini-dashboard"><aside /><main><b /><div><i /><i /></div><div><i /><i /></div></main></div>
                )}
                {project.type === 'demo-flow' && (
                  <div className="mini-flow"><span>Entrée</span><i /><b>Règle</b><i /><span>Résultat</span></div>
                )}
              </div>
              <div className="project-card__body">
                <p>{project.category}</p>
                <h3>{project.title}</h3>
                <span>{project.text}</span>
                <div className="project-card__tag">Concept de démonstration</div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}
