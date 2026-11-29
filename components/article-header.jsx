import Link from 'next/link'
import { formatDate, formatReadingTime, tagLabel } from './format'

/**
 * Шапка статьи: дата, время чтения и теги. Заменяет дефолтную мету
 * nextra-theme-blog (там печаталось «author: You» и английские даты).
 */
export default function ArticleHeader({ metadata = {} }) {
  const { title, date, tags, readingTime } = metadata
  const dateText = formatDate(date)
  const reading = formatReadingTime(readingTime)
  const tagList = tags ?? []

  return (
    <header className="article-head">
      {title ? <h1>{title}</h1> : null}
      {dateText || reading ? (
        <p className="article-meta">
          {dateText ? <time dateTime={new Date(date).toISOString()}>{dateText}</time> : null}
          {dateText && reading ? <span className="sep" aria-hidden="true" /> : null}
          {reading ? <span>{reading} чтения</span> : null}
        </p>
      ) : null}
      {tagList.length > 0 ? (
        <p className="article-tags">
          {tagList.map((tag) => (
            <Link key={tag} href={`/tags/${tag}`} className="tag">
              {tagLabel(tag)}
            </Link>
          ))}
        </p>
      ) : null}
    </header>
  )
}
