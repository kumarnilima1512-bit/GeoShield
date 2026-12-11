// POST /api/auth/login
export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const email = String(body?.email ?? '').trim().toLowerCase()
  const password = String(body?.password ?? '')

  if (!email || !password) {
    throw createError({ statusCode: 400, statusMessage: 'Please enter your email and password.' })
  }

  const user = await db.orm.public.User.first({ email })

  // The account was created with Google and has no password
  if (user && !user.passwordHash) {
    throw createError({
      statusCode: 400,
      statusMessage: 'This account uses Google sign-in. Please continue with Google.',
    })
  }

  // Same message for "no such user" and "wrong password" so attackers learn nothing
  if (!user || !(await verifyPassword(user.passwordHash!, password))) {
    throw createError({ statusCode: 401, statusMessage: 'Invalid email or password.' })
  }

  await setUserSession(event, { user: toSessionUser(user) })
  return { ok: true }
})