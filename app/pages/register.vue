<script setup lang="ts">

useSeoMeta({ robots: 'noindex, nofollow' })

definePageMeta({ layout: 'auth', middleware: 'guest' }) // blank layout, no header or footer
useHead({ title: 'Sign Up | GeoShield' })

const { fetch: refreshSession } = useUserSession()

const form = reactive({ name: '', email: '', password: '', confirm: '' })
const show = reactive({ password: false, confirm: false })
const loading = ref(false)
const error = ref('')
const notice = ref('') 
// Sign up has two steps: 'form' (enter details) and 'otp' (enter the emailed code)
const step = ref<'form' | 'otp'>('form')
const pendingEmail = ref('') // the email the code was sent to (normalized by the server)
const otp = ref('')
const resendIn = ref(0) // seconds left before "Resend code" is allowed
let countdownTimer: ReturnType<typeof setInterval> | null = null

// The four input fields. To add a field, add one more line here.
const fields = [
  { key: 'name', label: 'Full Name *', type: 'text', auto: 'name',
    icon: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21c0-4 3.6-6 8-6s8 2 8 6' },
  { key: 'email', label: 'Email Address *', type: 'email', auto: 'email',
    icon: 'M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z M3 7l9 6 9-6' },
  { key: 'password', label: 'Password *', type: 'password', auto: 'new-password',
    icon: 'M6 11h12a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1z M7 11V8a5 5 0 0 1 10 0v3' },
  { key: 'confirm', label: 'Confirm Password *', type: 'password', auto: 'new-password',
    icon: 'M6 11h12a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1z M7 11V8a5 5 0 0 1 10 0v3' },
] as const

// Bullet points on the left
const perks = [
  { text: 'Get real-time disaster risk alerts', icon: 'M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6l7-3z M9 12l2 2 4-4' },
  { text: 'Explore interactive geospatial maps', icon: 'M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z M12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z' },
  { text: 'Save your predictions & track history', icon: 'M5 20V10 M12 20V4 M19 20v-7' },
]

// Reads the message the server sent with createError({ statusMessage })
function getErrorMessage(err: unknown, fallback: string): string {
  const e = err as {
    data?: { statusMessage?: string; message?: string }
    statusMessage?: string
  }
  return e?.data?.statusMessage || e?.data?.message || e?.statusMessage || fallback
}

function startCountdown(seconds: number) {
  if (countdownTimer) clearInterval(countdownTimer)
  resendIn.value = seconds
  countdownTimer = setInterval(() => {
    resendIn.value = Math.max(0, resendIn.value - 1)
    if (resendIn.value === 0 && countdownTimer) {
      clearInterval(countdownTimer)
      countdownTimer = null
    }
  }, 1000)
}

onBeforeUnmount(() => {
  if (countdownTimer) clearInterval(countdownTimer)
})

// Step 1: validate the form, then ask the server to email a code
async function handleRegister() {
  error.value = ''
  notice.value = ''

  if (!form.name.trim() || !form.email || !form.password || !form.confirm) {
    error.value = 'Please fill in all the fields.'
    return
  }
  if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
    error.value = 'Please enter a valid email address.'
    return
  }
  if (form.password.length < 8) {
    error.value = 'Password must be at least 8 characters.'
    return
  }
  if (form.password !== form.confirm) {
    error.value = 'Passwords do not match.'
    return
  }

  loading.value = true
  try {
    const res = await $fetch<{ ok: boolean; email: string; resendAfter: number }>('/api/auth/register', {
      method: 'POST',
      body: { name: form.name.trim(), email: form.email.trim(), password: form.password },
    })
    pendingEmail.value = res.email
    otp.value = ''
    step.value = 'otp'
    startCountdown(res.resendAfter)
  } catch (err) {
    error.value = getErrorMessage(err, 'Something went wrong. Please try again.')
  } finally {
    loading.value = false
  }
}

