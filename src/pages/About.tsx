import { CalendarIcon, HeartbeatIcon, ShieldIcon } from '../components/Icons'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

const values = [
  {
    title: 'Trust first',
    description: 'We make plans understandable so patients can make informed decisions with confidence.',
    icon: ShieldIcon,
  },
  {
    title: 'Care continuity',
    description: 'Our team coordinates visits and follow-ups so treatment stays connected across specialties.',
    icon: HeartbeatIcon,
  },
  {
    title: 'Access matters',
    description: 'Extended hours and digital intake reduce friction and help people get help sooner.',
    icon: CalendarIcon,
  },
]

function About() {
  useDocumentTitle('Healthcare Clinic | About')

  return (
    <section className="page">
      <section className="section-heading reveal">
        <span className="eyebrow">About</span>
        <div>
          <h1>A clinic built to feel calm, modern, and coordinated.</h1>
          <p>
            Healthcare Clinic combines primary care, urgent support, and patient education into a single accessible experience.
          </p>
        </div>
      </section>

      <div className="value-grid">
        {values.map((value, index) => {
          const Icon = value.icon

          return (
            <article key={value.title} className={`value-card reveal delay-${index + 1}`}>
              <Icon aria-hidden="true" />
              <h2>{value.title}</h2>
              <p>{value.description}</p>
            </article>
          )
        })}
      </div>

      <section className="story-panel reveal">
        <h2>Our approach</h2>
        <p>
          We combine structured visits, responsive communication, and a patient-friendly environment so every appointment feels intentional rather than rushed.
        </p>
      </section>
    </section>
  )
}

export default About
