<script setup lang="ts">
const REPO = 'https://github.com/kumarnilima1512-bit/GeoShield'
const year = new Date().getFullYear()

// Same pages as the navbar
const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Features', to: '/features' },
  { label: 'Contact', to: '/contact' },
]
</script>

<template>
  <footer class="border-t border-white/10 bg-navy-900">
    <div class="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-8 px-6 py-8 lg:grid-cols-[1.4fr_1fr_1fr] lg:gap-12 lg:py-12">
      <!-- Brand -->
      <div class="col-span-2 lg:col-span-1">
        <h3 class="text-lg font-semibold text-white">Follow Our Journey</h3>
        <p class="mt-1 max-w-xs text-sm text-slate-400">
          Stay updated with our latest research, projects and insights.
        </p>
        <NuxtLink to="/" class="mt-5 inline-flex items-center gap-3" aria-label="GeoShield home">
          <img src="/logo-full.jpg" alt="GeoShield" class="h-12 w-auto mix-blend-screen" />
          <span class="text-2xl font-bold text-white">Geo<span class="text-brand">Shield</span></span>
        </NuxtLink>
      </div>

      <!-- Quick links -->
      <div>
        <h3 class="mb-4 text-sm font-semibold text-white">Quick Links</h3>
        <ul class="space-y-2 text-sm text-slate-300">
          <li v-for="l in quickLinks" :key="l.to">
            <NuxtLink :to="l.to" class="flex max-w-[10rem] items-center justify-between hover:text-brand">
              {{ l.label }} <span class="text-slate-500">›</span>
            </NuxtLink>
          </li>
        </ul>
      </div>

      <!-- Connect -->
      <div>
        <h3 class="mb-4 text-sm font-semibold text-white">Connect With Us</h3>
        <ul class="space-y-3 text-xs text-slate-300 sm:text-sm">
          <li class="flex items-center gap-3">
            <svg class="h-5 w-5 shrink-0 text-slate-400" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
            <a href="mailto:geoshieldadmin@gmail.com" class="break-all hover:text-brand">geoshieldadmin@gmail.com</a>
          </li>
          <li class="flex items-center gap-3">
            <svg class="h-5 w-5 shrink-0 text-slate-400" fill="currentColor" viewBox="0 0 24 24">
              <path
                d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.7.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5Z"
              />
            </svg>
            <a :href="REPO" target="_blank" rel="noopener" class="hover:text-brand">GitHub</a>
          </li>
        </ul>
      </div>
    </div>

    <!-- Copyright -->
    <div class="border-t border-white/10 py-4 text-center text-xs text-slate-500">
      © {{ year }} GeoShield. All rights reserved.
    </div>
  </footer>
</template>