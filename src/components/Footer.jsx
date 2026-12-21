import Icon from './Icon'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <a className="brand brand--footer" href="#accueil" aria-label="AsosTech, retour en haut">
            <img className="brand__logo" src="/logo-at.png" alt="" />
            <span>Asos<span>Tech</span></span>
          </a>
          <p>Solutions numériques adaptées aux entreprises, aux commerçants et aux entrepreneurs.</p>
        </div>
        <div>
          <h3>Navigation</h3>
          <a href="#apropos">À propos</a>
          <a href="#services">Services</a>
          <a href="#realisations">Réalisations</a>
        </div>
        <div>
          <h3>Nos services</h3>
          <a href="#services">Création de sites web</a>
          <a href="#services">Applications & logiciels</a>
          <a href="#services">Automatisation</a>
          <a href="#services">Maintenance & assistance</a>
        </div>
        <div>
          <h3>Contact</h3>
          <p className="footer__note"><Icon name="mail" size={17} /> Coordonnées à venir</p>
        </div>
      </div>
      <div className="container footer__bottom">
        <p>© {new Date().getFullYear()} AsosTech. Tous droits réservés.</p>
        <a href="#accueil">Retour en haut ↑</a>
      </div>
    </footer>
  )
}
