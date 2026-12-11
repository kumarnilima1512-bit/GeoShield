// Temporary login state. backend will replace this later.
export function useAuth() {
  // Saved in a cookie so it survives a page refresh
  const user = useCookie<{ name: string; email: string } | null>('geoshield-user', {
    default: () => null,
    maxAge: 60 * 60 * 24 * 7,
    sameSite: 'lax',
  })

  const isLoggedIn = computed(() => !!user.value)

  const initials = computed(() =>
    (user.value?.name ?? '?')
      .split(' ')
      .map((w) => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase(),
  )

  function login(u: { name: string; email: string }) {
    user.value = u
  }

  async function logout() {
    user.value = null
    await navigateTo('/login')
  }

  return { user, isLoggedIn, initials, login, logout }
}