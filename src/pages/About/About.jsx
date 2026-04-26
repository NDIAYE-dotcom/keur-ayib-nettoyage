import './About.css'

function About() {
  return (
    <div className="about-page section reveal">
      <div className="container">
        <div className="section-title-wrap">
          <p className="eyebrow">Entreprise</p>
          <h1>À propos</h1>
        </div>

        <div className="about-card">
          <p>
            Keur Ayib Nettoyage est une entreprise spécialisée dans les services professionnels de
            nettoyage, reconnue pour son expertise, son sérieux et son engagement envers la
            satisfaction de ses clients. Nous proposons des solutions de nettoyage complètes,
            adaptées aussi bien aux particuliers qu'aux entreprises, en mettant un point d'honneur
            à répondre efficacement à chaque besoin spécifique. Grâce à une équipe qualifiée, des
            méthodes modernes et l'utilisation de produits de qualité, nous garantissons des
            interventions rigoureuses et des résultats impeccables.
          </p>
          <p>
            Notre mission est de créer des environnements propres, sains et agréables à vivre,
            favorisant ainsi le bien-être, la productivité et une image positive des espaces que
            nous entretenons. Que ce soit pour des bureaux, des habitations, des locaux commerciaux
            ou des chantiers, Keur Ayib Nettoyage s'engage à offrir un service fiable, ponctuel et
            professionnel, en respectant les normes d'hygiène et de sécurité les plus strictes.
          </p>
        </div>

        <div className="about-grid">
          <article className="about-block">
            <h2>Vision</h2>
            <p>Être la référence sur le marché pour tout besoin de nettoyage technique.</p>
          </article>

          <article className="about-block">
            <h2>Objectif</h2>
            <p>
              Assurer un aspect agréable et un haut niveau de propreté pour prévenir les risques
              liés à l'hygiène.
            </p>
          </article>

          <article className="about-block">
            <h2>Valeurs</h2>
            <ul>
              <li>Engagement</li>
              <li>Innovation</li>
              <li>Esprit d'équipe</li>
              <li>Respect et intégrité</li>
              <li>Satisfaction client</li>
            </ul>
          </article>
        </div>

        <section className="team-carousel">
          <div className="carousel-container">
            <div className="carousel-track">
              <div className="carousel-item">
                <img src="/kbimg.png" alt="Membre de l'équipe 1" />
              </div>
              <div className="carousel-item">
                <img src="/kbimg1.png" alt="Membre de l'équipe 2" />
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default About
