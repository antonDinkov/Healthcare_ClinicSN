import { Link, useParams } from 'react-router-dom'
import { ArrowIcon } from '../components/Icons'
import { getNewsItemBySlug, newsItems } from '../data/news'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

function NewsItem() {
  const { id } = useParams<{ id: string }>()
  const item = id ? getNewsItemBySlug(id) : undefined

  useDocumentTitle(item ? `Healthcare Clinic | ${item.title}` : 'Healthcare Clinic | News item not found')

  if (!item) {
    return (
      <section className="page page-empty reveal">
        <span className="eyebrow">News</span>
        <h1>That news article does not exist.</h1>
        <p>The requested article could not be found. Check the URL or return to the news list.</p>
        <Link to="/news" className="button button-primary">
          Back to news
          <ArrowIcon aria-hidden="true" />
        </Link>
      </section>
    )
  }

  const relatedItems = newsItems.filter((entry) => entry.slug !== item.slug).slice(0, 2)

  return (
    <article className="page page-article reveal">
      <span className="eyebrow">{item.category}</span>
      <h1>{item.title}</h1>
      <div className="article-meta">
        <span>{item.publishedAt}</span>
        <span>{item.readTime}</span>
        <span>{item.author}</span>
      </div>
      <p className="lead">{item.summary}</p>

      <div className="article-highlight">{item.highlight}</div>

      <div className="article-body">
        {item.content.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <section className="related-news">
        <h2>More clinic updates</h2>
        <div className="related-grid">
          {relatedItems.map((related) => (
            <Link key={related.id} to={`/news/${related.slug}`} className="related-card">
              <span className="card-tag">{related.category}</span>
              <strong>{related.title}</strong>
              <span>{related.summary}</span>
            </Link>
          ))}
        </div>
      </section>
    </article>
  )
}

export default NewsItem
