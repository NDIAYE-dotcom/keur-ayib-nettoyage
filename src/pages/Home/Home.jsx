import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { FiArrowRight, FiCheckCircle, FiShield, FiStar, FiZap } from 'react-icons/fi'
import './Home.css'

function Home() {
  const galleryRef = useRef(null)

  useEffect(() => {
    let rafId = null

    const updateGalleryShift = () => {
      rafId = null
      const galleryElement = galleryRef.current

      if (!galleryElement) {
        return
      }

      const rect = galleryElement.getBoundingClientRect()
      const viewportHeight = window.innerHeight
      const start = viewportHeight * 0.9
      const end = -rect.height * 0.2
      const rawProgress = (start - rect.top) / (start - end)
      const clampedProgress = Math.min(1, Math.max(0, rawProgress))
      const easedProgress =
        clampedProgress < 0.5
          ? 2 * clampedProgress * clampedProgress
          : 1 - Math.pow(-2 * clampedProgress + 2, 2) / 2
      const maxShift = window.innerWidth < 700 ? 24 : 48
      const lateralShift = (1 - easedProgress) * maxShift

      galleryElement.style.setProperty('--gallery-shift', `${lateralShift.toFixed(2)}px`)
    }

    const requestUpdate = () => {
      if (rafId !== null) {
        return
      }

      rafId = window.requestAnimationFrame(updateGalleryShift)
    }

    requestUpdate()
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)

    return () => {
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)

      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
      }
    }
  }, [])

  return (
    <>
      <section className="home-hero reveal">
        <div className="container hero-content">
          <p className="eyebrow">Service premium de nettoyage</p>
          <h1><span className="hero-title-float">Des espaces impeccables, une image qui inspire confiance.</span></h1>
          <p>
            Keur Ayib Nettoyage accompagne entreprises et particuliers avec des prestations
            rigoureuses, modernes et adaptées à chaque environnement.
          </p>
          <div className="hero-actions">
            <Link to="/services" className="btn btn-primary">
              Nos services <FiArrowRight />
            </Link>
            <Link to="/contact" className="btn btn-outline">
              Demander un devis
            </Link>
          </div>
        </div>
      </section>

      <section className="section reveal">
        <div className="container">
          <div className="section-title-wrap">
            <p className="eyebrow">Presentation</p>
            <h2>Une expertise sur mesure</h2>
          </div>
          <p className="lead-text">
            Notre equipe qualifiee utilise des methodes de nettoyage techniques et des produits
            performants pour garantir des lieux sains, accueillants et conformes aux standards
            professionnels.
          </p>

          <div
            ref={galleryRef}
            className="presentation-gallery"
            aria-label="Galerie presentation Keur Ayib"
          >
            <article className="gallery-card gallery-card-primary">
              <img src="/kbimg.png" alt="Intervention de nettoyage professionnel" />
            </article>
            <article className="gallery-card gallery-card-secondary">
              <img src="/kbimg1.png" alt="Equipe Keur Ayib en action" />
            </article>
          </div>
        </div>
      </section>

      <section className="section section-soft reveal">
        <div className="container">
          <div className="section-title-wrap">
            <p className="eyebrow">Services</p>
            <h2>Ce que nous proposons</h2>
          </div>

          <div className="services-visual-wrap">
            <figure className="services-visual-card">
              <img src="/kbimg2.png" alt="Services professionnels de nettoyage Keur Ayib" />
            </figure>
          </div>

          <div className="service-grid">
            {[
              'Nettoyage de bureaux',
              'Nettoyage residentiel',
              'Nettoyage apres chantier',
              'Nettoyage industriel',
              'Entretien général',
            ].map((service) => (
              <article key={service} className="service-item">
                <FiCheckCircle />
                <span>{service}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section reveal">
        <div className="container">
          <div className="section-title-wrap">
            <p className="eyebrow">Pourquoi nous choisir</p>
            <h2>Fiabilite, qualite et constance</h2>
          </div>
          <div className="benefits-grid">
            <article className="benefit-card">
              <FiShield />
              <h3>Interventions securisees</h3>
              <p>Des procédures strictes conformes aux normes d'hygiène et de sécurité.</p>
            </article>
            <article className="benefit-card">
              <FiZap />
              <h3>Exécution efficace</h3>
              <p>Des équipes réactives avec un suivi qualité sur chaque intervention.</p>
            </article>
            <article className="benefit-card">
              <FiStar />
              <h3>Exigence premium</h3>
              <p>Une finition soignée qui valorise votre espace et votre image.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="home-cta reveal">
        <div className="container cta-inner">
          <div>
            <h2>Prêts à confier vos espaces à des professionnels ?</h2>
            <p>Contactez-nous pour un accompagnement adapté à vos besoins.</p>
          </div>
          <Link to="/contact" className="btn btn-primary">
            Nous contacter <FiArrowRight />
          </Link>
        </div>
      </section>
    </>
  )
}

export default Home
