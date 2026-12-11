export function toSessionUser(user: {
  id: number
  name: string | null
  email: string
  avatar: string | null
}) {
  return {
    id: user.id,
    name: user.name || user.email.split('@')[0] || user.email,
    email: user.email,
    avatar: user.avatar,
  }
}