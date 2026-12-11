// POST /api/auth/verify-otp
// Step 2 of sign up. If the code is correct, the account is created and the user is logged in.
import { db } from '../../utils/db'
import { toSessionUser } from '../../utils/auth'
import { OTP_MAX_ATTEMPTS } from '../../utils/otp'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const email = String(body?.email ?? '').trim().toLowerCase()
  const code = String(body?.code ?? '').trim()

  if (!email || !/^\d{6}$/.test(code)) {
    throw createError({ statusCode: 400, statusMessage: 'Please enter the 6-digit code.' })
  }

  const pending = await db.orm.public.PendingSignup.first({ email })
  if (!pending) {
    throw createError({
      statusCode: 400,
      statusMessage: 'No sign up in progress for this email. Please register again.',
    })
  }

  if (pending.expiresAt.getTime() < Date.now()) {
    throw createError({
      statusCode: 400,
      statusMessage: 'This code has expired. Please request a new code.',
    })
  }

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

  try {
    const user = await db.orm.public.User.create({
      name: pending.name,
      email,
      passwordHash: pending.passwordHash,
      googleId: null,
      avatar: null,
    })
    await db.orm.public.PendingSignup.where({ email }).delete()
    await setUserSession(event, { user: toSessionUser(user) })
  } catch (error) {
    // 23505 is the PostgreSQL code for a unique constraint violation
    if ((error as { sqlState?: string }).sqlState === '23505') {
      throw createError({
        statusCode: 409,
        statusMessage: 'An account with this email already exists. Try logging in instead.',
      })
    }
    throw error
  }

  return { ok: true }
})