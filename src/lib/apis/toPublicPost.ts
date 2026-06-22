import type { TPost } from '@/src/types'

/** Strip server-only fields before sending posts to the client. */
export function toPublicPost(post: TPost): TPost {
  const { thumbnailSource: _source, ...publicPost } = post
  return publicPost
}

export function toPublicPosts(posts: TPost[]): TPost[] {
  return posts.map(toPublicPost)
}
