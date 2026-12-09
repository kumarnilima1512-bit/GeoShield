<script setup lang="ts">
const technologies = ['AI/ML', 'GIS', 'Remote Sensing', 'Python']

// Gets the current year automatically, so you never have to update it
const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-white/10 bg-navy-900">
    <div class="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-2 lg:grid-cols-4">
      <!-- Brand -->
      <div>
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
        <p class="mt-3 text-sm italic text-slate-400">For a Safer, Greener Tomorrow</p>
      </div>

      <!-- Technologies -->
      <div>
        <h3 class="mb-4 text-sm font-semibold text-white">Technologies</h3>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="tech in technologies"
            :key="tech"
            class="rounded-full border border-white/20 px-3 py-1 text-xs text-slate-300"
          >
            {{ tech }}
          </span>
        </div>
      </div>

      <!-- Contact -->
      <div>
        <h3 class="mb-4 text-sm font-semibold text-white">Connect With Us</h3>
        <ul class="space-y-3 text-sm text-slate-300">
          <li class="flex items-center gap-3">
            <svg class="h-5 w-5 text-slate-400" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
            <a href="mailto:geoshield@example.com" class="hover:text-brand">geoshield@example.com</a>
          </li>
          <li class="flex items-center gap-3">
            <svg class="h-5 w-5 text-slate-400" fill="currentColor" viewBox="0 0 24 24">
              <path
                d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.7.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5Z"
              />
            </svg>
            <a
              href="https://github.com/kumarnilima1512-bit/GeoShield"
              target="_blank"
              rel="noopener"
              class="hover:text-brand"
            >
              GitHub
            </a>
          </li>
        </ul>
      </div>

      <!-- Quote -->
      <div class="flex items-center lg:justify-end">
        <p class="max-w-[14rem] font-serif text-lg italic leading-snug text-brand-teal">
          Together for a Disaster Resilient World
        </p>
      </div>
    </div>

    <!-- Copyright -->
    <div class="border-t border-white/10 py-4 text-center text-xs text-slate-500">
      © {{ year }} GeoShield. All rights reserved.
    </div>
  </footer>
</template>