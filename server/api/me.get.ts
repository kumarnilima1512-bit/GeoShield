// GET /api/me
// Example of a protected API route: only a logged-in user can call it,
// and each user only ever receives their own data.
export default defineEventHandler(async (event) => {
  const { user } = await requireUserSession(event)

  const me = await db.orm.public.User
    .where({ id: user.id })
    .select('id', 'name', 'email', 'avatar', 'createdAt')
    .first()

  if (!me) {
    throw createError({ statusCode: 404, statusMessage: 'User not found.' })
  }
  return me
})