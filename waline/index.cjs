const Application = require('@waline/vercel')

/**
 * Vercel Supabase Storage integration injects POSTGRES_HOST=db.*.supabase.co,
 * which often fails DNS on serverless (ENOTFOUND). Waline only reads individual
 * POSTGRES_* vars, not POSTGRES_URL — so parse the pooler URL when present.
 */
function configurePostgresFromSupabaseIntegration() {
  const connectionUrl =
    process.env.POSTGRES_URL_NON_POOLING ||
    process.env.POSTGRES_URL ||
    process.env.POSTGRES_PRISMA_URL

  if (!connectionUrl) return

  try {
    const parsed = new URL(connectionUrl.replace(/^postgres:\/\//, 'postgresql://'))

    process.env.POSTGRES_HOST = parsed.hostname
    process.env.POSTGRES_PORT = parsed.port || '5432'
    process.env.POSTGRES_USER = decodeURIComponent(parsed.username)
    process.env.POSTGRES_PASSWORD = decodeURIComponent(parsed.password)
    process.env.POSTGRES_DATABASE = parsed.pathname.replace(/^\//, '') || 'postgres'
    process.env.POSTGRES_SSL = 'true'
    if (!process.env.POSTGRES_PREFIX) process.env.POSTGRES_PREFIX = 'wl_'
  } catch (error) {
    console.error('Failed to parse Supabase Postgres URL:', error)
  }
}

function hostnameFromUrl(value) {
  if (!value) return null
  try {
    const url = value.startsWith('http') ? value : `https://${value}`
    return new URL(url).hostname
  } catch {
    return value.replace(/^https?:\/\//, '').split('/')[0] || null
  }
}

function getSecureDomains() {
  const domains = new Set(['localhost', '127.0.0.1'])

  if (process.env.SECURE_DOMAINS) {
    process.env.SECURE_DOMAINS.split(',')
      .map((d) => d.trim())
      .filter(Boolean)
      .forEach((d) => {
        const host = hostnameFromUrl(d)
        if (host) domains.add(host)
      })
  }

  const siteHost = hostnameFromUrl(process.env.SITE_URL)
  if (siteHost) domains.add(siteHost)

  const serverHost =
    hostnameFromUrl(process.env.SERVER_URL) ||
    hostnameFromUrl(process.env.VERCEL_URL)
  if (serverHost) domains.add(serverHost)

  return [...domains]
}

function getCommentPath(comment) {
  const raw = (comment.url || comment.pathname || '').trim()
  if (!raw) return ''

  if (raw.startsWith('http')) {
    try {
      return new URL(raw).pathname
    } catch {
      return raw
    }
  }

  return raw.startsWith('/') ? raw : `/${raw}`
}

configurePostgresFromSupabaseIntegration()

module.exports = Application({
  site: process.env.SITE_URL || 'http://localhost:3000',
  login: 'disable',
  meta: ['nick', 'mail'],
  requiredMeta: ['nick', 'mail'],
  secureDomains: getSecureDomains(),
  async preSave(comment) {
    const path = getCommentPath(comment)

    // Block drive-by spam on the Waline server URL (path is usually "/")
    if (!path.startsWith('/posts/')) {
      return { errmsg: 'Comments are only accepted on blog posts.' }
    }
  },
})
