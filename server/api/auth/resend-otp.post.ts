// POST /api/auth/resend-otp
// Sends a fresh code for a sign up that is waiting for verification.
import { db } from '../../utils/db'
import {
  OTP_RESEND_SECONDS,
  OTP_TTL_MS,
  generateOtp,
  sendOtpEmail,
} from '../../utils/otp'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const email = String(body?.email ?? '').trim().toLowerCase()

  const pending = email ? await db.orm.public.PendingSignup.first({ email }) : null
  if (!pending) {
    throw createError({
      statusCode: 400,
      statusMessage: 'No sign up in progress for this email. Please register again.',
    })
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