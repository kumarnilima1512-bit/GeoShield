<script setup lang="ts">
useSeoMeta({ robots: 'noindex, nofollow' })
// 'guest' middleware (app/middleware/guest.ts) sends already logged-in users to /dashboard
definePageMeta({ layout: 'auth', middleware: 'guest' })
useHead({ title: 'Login | GeoShield' })

const route = useRoute()
const { fetch: refreshSession } = useUserSession()

const email = ref('')
const password = ref('')
const remember = ref(false) 
const showPassword = ref(false)
const loading = ref(false)

// Show a message when the Google flow sends the user back here with ?error=...
const error = ref(
  route.query.error === 'google_failed'
    ? 'Google sign-in failed. Please try again.'
    : route.query.error === 'google_unverified'
      ? 'Your Google email address is not verified.'
      : route.query.error === 'google_otp_failed'
        ? 'We could not send the verification code. Please try again.'
        : ''
)
const success =
  route.query.reset === '1' ? 'Your password was changed. Please log in with your new password.' : ''

// The three bullet points on the left side
const perks = [
  { text: 'View real-time risk analysis', icon: 'M5 20V10 M12 20V4 M19 20v-7' },
  { text: 'Explore interactive geospatial maps', icon: 'M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z M12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z' },
  { text: 'Get early disaster warnings', icon: 'M6 16V11a6 6 0 1 1 12 0v5l2 2H4l2-2z M10 21h4' },
]

