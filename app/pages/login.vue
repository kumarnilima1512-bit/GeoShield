<script setup lang="ts">
definePageMeta({ layout: 'auth' })
useHead({ title: 'Login | GeoShield' })

const perks = [
  { label: 'View real-time risk analysis', icon: 'M5 20V12 M12 20V6 M19 20V10' },
  { label: 'Explore interactive geospatial maps', icon: 'M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z M12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z' },
  { label: 'Get early disaster warnings', icon: 'M6 16V11a6 6 0 1 1 12 0v5l2 2H4l2-2z M10 21h4' },
]

const form = reactive({ email: '', password: '', remember: false })
const showPassword = ref(false)

function submit() {
  // TODO (Nilima): call the login API here
  console.log('Login:', { email: form.email, remember: form.remember })
  navigateTo('/dashboard')
}

const input =
  'w-full rounded-xl border border-white/20 bg-navy-900/60 py-3 pl-11 pr-11 text-sm text-white placeholder-slate-400 outline-none transition focus:border-brand focus:ring-1 focus:ring-brand'
</script>

<template>
  <!-- Left -->
  <div>
    <h1 class="text-4xl font-extrabold text-white md:text-6xl">
      Welcome <span class="text-brand">Back!</span>
    </h1>
    <p class="mt-4 max-w-sm text-lg text-slate-200">
      Sign in to access your personalized disaster prediction dashboard.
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

    <p class="mt-12 hidden -rotate-6 font-serif text-2xl italic text-slate-200 lg:block">
      Together for a <br /> <span class="text-brand-teal">Safer Tomorrow</span>
    </p>
  </div>

  <!-- Right: card -->
  <form class="glass-card mx-auto w-full max-w-md border-brand/30 p-8" @submit.prevent="submit">
    <div class="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-brand/50 bg-brand/10 text-4xl text-brand">
      👤
    </div>
    <h2 class="mt-4 text-center text-2xl font-bold text-white">
      Login to <span class="text-brand">GeoShield</span>
    </h2>
    <p class="mt-1 text-center text-sm text-slate-300">Enter your credentials to continue</p>

    <div class="mt-8 space-y-4">
      <div class="relative">
        <span class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">✉</span>
        <input v-model="form.email" type="email" required placeholder="Email Address" :class="input" />
      </div>
      <div class="relative">
        <span class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">🔒</span>
        <input v-model="form.password" :type="showPassword ? 'text' : 'password'" required placeholder="Password" :class="input" />
        <button type="button" class="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
                @click="showPassword = !showPassword">
          {{ showPassword ? 'Hide' : 'Show' }}
        </button>
      </div>
    </div>

    <div class="mt-4 flex items-center justify-between text-sm">
      <label class="flex items-center gap-2 text-slate-300">
        <input v-model="form.remember" type="checkbox" class="h-4 w-4 accent-green-400" /> Remember Me
      </label>
      <a href="#" class="text-brand hover:underline">Forgot Password?</a>
    </div>

    <button type="submit" class="btn-primary mt-6 w-full justify-center">Login →</button>

    <div class="my-5 flex items-center gap-4 text-sm text-slate-400">
      <span class="h-px flex-1 bg-white/15"></span> or <span class="h-px flex-1 bg-white/15"></span>
    </div>

    <button type="button" class="flex w-full items-center justify-center gap-3 rounded-full bg-white py-3 text-sm font-semibold text-navy-900 transition hover:bg-slate-200">
      <span class="font-bold text-blue-600">G</span> Continue with Google
    </button>

    <p class="mt-6 text-center text-sm text-slate-300">
      Don't have an account?
      <NuxtLink to="/signup" class="font-semibold text-brand hover:underline">Sign Up →</NuxtLink>
    </p>
  </form>
</template>