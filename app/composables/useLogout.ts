export function useLogout() {
  const { clear } = useUserSession()
  const loggingOut = ref(false)

  async function logout() {
    if (loggingOut.value) return
    loggingOut.value = true
    try {
      await clear() //  removes session cookie 
      await navigateTo('/login')
    } catch (error) {
      console.error('Logout failed:', error)
    } finally {
      loggingOut.value = false
    }
  }

  return { logout, loggingOut }
}