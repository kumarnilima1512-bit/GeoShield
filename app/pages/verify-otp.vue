<script setup lang="ts">
// Code step for Google sign up / login. Reached from server/routes/auth/google.get.ts.
// (Email + password sign up has its own code step inside register.vue.)
// Only people who just came back from Google (session has `pendingGoogle`) can open this page.
definePageMeta({
  layout: 'auth',
  middleware: [
    'guest',
    () => {
      const { session } = useUserSession()
      if (!session.value?.pendingGoogle) return navigateTo('/login')
    },
  ],
})
useHead({ title: 'Verify Email | GeoShield' })

const { session, fetch: refreshSession, clear } = useUserSession()

const email = computed(() => session.value?.pendingGoogle?.email ?? '')
const otp = ref('')
const loading = ref(false)
const error = ref('')
const notice = ref('')

// "Resend code" countdown. The first code was sent when the person came back from Google.
const resendIn = ref(0)
let countdownTimer: ReturnType<typeof setInterval> | null = null

function startCountdown(seconds: number) {
  if (countdownTimer) clearInterval(countdownTimer)
  resendIn.value = Math.max(0, seconds)
  countdownTimer = setInterval(() => {
    resendIn.value = Math.max(0, resendIn.value - 1)
    if (resendIn.value === 0 && countdownTimer) {
      clearInterval(countdownTimer)
      countdownTimer = null
    }
  }, 1000)
}

onMounted(() => {
  const sentAt = session.value?.pendingGoogle?.sentAt ?? Date.now()
  startCountdown(60 - Math.floor((Date.now() - sentAt) / 1000))
})
onBeforeUnmount(() => {
  if (countdownTimer) clearInterval(countdownTimer)
})

function getErrorMessage(err: unknown, fallback: string): string {
  const e = err as {
    data?: { statusMessage?: string; message?: string }
    statusMessage?: string
  }
  return e?.data?.statusMessage || e?.data?.message || e?.statusMessage || fallback
}

// Keep only digits in the code box, max 6
function onOtpInput(event: Event) {
  otp.value = (event.target as HTMLInputElement).value.replace(/\D/g, '').slice(0, 6)
}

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
      body: { email: email.value, code: otp.value },
    })
    await refreshSession() // load the new logged-in session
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
      body: { email: email.value },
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

// Give up: forget the Google sign-in and go back to the login page
async function cancel() {
  await clear()
  await navigateTo('/login')
}
</script>

<template>
  <main class="relative min-h-screen overflow-hidden">
    <!-- ===== Background ===== -->
    <div class="pointer-events-none absolute inset-0">
      <div
        class="absolute inset-0 bg-cover bg-center"
        style="background-image: url('/about-landscape.jpg'), linear-gradient(135deg, #0b3b2e, #07111f)"
      ></div>
      <div class="absolute inset-0 bg-gradient-to-r from-navy-950/85 via-navy-950/55 to-navy-950/90"></div>
    </div>

    <div class="relative mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 py-10">
      <NuxtLink to="/" class="mb-6 flex items-center justify-center gap-2">
        <img src="/logo-full.jpg" alt="GeoShield" class="h-12 w-auto mix-blend-screen" />
        <span class="text-2xl font-bold text-white">Geo<span class="text-brand">Shield</span></span>
      </NuxtLink>

      <div class="rounded-3xl border border-brand/40 bg-navy-900/70 p-8 shadow-[0_0_60px_rgba(45,212,191,0.15)] backdrop-blur-md">
        <div class="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-brand/50 bg-navy-800/80 shadow-glow">
          <svg class="h-9 w-9 text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" />
            <path d="M3 7l9 6 9-6" />
          </svg>
        </div>

        <h2 class="mt-5 text-center text-3xl font-bold text-white">
          Verify <span class="text-brand">Email</span>
        </h2>
        <p class="mt-1 text-center text-sm text-slate-300">
          We sent a 6-digit code to
          <span class="break-all font-semibold text-white">{{ email }}</span>
        </p>

        <form class="mt-6 space-y-4" novalidate @submit.prevent="handleVerify">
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

          <p v-if="notice" class="rounded-lg border border-brand/40 bg-brand/10 px-3 py-2 text-sm text-brand">
            {{ notice }}
          </p>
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
              Verify &amp; Continue
              <span aria-hidden="true">→</span>
            </template>
          </button>

          <div class="flex items-center justify-between text-sm">
            <button
              type="button"
              class="text-slate-300 transition hover:text-white"
              :disabled="loading"
              @click="cancel"
            >
              ← Back to login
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
      </div>
    </div>
  </main>
</template>