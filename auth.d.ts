declare module '#auth-utils' {
  interface User {
    id: number
    name: string
    email: string
    avatar?: string | null
  }

  // Set after Google sign-in, until the emailed code is verified.
  // There is no `user` yet, so the person is NOT logged in.
  interface UserSession {
    pendingGoogle?: {
      email: string
      name: string
      googleId: string
      avatar: string | null
      sentAt: number // ms timestamp of the last code email
    }
  }
}

export {}