<script setup lang="ts">
definePageMeta({ layout: 'auth' })
useHead({ title: 'Sign Up | GeoShield' })

const perks = [
  { label: 'Get real-time disaster risk alerts', icon: 'M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3Z M9 12l2 2 4-4' },
  { label: 'Explore interactive geospatial maps', icon: 'M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z M12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z' },
  { label: 'Save your predictions & track history', icon: 'M5 20V12 M12 20V6 M19 20V10' },
]

const form = reactive({ name: '', email: '', password: '', confirm: '' })
const show = ref(false)
const error = ref('')

function submit() {
  error.value = ''
  if (form.password.length < 8) {
    error.value = 'Password must be at least 8 characters.'
    return
  }
  if (form.password !== form.confirm) {
    error.value = 'Passwords do not match.'
    return
  }
  // TODO (Nilima): call the register API here
  console.log('Sign up:', { name: form.name, email: form.email })
  navigateTo('/login')
}

const input =
  'w-full rounded-xl border border-white/20 bg-navy-900/60 py-3 pl-11 pr-11 text-sm text-white placeholder-slate-400 outline-none transition focus:border-brand focus:ring-1 focus:ring-brand'
</script>

<template>
  <!-- Left -->
  <div>
    <h1 class="text-4xl font-extrabold leading-tight text-white md:text-6xl">
      Create Your <br /><span class="text-brand">Account</span>
    </h1>
    <p class="mt-4 max-w-sm text-lg text-slate-200">
      Join GeoShield and be a part of a safer, more prepared tomorrow.
    </p>

    <ul class="mt-10 space-y-5">
      <li v-for="p in perks" :key="p.label" class="flex items-center gap-4">
        <span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-brand/50 text-brand">
          <svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor"
               stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
            <path :d="p.icon" />
          </svg>
        </span>
        <span class="max-w-[12rem] text-sm text-slate-200">{{ p.label }}</span>
      </li>
    </ul>
  </div>

  <!-- Right: card -->
  <div class="mx-auto w-full max-w-md">
    <p class="mb-3 text-right text-sm text-slate-300">
      Already have an account?
      <NuxtLink to="/login" class="font-semibold text-brand hover:underline">Login →</NuxtLink>
    </p>

    <form class="glass-card border-brand/30 p-8" @submit.prevent="submit">
      <div class="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-brand/50 bg-brand/10 text-4xl text-brand">
        ＋
      </div>
      <h2 class="mt-4 text-center text-2xl font-bold text-white">Sign <span class="text-brand">Up</span></h2>
      <p class="mt-1 text-center text-sm text-slate-300">Create your account to access GeoShield</p>

      <div class="mt-8 space-y-4">
        <div class="relative">
          <span class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">👤</span>
          <input v-model="form.name" type="text" required placeholder="Full Name *" :class="input" />
        </div>
        <div class="relative">
          <span class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">✉</span>
          <input v-model="form.email" type="email" required placeholder="Email Address *" :class="input" />
        </div>
        <div class="relative">
          <span class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">🔒</span>
          <input v-model="form.password" :type="show ? 'text' : 'password'" required placeholder="Password *" :class="input" />
        </div>
        <div class="relative">
          <span class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">🔒</span>
          <input v-model="form.confirm" :type="show ? 'text' : 'password'" required placeholder="Confirm Password *" :class="input" />
          <button type="button" class="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
                  @click="show = !show">
            {{ show ? 'Hide' : 'Show' }}
          </button>
        </div>
      </div>

      <p v-if="error" class="mt-4 rounded-lg bg-risk-veryhigh/15 px-4 py-2 text-sm text-risk-veryhigh">{{ error }}</p>

      <button type="submit" class="btn-primary mt-6 w-full justify-center">Create Account →</button>

      <div class="my-5 flex items-center gap-4 text-sm text-slate-400">
        <span class="h-px flex-1 bg-white/15"></span> or <span class="h-px flex-1 bg-white/15"></span>
      </div>

      <button type="button" class="flex w-full items-center justify-center gap-3 rounded-full bg-white py-3 text-sm font-semibold text-navy-900 transition hover:bg-slate-200">
        <span class="font-bold text-blue-600">G</span> Sign up with Google
      </button>
      <button type="button" class="mt-3 flex w-full items-center justify-center gap-3 rounded-full border border-white/30 py-3 text-sm font-semibold text-white transition hover:border-brand hover:text-brand">
        Sign up with GitHub
      </button>

      <p class="mt-5 text-center text-xs text-slate-400">
        By signing up, you agree to our
        <a href="#" class="text-brand hover:underline">Terms of Service</a> and
        <a href="#" class="text-brand hover:underline">Privacy Policy</a>.
      </p>
    </form>
  </div>
</template>