// Re-exports the Prisma ORM 8 client so every server file can use `db`
// without writing long relative import paths (Nitro auto-imports exports from server/utils).
import { db as prismaDb } from '../../src/prisma/db'

export const db = prismaDb