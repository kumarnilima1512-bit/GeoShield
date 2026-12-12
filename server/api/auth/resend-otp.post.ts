// POST /api/auth/resend-otp
// Sends a fresh code for a sign up that is waiting for verification.
import { db } from '../../utils/db'
import {
  OTP_RESEND_SECONDS,
  OTP_TTL_MS,
  RESET_MARKER,
  generateOtp,
  sendOtpEmail,
} from '../../utils/otp'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const email = String(body?.email ?? '').trim().toLowerCase().slice(0, 254)

  const pending = email ? await db.orm.public.PendingSignup.first({ email }) : null
  if (!pending) {
    throw createError({
      statusCode: 400,
      statusMessage: 'No sign up in progress for this email. Please register again.',
    })
  }

  // Password reset codes are re-sent from the forgot password page
  if (pending.passwordHash === RESET_MARKER) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Please use the password reset page for this code.',
    })
  }

  // A Google sign-in code can only be re-sent from the browser that started the Google flow
  if (pending.passwordHash === '') {
    const { pendingGoogle } = await getUserSession(event)
    if (pendingGoogle?.email !== email) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Your Google sign-in has expired. Please try again.',
      })
    }
  }

  const waitMs = OTP_RESEND_SECONDS * 1000 - (Date.now() - pending.lastSentAt.getTime())
  if (waitMs > 0) {
    throw createError({
      statusCode: 429,
      statusMessage: `Please wait ${Math.ceil(waitMs / 1000)} seconds before requesting another code.`,
    })
  }

  const code = generateOtp()
  const now = Date.now()

  await db.orm.public.PendingSignup.where({ email }).update({
    otpHash: await hashPassword(code),
    attempts: 0,
    expiresAt: new Date(now + OTP_TTL_MS),
    lastSentAt: new Date(now),
  })

  // An empty passwordHash marks a Google sign-in waiting for its code
  await sendOtpEmail(email, pending.name, code, pending.passwordHash === '' ? 'login' : 'signup')

  return { ok: true, resendAfter: OTP_RESEND_SECONDS }
})