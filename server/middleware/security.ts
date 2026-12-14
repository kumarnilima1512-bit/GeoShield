// Runs on every request.
const IS_PROD = process.env.NODE_ENV === 'production'
const TRUST_PROXY = process.env.TRUST_PROXY === 'true'
const MINUTE = 60_000

// path -> how many requests one IP may make inside the time window
const LIMITS: Record<string, { max: number; windowMs: number }> = {
  '/api/auth/login': { max: 10, windowMs: 15 * MINUTE },
  '/api/auth/register': { max: 5, windowMs: 60 * MINUTE },
  '/api/auth/verify-otp': { max: 10, windowMs: 15 * MINUTE },
  '/api/auth/resend-otp': { max: 5, windowMs: 15 * MINUTE },
  '/api/auth/forgot-password': { max: 5, windowMs: 15 * MINUTE },
  '/api/auth/reset-password': { max: 10, windowMs: 15 * MINUTE },
  '/api/contact': { max: 5, windowMs: 60 * MINUTE },
  '/auth/google': { max: 20, windowMs: 15 * MINUTE },
}

const hits = new Map<string, { count: number; resetAt: number }>()
let lastSweep = 0

// Remove expired counters now and then so the Map does not grow forever
function sweep(now: number) {
  if (now - lastSweep < MINUTE) return
  lastSweep = now
  for (const [key, entry] of hits) {
    if (entry.resetAt <= now) hits.delete(key)
  }
}

export default defineEventHandler((event) => {
  const path = getRequestURL(event).pathname

  // ---- 1. Security headers ----
  const headers: Record<string, string> = {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY', // nobody can put GeoShield inside an iframe
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
  }
  if (IS_PROD) {
    headers['Strict-Transport-Security'] = 'max-age=31536000; includeSubDomains'
  }
  setResponseHeaders(event, headers)

  // Login related responses must never be stored by browsers or proxies
  if (path.startsWith('/api/auth/') || path === '/api/me' || path === '/api/_auth/session') {
    setResponseHeader(event, 'Cache-Control', 'no-store')
  }

  // ---- . CSRF: a state-changing API call must come from our own site ----
  const method = event.method
  if (path.startsWith('/api/') && !['GET', 'HEAD', 'OPTIONS'].includes(method)) {
    const origin = getRequestHeader(event, 'origin')
    if (origin) {
      const host = getRequestHost(event, { xForwardedHost: TRUST_PROXY })
      let originHost = ''
      try {
        originHost = new URL(origin).host
      } catch {
        // invalid Origin header: originHost stays empty and the request is blocked below
      }
      if (originHost !== host) {
        throw createError({ statusCode: 403, statusMessage: 'Cross-site request blocked.' })
      }
    }
  }

  // ---- Rate limit ----
  const rule = LIMITS[path]
  if (rule && method !== 'OPTIONS') {
    const now = Date.now()
    sweep(now)

    const ip = getRequestIP(event, { xForwardedFor: TRUST_PROXY }) || 'unknown'
    const key = `${ip}:${path}`
    let entry = hits.get(key)
    if (!entry || entry.resetAt <= now) {
      entry = { count: 0, resetAt: now + rule.windowMs }
      hits.set(key, entry)
    }
    entry.count++

    if (entry.count > rule.max) {
      setResponseHeader(event, 'Retry-After', Math.ceil((entry.resetAt - now) / 1000))
      throw createError({
        statusCode: 429,
        statusMessage: 'Too many requests. Please try again later.',
      })
    }
  }
})