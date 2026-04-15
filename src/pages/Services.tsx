import { Link } from 'react-router-dom'
import { ArrowIcon, CalendarIcon, HeartbeatIcon, ShieldIcon } from '../components/Icons'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

const services = [
  {
    title: 'Primary care',
    description: 'Annual exams, sick visits, chronic condition management, and preventive care coordination.',
    icon: ShieldIcon,
  },
  {
    title: 'Same-day care',
    description: 'Fast access for urgent-but-not-emergency needs like flu symptoms, infections, and minor injuries.',
    icon: CalendarIcon,
  },
  {
    title: 'Wellness programs',
    description: 'Nutrition coaching, routine screenings, and recovery plans that support long-term health.',
    icon: HeartbeatIcon,
  },
]

function Services() {
  useDocumentTitle('Healthcare Clinic | Services')

  return (
    <section className="page">
      <section className="section-heading reveal">
        <span className="eyebrow">Services</span>
        <div>
          <h1>Clinical services built around accessibility and trust.</h1>
          <p>
            We keep visits focused, clear, and easy to navigate so patients can get the care they need without friction.
          </p>
        </div>
      </section>

      <div className="service-grid">
        {services.map((service, index) => {
          const Icon = service.icon

          return (
            <article key={service.title} className={`service-card reveal delay-${index + 1}`}>
              <span className="service-icon">
                <Icon aria-hidden="true" />
              </span>
              <h2>{service.title}</h2>
              <p>{service.description}</p>
            </article>
          )
        })}
      </div>

      <section className="cta-banner reveal">
        <div>
          <span className="eyebrow">Start here</span>
          <h2>Need help choosing the right visit?</h2>
          <p>Our team can help direct you to the right appointment type and get you scheduled quickly.</p>
        </div>
        <Link to="/contacts" className="button button-primary">
          Contact the clinic
          <ArrowIcon aria-hidden="true" />
        </Link>
      </section>
    </section>
  )
}

export default Services