async function handleLogin() {
  error.value = ''

  if (!email.value || !password.value) {
    error.value = 'Please enter your email and password.'
    return
  }
  if (!/^\S+@\S+\.\S+$/.test(email.value)) {
    error.value = 'Please enter a valid email address.'
    return
  }

  loading.value = true
  try {
    // Calls server/api/auth/login.post.ts, which checks the password and sets the session cookie
    await $fetch('/api/auth/login', {
      method: 'POST',
      body: { email: email.value, password: password.value },
    })
    // Reload the session in the browser so useUserSession() knows the user is logged in
    await refreshSession()
    await navigateTo('/dashboard')
  } catch (e: any) {
    error.value = e?.data?.statusMessage || e?.statusMessage || 'Login failed. Please try again.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <main class="relative min-h-screen overflow-hidden">
    <!-- ===== Background ===== -->
    <div class="pointer-events-none absolute inset-0">
      <!-- Fallback gradient, visible only if the image fails to load -->
      <div class="absolute inset-0 bg-[linear-gradient(135deg,#0b3b2e,#07111f)]"></div>
      <!-- Landscape photo on top of the gradient -->
      <div class="absolute inset-0 bg-[url('/about-landscape.jpg')] bg-cover bg-center"></div>
      <div class="absolute inset-0 bg-gradient-to-r from-navy-950/85 via-navy-950/55 to-navy-950/90"></div>
      <div class="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-navy-950/80"></div>

      <!-- Earth horizon at the bottom: fades out at the top and right so it blends into the page -->
      <img
        src="/earth-horizon.jpg"
        alt=""
        class="absolute bottom-0 left-0 h-[65%] w-full object-cover object-bottom lg:w-[78%]"
        style="
          -webkit-mask-image: linear-gradient(to top, #000 45%, transparent 100%), linear-gradient(to right, #000 55%, transparent 100%);
          -webkit-mask-composite: source-in;
          mask-image: linear-gradient(to top, #000 45%, transparent 100%), linear-gradient(to right, #000 55%, transparent 100%);
          mask-composite: intersect;
        "
      />
    </div>

    <div class="relative mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-6 pb-10 pt-10 lg:grid-cols-2 lg:pt-28">
      <!-- ===== Left: welcome text ===== -->
      <section class="hidden lg:block">
        <NuxtLink to="/" class="inline-flex items-center gap-3">
          <img src="/logo-full.jpg" alt="GeoShield" class="h-16 w-auto mix-blend-screen" />
          <div>
            <p class="text-3xl font-bold text-white">Geo<span class="text-brand">Shield</span></p>
            <p class="text-sm text-slate-200">Predict. Protect. Preserve.</p>
          </div>
        </NuxtLink>

        <h1 class="mt-14 text-5xl font-extrabold text-white xl:text-6xl">
          Welcome <span class="text-brand">Back!</span>
        </h1>
        <p class="mt-4 max-w-sm text-lg text-slate-200">
          Sign in to access your personalized disaster prediction dashboard.
        </p>

        <ul class="mt-10 space-y-5">
          <li v-for="perk in perks" :key="perk.text" class="flex items-center gap-4">
            <span class="flex h-12 w-12 items-center justify-center rounded-full border border-brand/50 bg-navy-900/70">
              <svg class="h-6 w-6 text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path :d="perk.icon" />
              </svg>
            </span>
            <span class="max-w-[12rem] text-sm text-slate-100">{{ perk.text }}</span>
          </li>
        </ul>

        <p class="mt-24 max-w-[14rem] font-serif text-3xl italic leading-snug text-white">
          Together for a Safer Tomorrow
        </p>
        <div class="mt-2 h-0.5 w-56 rounded-full bg-gradient-to-r from-brand to-transparent"></div>
      </section>

      <!-- ===== Right: login card ===== -->
      <section class="mx-auto w-full max-w-md">
        <!-- small logo on phones (the left side is hidden there) -->
        <NuxtLink to="/" class="mb-6 flex items-center justify-center gap-2 lg:hidden">
          <img src="/logo-full.jpg" alt="GeoShield" class="h-12 w-auto mix-blend-screen" />
          <span class="text-2xl font-bold text-white">Geo<span class="text-brand">Shield</span></span>
        </NuxtLink>

        <div class="rounded-3xl border border-brand/40 bg-navy-900/70 p-8 shadow-[0_0_60px_rgba(45,212,191,0.15)] backdrop-blur-md">
          <!-- user icon -->
          <div class="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-brand/50 bg-navy-800/80 shadow-glow">
            <svg class="h-9 w-9 text-brand" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7H4z" />
            </svg>
          </div>

          <h2 class="mt-5 text-center text-2xl font-bold text-white">
            Login to <span class="text-brand">GeoShield</span>
          </h2>
          <p class="mt-1 text-center text-sm text-slate-300">Enter your credentials to continue</p>

          <form class="mt-7 space-y-4" novalidate @submit.prevent="handleLogin">
            <!-- Email -->
            <div class="relative">
              <svg class="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              <input
                v-model="email"
                type="email"
                autocomplete="email"
                placeholder="Email Address"
                class="w-full rounded-xl border border-white/20 bg-navy-950/50 py-3.5 pl-12 pr-4 text-white placeholder-slate-400 outline-none transition focus:border-brand focus:ring-1 focus:ring-brand"
              />
            </div>

            <!-- Password -->
            <div class="relative">
              <svg class="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <rect x="5" y="11" width="14" height="10" rx="2" />
                <path d="M8 11V8a4 4 0 0 1 8 0v3" />
              </svg>
              <input
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                autocomplete="current-password"
                placeholder="Password"
                class="w-full rounded-xl border border-white/20 bg-navy-950/50 py-3.5 pl-12 pr-12 text-white placeholder-slate-400 outline-none transition focus:border-brand focus:ring-1 focus:ring-brand"
              />
              <button
                type="button"
                class="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-white"
                :aria-label="showPassword ? 'Hide password' : 'Show password'"
                @click="showPassword = !showPassword"
              >
                <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
                  <circle cx="12" cy="12" r="3" />
                  <path v-if="showPassword" d="M3 3l18 18" />
                </svg>
              </button>
            </div>

            <!-- Remember / forgot -->
            <div class="flex items-center justify-between text-sm">
              <label class="flex cursor-pointer items-center gap-2 text-slate-200">
                <input v-model="remember" type="checkbox" class="h-4 w-4 rounded border-white/30 bg-transparent accent-emerald-400" />
                Remember Me
              </label>
              <NuxtLink to="/forgot-password" class="text-brand hover:underline">Forgot Password?</NuxtLink>
            </div>

            <!-- Success message (after a password reset) -->
            <p v-if="success" class="rounded-lg border border-brand/40 bg-brand/10 px-3 py-2 text-sm text-brand">
              {{ success }}
            </p>

            <!-- Error message -->
            <p v-if="error" class="rounded-lg border border-risk-veryhigh/40 bg-risk-veryhigh/10 px-3 py-2 text-sm text-red-300">
              {{ error }}
            </p>

            <!-- Login button -->
            <button
              type="submit"
              :disabled="loading"
              class="btn-primary w-full justify-center py-3.5 text-base disabled:cursor-not-allowed disabled:opacity-70"
            >
              <span v-if="loading">Signing in…</span>
              <template v-else>
                <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4 M10 17l5-5-5-5 M15 12H3" />
                </svg>
                Login
              </template>
            </button>

            <!-- or -->
            <div class="flex items-center gap-4 text-sm text-slate-300">
              <span class="h-px flex-1 bg-white/15"></span>
              or
              <span class="h-px flex-1 bg-white/15"></span>
            </div>

            <a
              href="/auth/google"
              class="flex w-full items-center justify-center gap-3 rounded-full bg-white py-3.5 font-semibold text-slate-800 transition hover:bg-slate-100"
            >
              <svg class="h-5 w-5" viewBox="0 0 48 48">
                <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" />
                <path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.1 5.5c4.3-4 6.8-9.9 6.8-16.9z" />
                <path fill="#FBBC05" d="M10.5 28.7a14.5 14.5 0 0 1 0-9.4l-7.9-6.1a24 24 0 0 0 0 21.6l7.9-6.1z" />
                <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.1-5.5c-2 1.4-4.6 2.3-8.8 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z" />
              </svg>
              Continue with Google
            </a>
          </form>

          <p class="mt-6 text-center text-sm text-slate-300">
            Don't have an account?
            <NuxtLink to="/register" class="font-semibold text-brand hover:underline">Sign Up →</NuxtLink>
          </p>
        </div>
      </section>
    </div>
  </main>
</template>