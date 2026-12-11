import { db } from '../utils/db'

export default defineEventHandler(async () => {
  const result: Record<string, unknown> = {
    sessionPasswordOk: (process.env.NUXT_SESSION_PASSWORD?.length ?? 0) >= 32,
    databaseUrlSet: Boolean(process.env.DATABASE_URL),
    database: 'ok',
  }

  try {
    await db.orm.public.User.first({ email: 'test@example.com' })
  } catch (error: any) {
    const message = String(error?.message).replace(/postgres(ql)?:\/\/\S+/g, '[hidden]')
    result.database = { code: error?.code, message }
  }

  return result
})