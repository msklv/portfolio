import Link from 'next/link'
import { getPosts } from '../../posts/get-posts'
import PostList from '../../../components/post-list'
import { tagLabel } from '../../../components/format'

export const dynamicParams = false

export async function generateStaticParams() {
  const posts = await getPosts()
  const allTags = new Set(posts.flatMap((post) => post.frontMatter.tags ?? []))
  return [...allTags].map((tag) => ({ tag }))
}

export async function generateMetadata({ params }) {
  const { tag } = await params
  return { title: `Статьи · ${tagLabel(tag)}` }
}

export default async function TagPage({ params }) {
  const { tag } = await params
  const filtered = (await getPosts()).filter((post) =>
    (post.frontMatter.tags ?? []).includes(tag)
  )

  return (
    <div className="page-body">
      <header className="page-head">
        <Link href="/posts" className="back-link">
          ← Все статьи
        </Link>
        <h1>{tagLabel(tag)}</h1>
        <p className="page-sub">{filtered.length} материалов с тегом #{tag}</p>
      </header>
      <PostList posts={filtered} />
    </div>
  )
}
