import Link from 'next/link'
import { getPosts } from './get-posts'
import PostList from '../../components/post-list'
import { tagLabel } from '../../components/format'

export const metadata = {
  title: 'Статьи и выступления'
}

export default async function PostsPage() {
  const posts = await getPosts()
  const counts = Object.create(null)

  for (const post of posts) {
    for (const tag of post.frontMatter.tags ?? []) {
      counts[tag] ??= 0
      counts[tag] += 1
    }
  }

  const tags = Object.entries(counts).sort((a, b) => b[1] - a[1])

  return (
    <div className="page-body">
      <header className="page-head">
        <h1>Статьи и выступления</h1>
        <p className="page-sub">
          {posts.length} материалов: доклады на конференциях, авторские статьи и
          кейсы из практики.
        </p>
      </header>

      <nav className="tag-filter" aria-label="Фильтр по темам">
        <span className="tag tag--current">все</span>
        {tags.map(([tag, count]) => (
          <Link key={tag} href={`/tags/${tag}`} className="tag">
            {tagLabel(tag)}
            <span className="tag-count">{count}</span>
          </Link>
        ))}
      </nav>

      <PostList posts={posts} />
    </div>
  )
}
