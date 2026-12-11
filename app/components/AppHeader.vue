<script setup lang="ts">
// Nav links: add or remove pages here and the header updates itself
const { isLoggedIn } = useAuth()
const links = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Features', to: '/features' },
  { label: 'Dashboard', to: '/dashboard' },
  // { label: 'Research', to: '/research' },
  { label: 'Contact', to: '/contact' },
]

// Controls the mobile menu (open / closed)
const menuOpen = ref(false)
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-white/10 bg-navy-950/80 backdrop-blur">
    <div class="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
      <!-- Logo -->
            <!-- Logo -->
      <NuxtLink to="/" class="flex items-center gap-3" aria-label="GeoShield home">
        <img src="/logo-full.jpg" alt="GeoShield" class="h-12 w-auto" />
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

           <!-- Right side: Login / Sign Up, or Dashboard once logged in -->
      <div class="hidden items-center gap-3 lg:flex">
        <NuxtLink v-if="isLoggedIn" to="/dashboard" class="btn-primary !px-5 !py-2 text-sm">
          Dashboard
        </NuxtLink>
        <template v-else>
          <NuxtLink to="/login" class="text-sm font-medium text-slate-200 hover:text-white">Login</NuxtLink>
          <NuxtLink to="/register" class="btn-primary !px-5 !py-2 text-sm">Sign Up</NuxtLink>
        </template>
      </div>
      
            <!-- Login button (desktop) -->
      <!-- <NuxtLink
        to="/login"
        class="hidden rounded-full border border-brand/60 px-4 py-2 text-sm font-medium text-white transition hover:bg-brand/10 lg:block"
      >
        Login
      </NuxtLink> -->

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
       <!-- Mobile menu -->
    <nav v-if="menuOpen" class="flex flex-col gap-1 border-t border-white/10 px-6 pb-5 lg:hidden">
      <!-- The page links (this loop only draws the links) -->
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

      <!-- Login / Sign Up: OUTSIDE the loop, so it appears once, at the bottom -->
      <div v-if="!isLoggedIn" class="mt-3 grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
        <NuxtLink to="/login" class="btn-outline justify-center !py-2.5 text-sm" @click="menuOpen = false">
          Login
        </NuxtLink>
        <NuxtLink to="/register" class="btn-primary justify-center !py-2.5 text-sm" @click="menuOpen = false">
          Sign Up
        </NuxtLink>
      </div>
    </nav>
  </header>
</template>