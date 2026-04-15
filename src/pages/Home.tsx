import { Link } from 'react-router-dom'
import heroImage from '../assets/hero.png'
import { ArrowIcon, CalendarIcon, HeartbeatIcon, ShieldIcon } from '../components/Icons'
import { newsItems } from '../data/news'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

function Home() {
  useDocumentTitle('Healthcare Clinic | Home')

  const featuredItems = newsItems.slice(0, 2)

  return (
    <section className="page page-home">
      <div className="hero-grid">
        <div className="hero-copy reveal">
          <span className="eyebrow">Modern clinic experience</span>
          <h1>Connected care for families, professionals, and seniors.</h1>
          <p className="lead">
            Book faster visits, follow care plans in one place, and stay informed with a clinic experience designed for clarity and speed.
          </p>

          <div className="hero-actions">
            <Link to="/services" className="button button-primary">
              Explore services
              <ArrowIcon aria-hidden="true" />
            </Link>
            <Link to="/news" className="button button-secondary">
              Read clinic news
            </Link>
          </div>

          <div className="metric-row">
            <article>
              <strong>24/7</strong>
              <span>Secure digital intake</span>
            </article>
            <article>
              <strong>12 min</strong>
              <span>Average check-in time</span>
            </article>
            <article>
              <strong>98%</strong>
              <span>Care plan satisfaction</span>
            </article>
          </div>
        </div>

        <div className="hero-visual reveal delay-1">
          <div className="hero-card">
            <img src={heroImage} alt="Clinic professional reviewing a digital patient chart" />
            <div className="hero-card-badge">
              <HeartbeatIcon aria-hidden="true" />
              <span>Same-day visits available</span>
            </div>
          </div>
        </div>
      </div>

      <section className="feature-grid">
        <article className="feature-card reveal delay-1">
          <ShieldIcon aria-hidden="true" />
          <h2>Protective care</h2>
          <p>Guidance, screenings, and treatment plans tailored to each stage of care.</p>
        </article>
        <article className="feature-card reveal delay-2">
          <CalendarIcon aria-hidden="true" />
          <h2>Flexible scheduling</h2>
          <p>Morning, evening, and same-day pathways help patients access care sooner.</p>
        </article>
        <article className="feature-card reveal delay-3">
          <HeartbeatIcon aria-hidden="true" />
          <h2>Ongoing support</h2>
          <p>Follow-ups and digital check-ins keep your treatment plan moving forward.</p>
        </article>
      </section>

      <section className="section-heading reveal">
        <span className="eyebrow">Latest updates</span>
        <div>
          <h2>News from the clinic</h2>
          <p>Important care updates, community announcements, and short reads from the clinic team.</p>
        </div>
      </section>

      <div className="news-preview-grid">
        {featuredItems.map((item) => (
          <article key={item.id} className="news-preview-card reveal">
            <span className="card-tag">{item.category}</span>
            <h3>{item.title}</h3>
            <p>{item.summary}</p>
            <Link to={`/news/${item.slug}`} className="inline-link">
              Read article
              <ArrowIcon aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Home
