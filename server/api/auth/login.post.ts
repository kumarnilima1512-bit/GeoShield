// POST /api/auth/login
import { readString } from '../../utils/validate'
export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const email = readString(body?.email, 254, 'Email').toLowerCase()
  const password = readString(body?.password, 128, 'Password', { trim: false })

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

  if (!user) {
    // Do the same slow password check even when the email does not exist,
    // so response time does not reveal which emails are registered.
    dummyHash ??= await hashPassword('geoshield-timing-protection')
    await verifyPassword(dummyHash, password)
    throw createError({ statusCode: 401, statusMessage: 'Invalid email or password.' })
  }

  // Same message for "no such user" and "wrong password" so attackers learn nothing
  if (!(await verifyPassword(user.passwordHash!, password))) {
    throw createError({ statusCode: 401, statusMessage: 'Invalid email or password.' })
  }

  await setUserSession(event, { user: toSessionUser(user) })
  return { ok: true }
})

let dummyHash: string | undefined