import Link from 'next/link'
import { formatMonth, tagLabel } from './format'

/**
 * Редакционный список постов: дата слева, заголовок и описание справа.
 * Используется на /posts, /tags/[tag] и в блоке «Статьи» на главной.
 */
export default function PostList({ posts, compact = false }) {
  return (
    <div className={compact ? 'post-list post-list--compact' : 'post-list'}>
      {posts.map((post) => {
        const { title, date, description, tags } = post.frontMatter
        return (
          <article className="post-item" key={post.route}>
            <Link href={post.route} className="post-link">
              <time className="post-date" dateTime={date}>
                {formatMonth(date)}
              </time>
              <div className="post-body">
                <h3 className="post-title">
                  {title}
                  <span className="arrow" aria-hidden="true">
                    ↗
                  </span>
                </h3>
                {description && !compact ? (
                  <p className="post-desc">{description}</p>
                ) : null}
                {tags?.length > 0 && !compact ? (
                  <p className="post-tags">
                    {tags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tagLabel(tag)}
                      </span>
                    ))}
                  </p>
                ) : null}
              </div>
            </Link>
          </article>
        )
      })}
    </div>
  )
}
