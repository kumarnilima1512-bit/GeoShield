// POST /api/auth/register
// Creates a new account with email and password, then logs the user in.
export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const name = String(body?.name ?? '').trim()
  const email = String(body?.email ?? '').trim().toLowerCase()
  const password = String(body?.password ?? '')

  if (!name || !email || !password) {
    throw createError({ statusCode: 400, statusMessage: 'Please fill in all the fields.' })
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    throw createError({ statusCode: 400, statusMessage: 'Please enter a valid email address.' })
  }
  if (password.length < 8) {
    throw createError({ statusCode: 400, statusMessage: 'Password must be at least 8 characters.' })
  }

  const existing = await db.orm.public.User.first({ email })
  if (existing) {
    throw createError({
      statusCode: 409,
      statusMessage: 'An account with this email already exists. Try logging in instead.',
    })
  }

  const passwordHash = await hashPassword(password)

  try {
    const user = await db.orm.public.User.create({
      name,
      email,
      passwordHash,
      googleId: null,
      avatar: null,
    })
    await setUserSession(event, { user: toSessionUser(user) })
  } catch (error) {
    // 23505 is the PostgreSQL error code for a unique constraint violation
    // (two sign-ups with the same email at the same moment).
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