// Keep only digits in the code box, max 6
function onOtpInput(event: Event) {
  otp.value = (event.target as HTMLInputElement).value.replace(/\D/g, '').slice(0, 6)
}

// Step 2: send the code; the server creates the account and logs the user in
async function handleVerify() {
  error.value = ''
  notice.value = ''

  if (!/^\d{6}$/.test(otp.value)) {
    error.value = 'Please enter the 6-digit code.'
    return
  }

  loading.value = true
  try {
    await $fetch('/api/auth/verify-otp', {
      method: 'POST',
      body: { email: pendingEmail.value, code: otp.value },
    })
    await refreshSession() // load the new session into the app
    await navigateTo('/dashboard')
  } catch (err) {
    error.value = getErrorMessage(err, 'Could not verify the code. Please try again.')
  } finally {
    loading.value = false
  }
}

async function handleResend() {
  if (resendIn.value > 0 || loading.value) return
  error.value = ''
  notice.value = ''

  loading.value = true
  try {
    const res = await $fetch<{ ok: boolean; resendAfter: number }>('/api/auth/resend-otp', {
      method: 'POST',
      body: { email: pendingEmail.value },
    })
    otp.value = ''
    notice.value = 'A new code has been sent to your email.'
    startCountdown(res.resendAfter)
  } catch (err) {
    error.value = getErrorMessage(err, 'Could not resend the code. Please try again.')
  } finally {
    loading.value = false
  }
}

// Go back to the form to fix the email or other details
function backToForm() {
  step.value = 'form'
  otp.value = ''
  error.value = ''
  notice.value = ''
}
</script>

