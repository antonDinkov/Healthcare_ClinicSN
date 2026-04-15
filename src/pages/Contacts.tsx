import { ClockIcon, LocationIcon, MailIcon, PhoneIcon } from '../components/Icons'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

const contactCards = [
  {
    label: 'Phone',
    value: '(555) 018-2026',
    icon: PhoneIcon,
  },
  {
    label: 'Email',
    value: 'care@healthcareclinic.example',
    icon: MailIcon,
  },
  {
    label: 'Location',
    value: '14 Wellness Avenue, Downtown',
    icon: LocationIcon,
  },
  {
    label: 'Hours',
    value: 'Daily, 8am - 8pm',
    icon: ClockIcon,
  },
]

function Contacts() {
  useDocumentTitle('Healthcare Clinic | Contacts')

  return (
    <section className="page">
      <section className="section-heading reveal">
        <span className="eyebrow">Contacts</span>
        <div>
          <h1>Reach the clinic by phone, email, or in person.</h1>
          <p>
            Use the contact details below to book appointments, request records, or ask about services.
          </p>
        </div>
      </section>

      <div className="contact-grid">
        {contactCards.map((card, index) => {
          const Icon = card.icon

          return (
            <article key={card.label} className={`contact-card reveal delay-${index + 1}`}>
              <Icon aria-hidden="true" />
              <span>{card.label}</span>
              <strong>{card.value}</strong>
            </article>
          )
        })}
      </div>

      <section className="contact-form-panel reveal">
        <div>
          <span className="eyebrow">Request a callback</span>
          <h2>Tell us what you need and the clinic will follow up.</h2>
          <p>This form is a front-end placeholder for the future database-backed contact workflow.</p>
        </div>

        <form className="contact-form">
          <label>
            Name
            <input type="text" name="name" placeholder="Your full name" />
          </label>
          <label>
            Email
            <input type="email" name="email" placeholder="you@example.com" />
          </label>
          <label>
            Message
            <textarea name="message" rows={5} placeholder="How can we help?" />
          </label>
          <button type="button" className="button button-primary">
            Send request
          </button>
        </form>
      </section>
    </section>
  )
}

export default Contacts
