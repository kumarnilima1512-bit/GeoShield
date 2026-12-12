// POST /api/auth/forgot-password
// Emails a 6-digit reset code if an account with this email exists.
// The answer is ALWAYS the same, so nobody can use this page to find out which emails are registered.
import { db } from '../../utils/db'
import { readString } from '../../utils/validate'
import {
  OTP_RESEND_SECONDS,
  OTP_TTL_MS,
  RESET_MARKER,
  generateOtp,
  sendOtpEmail,
} from '../../utils/otp'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const email = readString(body?.email, 254, 'Email').toLowerCase()

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    throw createError({ statusCode: 400, statusMessage: 'Please enter a valid email address.' })
  }

  const response = { ok: true, resendAfter: OTP_RESEND_SECONDS }

  const user = await db.orm.public.User.first({ email })

  // Hash a code for every request (even unknown emails) so the response time looks the same
  const code = generateOtp()
  const otpHash = await hashPassword(code)

  if (!user) return response

  // Do not send a new code if one was sent a moment ago
  const pending = await db.orm.public.PendingSignup.first({ email })
  if (
    pending &&
    pending.passwordHash === RESET_MARKER &&
    Date.now() - pending.lastSentAt.getTime() < OTP_RESEND_SECONDS * 1000
  ) {
    return response
  }

  const now = Date.now()
  const data = {
    name: user.name,
    passwordHash: RESET_MARKER,
    otpHash, // the code itself is never stored
    attempts: 0,
    expiresAt: new Date(now + OTP_TTL_MS),
    lastSentAt: new Date(now),
  }

  await db.orm.public.PendingSignup.upsert({
    create: { email, ...data },
    update: data,
    conflictOn: { email },
  })

  // Not awaited on purpose: waiting for the mail server would make this answer slower
  // for real accounts, and that difference could be used to detect registered emails.
  sendOtpEmail(email, user.name, code, 'reset').catch((error) => {
    console.error('Could not send the password reset code:', error)
  })

  return response
})