<template>
  <main class="relative min-h-screen overflow-hidden">
    <!-- ===== Background ===== -->
    <div class="pointer-events-none absolute inset-0">
      <!-- Photo on top, gradient underneath as a fallback while the photo loads -->
      <div
        class="absolute inset-0 bg-cover bg-center"
        style="background-image: url('/about-landscape.jpg'), linear-gradient(135deg, #0b3b2e, #07111f)"
      ></div>
      <div class="absolute inset-0 bg-gradient-to-r from-navy-950/85 via-navy-950/55 to-navy-950/90"></div>

      <!-- Earth horizon at the bottom, fading into the page -->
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

    <!-- Top right: already have an account (wide screens) -->
    <p class="absolute right-8 top-6 z-10 hidden text-sm text-slate-200 lg:block">
      Already have an account?
      <NuxtLink to="/login" class="ml-1 font-semibold text-brand hover:underline">Login →</NuxtLink>
    </p>

    <div class="relative mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-6 pb-10 pt-10 lg:grid-cols-2 lg:pt-28">
      <!-- ===== Left: text ===== -->
      <section class="hidden lg:block">
        <NuxtLink to="/" class="inline-flex items-center gap-3">
          <img src="/logo-full.jpg" alt="GeoShield" class="h-16 w-auto mix-blend-screen" />
          <div>
            <p class="text-3xl font-bold text-white">Geo<span class="text-brand">Shield</span></p>
            <p class="text-sm text-slate-200">Predict. Protect. Preserve.</p>
          </div>
        </NuxtLink>

        <h1 class="mt-12 text-5xl font-extrabold leading-tight text-white xl:text-6xl">
          Create Your <br />
          <span class="text-brand">Account</span>
        </h1>
        <p class="mt-4 max-w-sm text-lg text-slate-200">
          Join GeoShield and be a part of a safer, more prepared tomorrow.
        </p>

        <ul class="mt-9 space-y-5">
          <li v-for="perk in perks" :key="perk.text" class="flex items-center gap-4">
            <span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-brand/50 bg-navy-900/70">
              <svg class="h-6 w-6 text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path :d="perk.icon" />
              </svg>
            </span>
            <span class="max-w-[13rem] text-sm text-slate-100">{{ perk.text }}</span>
          </li>
        </ul>

        <p class="mt-20 max-w-[14rem] font-serif text-3xl italic leading-snug text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.8)]">
          Together for a Safer Tomorrow
        </p>
        <div class="mt-2 h-0.5 w-56 rounded-full bg-gradient-to-r from-brand to-transparent"></div>
      </section>

      <!-- ===== Right: sign up card ===== -->
      <section class="mx-auto w-full max-w-md">
        <!-- small logo on phones -->
        <NuxtLink to="/" class="mb-6 flex items-center justify-center gap-2 lg:hidden">
          <img src="/logo-full.jpg" alt="GeoShield" class="h-12 w-auto mix-blend-screen" />
          <span class="text-2xl font-bold text-white">Geo<span class="text-brand">Shield</span></span>
        </NuxtLink>

        <div class="rounded-3xl border border-brand/40 bg-navy-900/70 p-8 shadow-[0_0_60px_rgba(45,212,191,0.15)] backdrop-blur-md">
          <!-- Top icon: user-plus on the form step, envelope on the code step -->
          <div class="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-brand/50 bg-navy-800/80 shadow-glow">
            <svg v-if="step === 'form'" class="h-9 w-9 text-brand" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="10" cy="8" r="4" />
              <path d="M2 21c0-4.4 3.6-7 8-7s8 2.6 8 7H2z" />
              <path d="M19 6v6 M16 9h6" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none" />
            </svg>
            <svg v-else class="h-9 w-9 text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" />
              <path d="M3 7l9 6 9-6" />
            </svg>
          </div>

          <template v-if="step === 'form'">
            <h2 class="mt-5 text-center text-3xl font-bold text-white">
              Sign <span class="text-brand">Up</span>
            </h2>
            <p class="mt-1 text-center text-sm text-slate-300">Create your account to access GeoShield</p>
          </template>
          <template v-else>
            <h2 class="mt-5 text-center text-3xl font-bold text-white">
              Verify <span class="text-brand">Email</span>
            </h2>
            <p class="mt-1 text-center text-sm text-slate-300">
              We sent a 6-digit code to
              <span class="font-semibold text-white break-all">{{ pendingEmail }}</span>
            </p>
          </template>

          <!-- ===== Step 1: sign up form ===== -->
          <form v-if="step === 'form'" class="mt-6 space-y-4" novalidate @submit.prevent="handleRegister">
            <!-- The four fields, built from the list above -->
            <div v-for="f in fields" :key="f.key" class="relative">
              <svg class="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path :d="f.icon" />
              </svg>
              <input
                v-model="form[f.key]"
                :type="f.type === 'password' && show[f.key as 'password' | 'confirm'] ? 'text' : f.type"
                :autocomplete="f.auto"
                :placeholder="f.label"
                class="w-full rounded-xl border border-white/20 bg-navy-950/50 py-3.5 pl-12 text-white placeholder-slate-400 outline-none transition focus:border-brand focus:ring-1 focus:ring-brand"
                :class="f.type === 'password' ? 'pr-12' : 'pr-4'"
              />
              <!-- show / hide password -->
              <button
                v-if="f.type === 'password'"
                type="button"
                class="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-white"
                aria-label="Show or hide password"
                @click="show[f.key as 'password' | 'confirm'] = !show[f.key as 'password' | 'confirm']"
              >
                <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
                  <circle cx="12" cy="12" r="3" />
                  <path v-if="show[f.key as 'password' | 'confirm']" d="M3 3l18 18" />
                </svg>
              </button>
            </div>

            <!-- Error message -->
            <p v-if="error" class="rounded-lg border border-risk-veryhigh/40 bg-risk-veryhigh/10 px-3 py-2 text-sm text-red-300">
              {{ error }}
            </p>

            <!-- Create account -->
            <button
              type="submit"
              :disabled="loading"
              class="btn-primary w-full justify-center py-3.5 text-base disabled:cursor-not-allowed disabled:opacity-70"
            >
              <span v-if="loading">Sending code…</span>
              <template v-else>
                Create Account
                <span aria-hidden="true">→</span>
              </template>
            </button>

            <!-- or -->
            <div class="flex items-center gap-4 text-sm text-slate-300">
              <span class="h-px flex-1 bg-white/15"></span>
              or
              <span class="h-px flex-1 bg-white/15"></span>
            </div>

            <!-- Google -->
              <a
              href="/auth/google"
              class="flex w-full items-center justify-center gap-3 rounded-full bg-white py-3 font-semibold text-slate-800 transition hover:bg-slate-100"
            >
              <svg class="h-5 w-5" viewBox="0 0 48 48">
                <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" />
                <path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.1 5.5c4.3-4 6.8-9.9 6.8-16.9z" />
                <path fill="#FBBC05" d="M10.5 28.7a14.5 14.5 0 0 1 0-9.4l-7.9-6.1a24 24 0 0 0 0 21.6l7.9-6.1z" />
                <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.1-5.5c-2 1.4-4.6 2.3-8.8 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z" />
              </svg>
              Sign up with Google
            </a>

            <!-- GitHub -->
            <!-- <button
              type="button"
              class="flex w-full items-center justify-center gap-3 rounded-full border border-white/30 py-3 font-semibold text-white transition hover:border-brand hover:text-brand"
            >
              <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.7.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5Z" />
              </svg>
              Sign up with GitHub
            </button> -->
          </form>

          <!-- ===== Step 2: enter the emailed code ===== -->
          <form v-else class="mt-6 space-y-4" novalidate @submit.prevent="handleVerify">
            <input
              :value="otp"
              type="text"
              inputmode="numeric"
              autocomplete="one-time-code"
              maxlength="6"
              placeholder="••••••"
              aria-label="6-digit verification code"
              class="w-full rounded-xl border border-white/20 bg-navy-950/50 py-3.5 text-center text-2xl font-bold tracking-[0.6em] text-white placeholder-slate-500 outline-none transition focus:border-brand focus:ring-1 focus:ring-brand"
              @input="onOtpInput"
            />

            <!-- Success message -->
            <p v-if="notice" class="rounded-lg border border-brand/40 bg-brand/10 px-3 py-2 text-sm text-brand">
              {{ notice }}
            </p>

            <!-- Error message -->
            <p v-if="error" class="rounded-lg border border-risk-veryhigh/40 bg-risk-veryhigh/10 px-3 py-2 text-sm text-red-300">
              {{ error }}
            </p>

            <button
              type="submit"
              :disabled="loading || otp.length !== 6"
              class="btn-primary w-full justify-center py-3.5 text-base disabled:cursor-not-allowed disabled:opacity-70"
            >
              <span v-if="loading">Please wait…</span>
              <template v-else>
                Verify &amp; Create Account
                <span aria-hidden="true">→</span>
              </template>
            </button>

            <div class="flex items-center justify-between text-sm">
              <button
                type="button"
                class="text-slate-300 transition hover:text-white"
                :disabled="loading"
                @click="backToForm"
              >
                ← Change email
              </button>
              <button
                type="button"
                class="font-semibold text-brand hover:underline disabled:cursor-not-allowed disabled:text-slate-400 disabled:no-underline"
                :disabled="resendIn > 0 || loading"
                @click="handleResend"
              >
                {{ resendIn > 0 ? `Resend code in ${resendIn}s` : 'Resend code' }}
              </button>
            </div>
          </form>

          <p v-if="step === 'form'" class="mt-5 text-center text-xs leading-relaxed text-slate-300">
            By signing up, you agree to our
            <a href="#" class="text-brand hover:underline">Terms of Service</a>
            and
            <a href="#" class="text-brand hover:underline">Privacy Policy</a>.
          </p>

          <!-- Phones: the top-right link is hidden, so show it here -->
          <p class="mt-4 text-center text-sm text-slate-300 lg:hidden">
            Already have an account?
            <NuxtLink to="/login" class="font-semibold text-brand hover:underline">Login →</NuxtLink>
          </p>
        </div>
      </section>
    </div>
  </main>
</template>