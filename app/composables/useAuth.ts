// Wraps real login session (nuxt-auth-utils).
// The header, the dashboard guard and the dashboard layout all call useAuth(),
// so they keep working without changes.
export function useAuth() {
  const { loggedIn, user, clear } = useUserSession()

  const isLoggedIn = computed(() => loggedIn.value)

  const initials = computed(() =>
    (user.value?.name ?? '?')
      .trim()
      .split(/\s+/)
      .map((w) => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase(),
  )

  async function logout() {
    await clear()
    await navigateTo('/login')
  }

  return { user, isLoggedIn, initials, logout }
}