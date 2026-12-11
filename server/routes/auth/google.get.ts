// GET /auth/google
import { sendRedirect } from 'nuxt/server'
import { db } from '../../utils/db'
import { toSessionUser } from '../../utils/auth'

export default defineOAuthGoogleEventHandler({
  config: {
    scope: ['openid', 'email', 'profile'],
  },
  async onSuccess(event, { user: googleUser }) {
    if (!googleUser.email || !googleUser.email_verified) {
      return sendRedirect(event, '/login?error=google_unverified')
    }

    const email = String(googleUser.email).toLowerCase()
    let user = await db.orm.public.User.first({ email })

    if (!user) {
      // First time with this email: create the account
      user = await db.orm.public.User.create({
        name: googleUser.name || email.split('@')[0] || email,
        email,
        passwordHash: null,
        googleId: googleUser.sub,
        avatar: googleUser.picture ?? null,
      })
    } else if (!user.googleId) {
      // The email already has an email/password account: link Google to it
      const linked = await db.orm.public.User
        .where({ id: user.id })
        .update({
          googleId: googleUser.sub,
          avatar: user.avatar ?? googleUser.picture ?? null,
        })
      if (linked) user = linked
    }

    await setUserSession(event, { user: toSessionUser(user) })
    return sendRedirect(event, '/dashboard')
  },
  onError(event, error) {
    console.error('Google OAuth error:', error)
    return sendRedirect(event, '/login?error=google_failed')
  },
})