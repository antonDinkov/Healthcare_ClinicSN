import { Link } from 'react-router-dom'
import { ArrowIcon } from '../components/Icons'
import { newsItems } from '../data/news'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

function News() {
  useDocumentTitle('Healthcare Clinic | News')

  return (
    <section className="page">
      <section className="section-heading reveal">
        <span className="eyebrow">News</span>
        <div>
          <h1>Clinic updates, community stories, and care improvements.</h1>
          <p>
            Browse the latest announcements and open each story through a semantic news URL generated from the article title.
          </p>
        </div>
      </section>

      <div className="news-list">
        {newsItems.map((item, index) => (
          <article key={item.id} className={`news-list-card reveal delay-${(index % 3) + 1}`}>
            <div className="news-meta">
              <span className="card-tag">{item.category}</span>
              <span>{item.publishedAt}</span>
              <span>{item.readTime}</span>
            </div>
            <h2>{item.title}</h2>
            <p>{item.summary}</p>
            <Link to={`/news/${item.slug}`} className="inline-link">
              Read more
              <ArrowIcon aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}

export default News
