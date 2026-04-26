import { NavLink } from 'react-router-dom'
import { FiFacebook, FiInstagram, FiLinkedin } from 'react-icons/fi'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-brand">
            <img
              src="/Keur Ayib Nettoyage-05-01.png"
              alt="Logo Keur Ayib Nettoyage"
              className="footer-logo"
            />
          </div>
          <p className="footer-copy">Experts en nettoyage professionnel pour un cadre sain et durable.</p>
        </div>

        <div>
          <h3>Liens rapides</h3>
          <div className="footer-links">
            <NavLink to="/">Accueil</NavLink>
            <NavLink to="/about">À propos</NavLink>
            <NavLink to="/services">Services</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </div>
        </div>

        <div>
          <h3>Réseaux sociaux</h3>
          <div className="social-links">
            <a href="#" aria-label="Facebook">
              <FiFacebook />
            </a>
            <a href="#" aria-label="Instagram">
              <FiInstagram />
            </a>
            <a href="#" aria-label="LinkedIn">
              <FiLinkedin />
            </a>
          </div>
        </div>
      </div>

      <div className="copyright">© {new Date().getFullYear()} Keur Ayib Nettoyage. Tous droits réservés.</div>
    </footer>
  )
}

export default Footer
