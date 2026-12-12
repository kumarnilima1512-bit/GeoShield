// POST /api/auth/verify-otp
import { db } from '../../utils/db'
import { toSessionUser } from '../../utils/auth'
import { OTP_MAX_ATTEMPTS , RESET_MARKER } from '../../utils/otp'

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

  // Password reset codes must only be used on the reset page
  if (pending.passwordHash === RESET_MARKER) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Please use the password reset page for this code.',
    })
  }

  // An empty passwordHash marks a Google sign-in. Those must come from the browser
  // that started the Google flow (the session cookie remembers it).
  const isGoogleFlow = pending.passwordHash === ''
  const google = isGoogleFlow ? (await getUserSession(event)).pendingGoogle : undefined
  if (isGoogleFlow && (!google || google.email !== email)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Your Google sign-in has expired. Please try again.',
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
    let user = await db.orm.public.User.first({ email })

    if (!user) {
      user = await db.orm.public.User.create({
        name: pending.name,
        email,
        passwordHash: isGoogleFlow ? null : pending.passwordHash,
        googleId: google?.googleId ?? null,
        avatar: google?.avatar ?? null,
      })
    } else if (isGoogleFlow && !user.googleId) {
      // The email already had an email/password account: link Google to it
      const linked = await db.orm.public.User
        .where({ id: user.id })
        .update({
          googleId: google!.googleId,
          avatar: user.avatar ?? google!.avatar ?? null,
        })
      if (linked) user = linked
    } else if (!isGoogleFlow) {
      // Someone else finished signing up with this email while the code was pending
      throw createError({
        statusCode: 409,
        statusMessage: 'An account with this email already exists. Try logging in instead.',
      })
    }

    await db.orm.public.PendingSignup.where({ email }).delete()
    // replace (not merge) so the leftover `pendingGoogle` data is removed from the session
    await replaceUserSession(event, { user: toSessionUser(user) })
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