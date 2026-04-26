import {
  FaBroom,
  FaBuilding,
  FaHouse,
  FaIndustry,
  FaScrewdriverWrench,
} from 'react-icons/fa6'
import './Services.css'

const services = [
  {
    icon: FaBuilding,
    title: 'Nettoyage de bureaux',
    description: 'Des espaces de travail propres et representatifs pour vos equipes et visiteurs.',
  },
  {
    icon: FaHouse,
    title: 'Nettoyage résidentiel',
    description: 'Un entretien détaillé de vos habitations, avec un haut niveau de finition.',
  },
  {
    icon: FaScrewdriverWrench,
    title: 'Nettoyage apres chantier',
    description: 'Remise en état complète après travaux pour une livraison impeccable.',
  },
  {
    icon: FaIndustry,
    title: 'Nettoyage industriel',
    description: 'Interventions techniques adaptées aux exigences des environnements industriels.',
  },
  {
    icon: FaBroom,
    title: 'Entretien général',
    description: 'Programmes d entretien réguliers et personnalisés selon vos besoins.',
  },
]

function Services() {
  return (
    <section className="services-page section reveal">
      <div className="container">
        <div className="section-title-wrap">
          <p className="eyebrow">Nos expertises</p>
          <h1>Services</h1>
        </div>

        <div className="services-grid">
          {services.map(({ icon: Icon, title, description }) => (
            <article key={title} className="service-card">
              <span className="service-icon">
                <Icon />
              </span>
              <h2>{title}</h2>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
