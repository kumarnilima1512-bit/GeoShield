// POST /api/auth/reset-password
// Checks the emailed code and saves the new password.
import { db } from '../../utils/db'
import { readString } from '../../utils/validate'
import { OTP_MAX_ATTEMPTS, RESET_MARKER } from '../../utils/otp'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const email = readString(body?.email, 254, 'Email').toLowerCase()
  const code = readString(body?.code, 6, 'Code')
  const password = readString(body?.password, 128, 'Password', { trim: false })

  if (!email || !/^\d{6}$/.test(code)) {
    throw createError({ statusCode: 400, statusMessage: 'Please enter the 6-digit code.' })
  }
  if (password.length < 8) {
    throw createError({ statusCode: 400, statusMessage: 'Password must be at least 8 characters.' })
  }

  // One message for "no reset requested", "expired" and "unknown email"
  const invalid = () =>
    createError({
      statusCode: 400,
      statusMessage: 'This code is invalid or has expired. Please request a new one.',
    })

  const pending = await db.orm.public.PendingSignup.first({ email })
  if (!pending || pending.passwordHash !== RESET_MARKER) throw invalid()
  if (pending.expiresAt.getTime() < Date.now()) throw invalid()

  if (pending.attempts >= OTP_MAX_ATTEMPTS) {
    throw createError({
      statusCode: 429,
      statusMessage: 'Too many wrong attempts. Please request a new code.',
    })
  }

  const isCorrect = await verifyPassword(pending.otpHash, code)
  if (!isCorrect) {
    await db.orm.public.PendingSignup.where({ email }).update({ attempts: pending.attempts + 1 })
    const left = OTP_MAX_ATTEMPTS - pending.attempts - 1
    throw createError({
      statusCode: 400,
      statusMessage:
        left > 0
          ? `Incorrect code. ${left} attempt${left === 1 ? '' : 's'} left.`
          : 'Too many wrong attempts. Please request a new code.',
    })
  }

  const user = await db.orm.public.User.first({ email })
  if (!user) throw invalid()

  await db.orm.public.User.where({ id: user.id }).update({
    passwordHash: await hashPassword(password),
  })
  await db.orm.public.PendingSignup.where({ email }).delete() // a code works only once

  return { ok: true }
})