import type { TPost } from '@/src/types'

export type CoverImagePost = Pick<TPost, 'title' | 'thumbnail' | 'coverBlur'>

export function pickCoverPost(post: TPost): CoverImagePost {
  return {
    title: post.title,
    thumbnail: post.thumbnail,
    coverBlur: post.coverBlur,
  }
}
