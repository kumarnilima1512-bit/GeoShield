// Route middleware for the login and register pages.
// Logged-in users are sent straight to the dashboard.
// Usage inside a page: definePageMeta({ layout: 'auth', middleware: 'guest' })
export default defineNuxtRouteMiddleware(() => {
  const { loggedIn } = useUserSession()
  if (loggedIn.value) {
    return navigateTo('/dashboard')
  }
})