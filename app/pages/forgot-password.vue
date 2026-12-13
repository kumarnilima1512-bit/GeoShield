<script setup lang="ts">
// Two steps on one page: 1) enter email  2) enter the emailed code and a new password
useSeoMeta({ robots: 'noindex, nofollow' })
definePageMeta({ layout: 'auth', middleware: 'guest' })
useHead({ title: 'Forgot Password | GeoShield' })

const step = ref<'email' | 'reset'>('email')
const email = ref('')
const otp = ref('')
const password = ref('')
const confirmPassword = ref('')
// Each password box has its own show/hide switch
const showPassword = ref(false)
const showConfirm = ref(false)
const loading = ref(false)
const error = ref('')
const notice = ref('')

// "Resend code" countdown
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

function onOtpInput(event: Event) {
  otp.value = (event.target as HTMLInputElement).value.replace(/\D/g, '').slice(0, 6)
}

function goBackToEmail() {
  step.value = 'email'
  error.value = ''
  notice.value = ''
  password.value = ''
  confirmPassword.value = ''
  showPassword.value = false
  showConfirm.value = false
}

async function requestCode(isResend = false) {
  error.value = ''
  notice.value = ''

  const value = email.value.trim().toLowerCase()
  if (!/^\S+@\S+\.\S+$/.test(value)) {
    error.value = 'Please enter a valid email address.'
    return
  }

  loading.value = true
  try {
    const res = await $fetch<{ ok: boolean; resendAfter: number }>('/api/auth/forgot-password', {
      method: 'POST',
      body: { email: value },
    })
    email.value = value
    step.value = 'reset'
    otp.value = ''
    startCountdown(res.resendAfter)
    if (isResend) notice.value = 'If this account exists, a new code has been sent.'
  } catch (err) {
    error.value = getErrorMessage(err, 'Something went wrong. Please try again.')
  } finally {
    loading.value = false
  }
}

async function handleReset() {
  error.value = ''
  notice.value = ''

  if (!/^\d{6}$/.test(otp.value)) {
    error.value = 'Please enter the 6-digit code.'
    return
  }
  if (password.value.length < 8) {
    error.value = 'Password must be at least 8 characters.'
    return
  }
  if (password.value !== confirmPassword.value) {
    error.value = 'The two passwords do not match.'
    return
  }

  loading.value = true
  try {
    await $fetch('/api/auth/reset-password', {
      method: 'POST',
      body: { email: email.value, code: otp.value, password: password.value },
    })
    await navigateTo('/login?reset=1')
  } catch (err) {
    error.value = getErrorMessage(err, 'Could not reset the password. Please try again.')
  } finally {
    loading.value = false
  }
}

const inputClass =
  'w-full rounded-xl border border-white/20 bg-navy-950/50 py-3.5 px-4 text-white placeholder-slate-400 outline-none transition focus:border-brand focus:ring-1 focus:ring-brand'
const passwordInputClass = `${inputClass} pr-20` // extra space on the right for the Show / Hide button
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
        <h2 class="text-center text-3xl font-bold text-white">
          Reset <span class="text-brand">Password</span>
        </h2>

        <!-- ===== Step 1: email ===== -->
        <form v-if="step === 'email'" class="mt-6 space-y-4" novalidate @submit.prevent="requestCode()">
          <p class="text-center text-sm text-slate-300">
            Enter your account email and we will send you a 6-digit code.
          </p>
          <input
            v-model="email"
            type="email"
            autocomplete="email"
            maxlength="254"
            placeholder="Email Address"
            :class="inputClass"
          />

          <p v-if="error" class="rounded-lg border border-risk-veryhigh/40 bg-risk-veryhigh/10 px-3 py-2 text-sm text-red-300">
            {{ error }}
          </p>

          <button
            type="submit"
            :disabled="loading"
            class="btn-primary w-full justify-center py-3.5 text-base disabled:cursor-not-allowed disabled:opacity-70"
          >
            {{ loading ? 'Please wait…' : 'Send Code' }}
          </button>

          <p class="text-center text-sm text-slate-300">
            <NuxtLink to="/login" class="font-semibold text-brand hover:underline">← Back to login</NuxtLink>
          </p>
        </form>

        <!-- ===== Step 2: code + new password ===== -->
        <form v-else class="mt-6 space-y-4" novalidate @submit.prevent="handleReset">
          <p class="text-center text-sm text-slate-300">
            If an account exists for
            <span class="break-all font-semibold text-white">{{ email }}</span>,
            we sent a 6-digit code to it.
          </p>

          <input
            :value="otp"
            type="text"
            inputmode="numeric"
            autocomplete="one-time-code"
            maxlength="6"
            placeholder="••••••"
            aria-label="6-digit code"
            class="w-full rounded-xl border border-white/20 bg-navy-950/50 py-3.5 text-center text-2xl font-bold tracking-[0.6em] text-white placeholder-slate-500 outline-none transition focus:border-brand focus:ring-1 focus:ring-brand"
            @input="onOtpInput"
          />

          <!-- New password -->
          <div class="relative">
            <input
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              autocomplete="new-password"
              maxlength="128"
              placeholder="New Password (min 8 characters)"
              :class="passwordInputClass"
            />
            <button
              type="button"
              class="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-md px-2 py-1 text-xs font-semibold text-brand hover:underline"
              :aria-label="showPassword ? 'Hide password' : 'Show password'"
              @mousedown.prevent
              @click="showPassword = !showPassword"
            >
              {{ showPassword ? 'Hide' : 'Show' }}
            </button>
          </div>

          <!-- Confirm password -->
          <div class="relative">
            <input
              v-model="confirmPassword"
              :type="showConfirm ? 'text' : 'password'"
              autocomplete="new-password"
              maxlength="128"
              placeholder="Confirm New Password"
              :class="passwordInputClass"
            />
            <button
              type="button"
              class="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-md px-2 py-1 text-xs font-semibold text-brand hover:underline"
              :aria-label="showConfirm ? 'Hide password' : 'Show password'"
              @mousedown.prevent
              @click="showConfirm = !showConfirm"
            >
              {{ showConfirm ? 'Hide' : 'Show' }}
            </button>
          </div>

          <p v-if="notice" class="rounded-lg border border-brand/40 bg-brand/10 px-3 py-2 text-sm text-brand">
            {{ notice }}
          </p>
          <p v-if="error" class="rounded-lg border border-risk-veryhigh/40 bg-risk-veryhigh/10 px-3 py-2 text-sm text-red-300">
            {{ error }}
          </p>

          <button
            type="submit"
            :disabled="loading"
            class="btn-primary w-full justify-center py-3.5 text-base disabled:cursor-not-allowed disabled:opacity-70"
          >
            {{ loading ? 'Please wait…' : 'Change Password' }}
          </button>

          <div class="flex items-center justify-between text-sm">
            <button
              type="button"
              class="text-slate-300 transition hover:text-white"
              :disabled="loading"
              @click="goBackToEmail"
            >
              ← Change email
            </button>
            <button
              type="button"
              class="font-semibold text-brand hover:underline disabled:cursor-not-allowed disabled:text-slate-400 disabled:no-underline"
              :disabled="resendIn > 0 || loading"
              @click="requestCode(true)"
            >
              {{ resendIn > 0 ? `Resend code in ${resendIn}s` : 'Resend code' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </main>
</template>