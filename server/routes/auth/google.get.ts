// GET /auth/google
//email a 6-digit code first, and the session is created in /api/auth/verify-otp.
import { sendRedirect } from 'nuxt/server'
import { db } from '../../utils/db'
import {
  OTP_RESEND_SECONDS,
  OTP_TTL_MS,
  generateOtp,
  sendOtpEmail,
} from '../../utils/otp'

export default defineOAuthGoogleEventHandler({
  config: {
    scope: ['openid', 'email', 'profile'],
  },
  async onSuccess(event, { user: googleUser }) {
    if (!googleUser.email || !googleUser.email_verified) {
      return sendRedirect(event, '/login?error=google_unverified')
    }

    const email = String(googleUser.email).toLowerCase()
    const existing = await db.orm.public.User.first({ email })
    const name = existing?.name || googleUser.name || email.split('@')[0] || email

    // If a code for this Google sign-in was sent a moment ago (double click, back button),
    // do not send another one.
    const pending = await db.orm.public.PendingSignup.first({ email })
    const recentlySent =
      !!pending &&
      pending.passwordHash === '' && // an empty passwordHash marks a Google sign-in
      Date.now() - pending.lastSentAt.getTime() < OTP_RESEND_SECONDS * 1000

    let sentAt = pending?.lastSentAt.getTime() ?? Date.now()

    if (!recentlySent) {
      const code = generateOtp()
      const now = Date.now()
      const data = {
        name,
        passwordHash: '',
        otpHash: await hashPassword(code), // the code itself is never stored
        attempts: 0,
        expiresAt: new Date(now + OTP_TTL_MS),
        lastSentAt: new Date(now),
      }

      await db.orm.public.PendingSignup.upsert({
        create: { email, ...data },
        update: data,
        conflictOn: { email },
      })

      try {
        await sendOtpEmail(email, name, code, 'login')
        sentAt = now
      } catch (error) {
        console.error('Could not send the Google sign-in code:', error)
        await db.orm.public.PendingSignup.where({ email }).delete()
        return sendRedirect(event, '/login?error=google_otp_failed')
      }
    }

    // Remember who is waiting for a code. There is no `user` key, so the person is NOT logged in yet.
    await replaceUserSession(event, {
      pendingGoogle: {
        email,
        name,
        googleId: googleUser.sub,
        avatar: googleUser.picture ?? null,
        sentAt,
      },
    })

    return sendRedirect(event, '/verify-otp')
  },
  onError(event, error) {
    console.error('Google OAuth error:', error)
    return sendRedirect(event, '/login?error=google_failed')
  },
})