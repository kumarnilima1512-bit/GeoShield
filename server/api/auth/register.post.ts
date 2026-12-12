// POST /api/auth/register
import { readString } from '../../utils/validate'
import { db } from '../../utils/db'
import {
  OTP_RESEND_SECONDS,
  OTP_TTL_MS,
  emailDomainCanReceiveMail,
  generateOtp,
  sendOtpEmail,
} from '../../utils/otp'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const name = readString(body?.name, 80, 'Name')
  const email = readString(body?.email, 254, 'Email').toLowerCase()
  const password = readString(body?.password, 128, 'Password', { trim: false })

  if (!name || !email || !password) {
    throw createError({ statusCode: 400, statusMessage: 'Please fill in all the fields.' })
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    throw createError({ statusCode: 400, statusMessage: 'Please enter a valid email address.' })
  }
  if (password.length < 8) {
    throw createError({ statusCode: 400, statusMessage: 'Password must be at least 8 characters.' })
  }

  const existingUser = await db.orm.public.User.first({ email })
  if (existingUser) {
    throw createError({
      statusCode: 409,
      statusMessage: 'An account with this email already exists. Try logging in instead.',
    })
  }

  if (!(await emailDomainCanReceiveMail(email))) {
    throw createError({
      statusCode: 400,
      statusMessage: 'We could not find this email address. Please use a real email.',
    })
  }

  // Stop people from requesting codes again and again
  const pending = await db.orm.public.PendingSignup.first({ email })
  if (pending) {
    const waitMs = OTP_RESEND_SECONDS * 1000 - (Date.now() - pending.lastSentAt.getTime())
    if (waitMs > 0) {
      throw createError({
        statusCode: 429,
        statusMessage: `Please wait ${Math.ceil(waitMs / 1000)} seconds before requesting another code.`,
      })
    }
  }

  const code = generateOtp()
  const now = Date.now()
  const data = {
    name,
    passwordHash: await hashPassword(password),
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
    await sendOtpEmail(email, name, code)
  } catch (error) {
    // Do not keep a pending signup for an email that could not receive the code
    await db.orm.public.PendingSignup.where({ email }).delete()
    throw error
  }

  return { ok: true, email, resendAfter: OTP_RESEND_SECONDS }
})