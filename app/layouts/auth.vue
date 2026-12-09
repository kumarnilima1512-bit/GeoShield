<template>
  <div class="relative min-h-screen overflow-hidden bg-navy-950">
    <!-- Background glow -->
    <div class="pointer-events-none absolute inset-0">
      <div class="absolute -left-40 top-20 h-[36rem] w-[36rem] rounded-full bg-sky-500/10 blur-3xl"></div>
      <div class="absolute -right-40 bottom-0 h-[36rem] w-[36rem] rounded-full bg-brand-teal/15 blur-3xl"></div>
    </div>

    <div class="relative mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-8">
      <!-- Top bar -->
      <div class="flex items-center justify-between">
        <NuxtLink to="/" class="flex items-center gap-3">
          <svg class="h-12 w-12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3Z" fill="#0c1a2e" stroke="#4ade80" stroke-width="1.5" />
            <path d="M7 16l3.5-5 2.5 3 2-2.5L17 16H7Z" fill="#2dd4bf" />
          </svg>
          <div>
            <p class="text-3xl font-bold leading-none text-white">Geo<span class="text-brand">Shield</span></p>
            <p class="mt-1 text-xs text-slate-300">Predict. Protect. Preserve.</p>
          </div>
        </NuxtLink>
        <slot name="topright" />
      </div>

      <!-- Page content -->
      <div class="grid flex-1 items-center gap-10 py-10 lg:grid-cols-2">
        <slot />
      </div>
    </div>
  </div>
</template>