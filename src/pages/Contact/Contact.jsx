import { useState } from 'react'
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi'
import './Contact.css'

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSent(true)
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <section className="contact-page section reveal">
      <div className="container">
        <div className="section-title-wrap">
          <p className="eyebrow">Parlons de votre besoin</p>
          <h1>Contact</h1>
        </div>

        <div className="contact-grid">
          <form className="contact-form" onSubmit={handleSubmit}>
            <label htmlFor="name">Nom</label>
            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="6"
              value={formData.message}
              onChange={handleChange}
              required
            />

            <button type="submit" className="btn btn-primary">Envoyer</button>
            {sent && <p className="success-message">Merci, votre message a été envoyé.</p>}
          </form>

          <aside className="contact-info">
            <h2>Informations de contact</h2>
            <p>
              Nous répondons rapidement à vos demandes de devis et besoins de nettoyage.
            </p>
            <ul>
              <li>
                <FiPhone /> +221 77 176 25 46
              </li>
              <li>
                <FiMail /> contact@keurayib-nettoyage.com
              </li>
              <li>
                <FiMapPin /> Keur Ayib, Senegal
              </li>
            </ul>
          </aside>
        </div>

        <div className="map-placeholder" aria-label="Carte Keur Ayib">
          <iframe
            title="Keur Ayib map"
            src="https://www.google.com/maps?q=KEUR%20AYIB&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  )
}

export default Contact
