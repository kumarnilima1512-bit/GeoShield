// Tells TypeScript what the logged-in user object looks like inside the session.
declare module '#auth-utils' {
  interface User {
    id: number
    name: string
    email: string
    avatar?: string | null
  }
}

export {}