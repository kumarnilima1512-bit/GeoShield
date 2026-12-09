<script setup lang="ts">
// Nav links: add or remove pages here and the header updates itself
const links = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Features', to: '/features' },
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Research', to: '/research' },
  { label: 'Contact', to: '/contact' },
]

// Controls the mobile menu (open / closed)
const menuOpen = ref(false)
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-white/10 bg-navy-950/80 backdrop-blur">
    <div class="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
      <!-- Logo -->
      <NuxtLink to="/" class="flex items-center gap-3">
        <svg class="h-9 w-9" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3Z"
            fill="#0c1a2e"
            stroke="#4ade80"
            stroke-width="1.5"
          />
          <path d="M7 16l3.5-5 2.5 3 2-2.5L17 16H7Z" fill="#2dd4bf" />
        </svg>
        <span class="text-2xl font-bold text-white">Geo<span class="text-brand">Shield</span></span>
      </NuxtLink>

      <!-- Desktop navigation -->
      <nav class="hidden items-center gap-8 lg:flex">
        <NuxtLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="border-b-2 border-transparent pb-1 text-sm font-medium text-slate-300 transition hover:text-white"
          active-class="!border-brand !text-white"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>

      <!-- Live Alerts button (desktop) -->
      <NuxtLink
        to="/dashboard"
        class="hidden items-center gap-2 rounded-full border border-brand/60 px-4 py-2 text-sm font-medium text-white transition hover:bg-brand/10 lg:flex"
      >
        Live Alerts
        <span class="relative flex h-2.5 w-2.5">
          <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-75"></span>
          <span class="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand"></span>
        </span>
      </NuxtLink>
            <!-- Login button (desktop) -->
      <NuxtLink
        to="/login"
        class="hidden rounded-full border border-brand/60 px-4 py-2 text-sm font-medium text-white transition hover:bg-brand/10 lg:block"
      >
        Login
      </NuxtLink>

      <!-- Hamburger button (mobile) -->
      <button
        class="text-white lg:hidden"
        aria-label="Toggle menu"
        @click="menuOpen = !menuOpen"
      >
        <svg class="h-7 w-7" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path v-if="!menuOpen" stroke-linecap="round" d="M4 6h16M4 12h16M4 18h16" />
          <path v-else stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </div>

    <!-- Mobile menu -->
    <nav v-if="menuOpen" class="flex flex-col gap-1 border-t border-white/10 px-6 pb-4 lg:hidden">
      <NuxtLink
        v-for="link in links"
        :key="link.to"
        :to="link.to"
        class="py-3 text-slate-300 hover:text-white"
        active-class="!text-brand"
        @click="menuOpen = false"
      >
        {{ link.label }}
      </NuxtLink>
    </nav>
  </header>
</template>