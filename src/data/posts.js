import postsData from './posts.json'

export const posts = postsData.posts

export const categories = postsData.categories

export const categoryCounts = posts.reduce((counts, post) => {
  counts[post.category] = (counts[post.category] ?? 0) + 1
  return counts
}, {})

export const siteInfo = postsData.siteInfo

export function formatDate(date) {
  return new Intl.DateTimeFormat('ar-EG', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(date))
}

export function formatNumber(value) {
  return new Intl.NumberFormat('ar-EG').format(value)
}
