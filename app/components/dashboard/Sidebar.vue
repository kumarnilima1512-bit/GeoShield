<script setup lang="ts">
defineProps<{ open: boolean }>()
const emit = defineEmits<{ close: [] }>()

const links = [
  { label: 'Dashboard', to: '/dashboard', icon: 'M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9z' },
  { label: 'Live Map', to: '/live-map', icon: 'M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2z M9 4v14 M15 6v14' },
  // { label: 'About', to: '/about', icon: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 11v5 M12 8h.01' },
  // { label: 'Research', to: '/research', icon: 'M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z M8 9h8 M8 13h8 M8 17h5' },
  // { label: 'Contact', to: '/contact', icon: 'M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z M3 7l9 6 9-6' },
]

// Set in the browser only, so server and browser times never clash
const updated = ref('')
onMounted(() => {
  updated.value =
    new Intl.DateTimeFormat('en-IN', {
      day: '2-digit', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit', hour12: false,
      timeZone: 'Asia/Kolkata',
    }).format(new Date()) + ' IST'
})
</script>

<template>
  <aside
    class="fixed inset-y-0 left-0 z-40 flex w-60 flex-col border-r border-white/10 bg-navy-900 transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0"
    :class="open ? 'translate-x-0' : '-translate-x-full'"
  >
    <!-- Logo -->
    <NuxtLink to="/" class="flex flex-col items-center px-4 pt-6 text-center" @click="emit('close')">
      <img src="/logo-full.jpg" alt="GeoShield" class="h-16 w-auto mix-blend-screen" />
      <span class="mt-1 text-2xl font-bold text-white">Geo<span class="text-brand">Shield</span></span>
      <span class="text-[11px] text-slate-300">Predict. Protect. Preserve.</span>
    </NuxtLink>

    <!-- Navigation -->
    <nav class="mt-6 space-y-1 px-3">
      <NuxtLink
        v-for="link in links"
        :key="link.to"
        :to="link.to"
        class="flex items-center gap-3 rounded-lg border-l-4 border-transparent px-3 py-3 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white"
        active-class="!border-brand !bg-brand/15 !text-white"
        @click="emit('close')"
      >
        <svg class="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
          <path :d="link.icon" />
        </svg>
        {{ link.label }}
      </NuxtLink>
    </nav>

    <!-- Bottom area -->
    <div class="mt-auto space-y-3 p-3">
      <div class="h-28 overflow-hidden rounded-xl bg-[linear-gradient(135deg,#0b3b2e,#0c1a2e)]">
        <img src="/about-landscape.jpg" alt="" class="h-full w-full object-cover opacity-90" />
      </div>

      <div class="rounded-xl border border-brand/30 bg-brand/10 p-3 text-center">
        <p class="text-sm font-semibold leading-snug text-brand">A Safer Tomorrow<br />with GeoShield</p>
      </div>

      <div class="px-1 text-xs text-slate-300">
        <p class="flex items-center gap-2">
          <span class="h-2 w-2 rounded-full bg-brand shadow-[0_0_8px_#4ade80]"></span>
          System Online
        </p>
        <p class="mt-1 text-slate-400">Last Updated:</p>
        <p class="text-slate-200">{{ updated || '…' }}</p>
      </div>
    </div>
  </aside>
</template>