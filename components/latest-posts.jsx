import { getPosts } from '../app/posts/get-posts'
import PostList from './post-list'

/** Последние материалы для главной: данные те же, что у /posts. */
export default async function LatestPosts({ limit = 4 }) {
  const posts = (await getPosts()).slice(0, limit)
  if (posts.length === 0) return null
  return <PostList posts={posts} compact />
}
