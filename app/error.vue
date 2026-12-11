<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const is404 = computed(() => props.error?.statusCode === 404)

useHead({
  title: computed(() => (is404.value ? 'Page not found | GeoShield' : 'Something went wrong | GeoShield')),
})

// clearError() resets the error screen, then we go to the page we want
const goHome = () => clearError({ redirect: '/' })
const goDashboard = () => clearError({ redirect: '/dashboard' })
const goBack = () => {
  clearError()
  history.length > 1 ? history.back() : navigateTo('/')
}
</script>

<template>
  <main class="relative flex min-h-screen items-center justify-center overflow-hidden bg-navy-950 px-6 py-10 text-center">
    <!-- Background: Earth from space, fading into the page -->
    <div class="pointer-events-none absolute inset-0">
      <img
        src="/earth-horizon.jpg"
        alt=""
        class="absolute bottom-0 left-0 h-[70%] w-full object-cover object-bottom opacity-70"
        style="-webkit-mask-image: linear-gradient(to top, #000 40%, transparent 100%);
               mask-image: linear-gradient(to top, #000 40%, transparent 100%)"
      />
      <div class="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-950/60 to-navy-950/10"></div>
    </div>

    <div class="relative w-full max-w-xl">
      <NuxtLink to="/" class="mb-6 inline-flex items-center gap-2" @click.prevent="goHome">
        <img src="/logo-icon.jpg" alt="GeoShield" class="h-12 w-auto mix-blend-screen" />
        <span class="text-2xl font-bold text-white">Geo<span class="text-brand">Shield</span></span>
      </NuxtLink>

      <!-- Big number -->
      <p
        class="bg-gradient-to-b from-brand to-brand-teal bg-clip-text text-8xl font-extrabold leading-none text-transparent drop-shadow-[0_0_30px_rgba(74,222,128,0.35)] sm:text-9xl"
      >
        {{ is404 ? '404' : error.statusCode || 'Oops' }}
      </p>

      <h1 class="mt-5 text-2xl font-bold text-white sm:text-4xl">
        <template v-if="is404">Signal lost. <span class="text-brand">Page not found.</span></template>
        <template v-else>Something went <span class="text-brand">wrong.</span></template>
      </h1>

      <p class="mx-auto mt-4 max-w-md text-sm text-slate-300 sm:text-base">
        <template v-if="is404">
          The page you're looking for isn't on our map. It may have moved, or the link may be wrong.
        </template>
        <template v-else>
          We hit an unexpected problem. Please try again, and if it keeps happening, let the team know.
        </template>
      </p>

      <div class="mx-auto mt-3 h-1 w-24 rounded-full bg-gradient-to-r from-transparent via-brand to-transparent"></div>

      <!-- Buttons -->
      <div class="mt-8 grid grid-cols-2 gap-3 sm:flex sm:justify-center sm:gap-4">
        <button type="button" class="btn-primary justify-center !px-4 text-sm sm:!px-6 sm:text-base" @click="goHome">
          ⌂ Back to Home
        </button>
        <button type="button" class="btn-outline justify-center !px-4 text-sm sm:!px-6 sm:text-base" @click="goDashboard">
          Open Dashboard
        </button>
      </div>

      <button type="button" class="mt-5 text-sm text-slate-300 underline-offset-4 hover:text-brand hover:underline" @click="goBack">
        ← Go back to the previous page
      </button>

      <!-- Small technical note, handy when taking a screenshot for a bug report -->
      <p class="mt-8 text-xs text-slate-500">
        Error code {{ error.statusCode }}
        <span v-if="is404"> · requested path: {{ $route.fullPath }}</span>
      </p>
    </div>
  </main>
</template>