<script setup lang="ts">
const route = useRoute()

const links = [
  { label: 'Dashboard', to: '/dashboard', icon: 'M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9Z' },
  { label: 'Live Map', to: '/dashboard#map', icon: 'M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Z M9 4v14 M15 6v14' },
  { label: 'About', to: '/about', icon: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z M12 11v5 M12 8h.01' },
  { label: 'Research', to: '/research', icon: 'M4 5h16v11H4z M8 20h8 M12 16v4' },
  { label: 'Contact', to: '/contact', icon: 'M3 5h18v14H3z M3 7l9 6 9-6' },
]
</script>

<template>
  <div class="flex min-h-screen bg-navy-950">
    <!-- Sidebar (desktop) -->
    <aside class="sticky top-0 hidden h-screen w-56 shrink-0 flex-col border-r border-white/10 bg-navy-900 lg:flex">
      <NuxtLink to="/" class="flex flex-col items-center px-4 pb-4 pt-6">
        <svg class="h-14 w-14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3Z" fill="#0c1a2e" stroke="#4ade80" stroke-width="1.5" />
          <path d="M7 16l3.5-5 2.5 3 2-2.5L17 16H7Z" fill="#2dd4bf" />
        </svg>
        <span class="mt-2 text-2xl font-bold text-white">Geo<span class="text-brand">Shield</span></span>
        <span class="text-[10px] text-slate-400">Predict. Protect. Preserve.</span>
      </NuxtLink>

      <nav class="mt-4 space-y-1 px-3">
        <NuxtLink
          v-for="l in links"
          :key="l.label"
          :to="l.to"
          class="flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition"
          :class="route.fullPath === l.to
            ? 'bg-brand/20 text-white shadow-[inset_3px_0_0_#4ade80]'
            : 'text-slate-300 hover:bg-white/5 hover:text-white'"
        >
          <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"
               stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
            <path :d="l.icon" />
          </svg>
          {{ l.label }}
        </NuxtLink>
      </nav>

      <div class="mt-auto p-4">
        <div class="rounded-xl bg-[linear-gradient(160deg,#134e4a,#0c2a4a_60%,#07111f)] p-4 text-center">
          <p class="text-sm font-semibold text-brand">A Safer Tomorrow with GeoShield</p>
          <p class="mt-2 text-2xl">🌿</p>
        </div>
        <p class="mt-4 flex items-center gap-2 text-xs text-slate-300">
          <span class="h-2 w-2 rounded-full bg-brand"></span> System Online
        </p>
        <p class="mt-1 text-[11px] text-slate-500">Last Updated:<br />Dec 10, 2026</p>
      </div>
    </aside>

    <!-- Main -->
    <div class="min-w-0 flex-1">
      <!-- Mobile top links -->
      <nav class="flex items-center gap-5 overflow-x-auto border-b border-white/10 bg-navy-900 px-4 py-3 text-sm lg:hidden">
        <NuxtLink to="/" class="font-bold text-white">Geo<span class="text-brand">Shield</span></NuxtLink>
        <NuxtLink v-for="l in links" :key="l.label" :to="l.to" class="whitespace-nowrap text-slate-300">{{ l.label }}</NuxtLink>
      </nav>
      <slot />
    </div>
  </div>
</template>