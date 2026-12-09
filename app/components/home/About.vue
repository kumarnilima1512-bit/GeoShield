<script setup lang="ts">
// Each row is one object. Edit this list to change the text.
const points = [
  {
    title: 'Data-Driven Insights',
    text: 'Satellite imagery and terrain data turned into clear risk maps.',
    icon: 'M4 19V9m6 10V5m6 14v-7m6 7H2',
  },
  {
    title: 'Early Warnings',
    text: 'Alerts reach communities before disaster strikes.',
    icon: 'M6 16V11a6 6 0 1 1 12 0v5l2 2H4l2-2z M10 21h4',
  },
  {
    title: 'Sustainable Future',
    text: 'Protecting watersheds today for a greener tomorrow.',
    icon: 'M12 21c-4-3-7-6-7-10a7 7 0 0 1 14 0c0 4-3 7-7 10z M12 8v8 M12 12l3-3',
  },
]
</script>

<template>
  <section class="mx-auto max-w-7xl px-6 pb-20">
    <div class="glass-card grid items-center gap-10 p-8 lg:grid-cols-[1fr_2fr] lg:p-12">
      <!-- Left: text -->
      <div>
        <p class="flex items-center gap-3 text-xs font-semibold tracking-widest text-brand">
          ABOUT GEOSHIELD
          <span class="h-px w-16 bg-brand/40"></span>
        </p>
        <h2 class="mt-3 text-3xl font-bold text-white md:text-4xl">
          Protecting Lives.<br />
          <span class="text-brand">Preserving Nature.</span>
        </h2>
        <p class="mt-4 text-slate-300">
          GeoShield combines AI, GIS and remote sensing to monitor watersheds and warn
          communities about landslides and floods early.
        </p>
        <NuxtLink to="/about" class="btn-outline mt-8">
          Learn More
          <span aria-hidden="true">→</span>
        </NuxtLink>
      </div>

      <!-- Right: three points -->
      <div class="grid gap-6 sm:grid-cols-3">
        <div v-for="point in points" :key="point.title" class="text-center sm:text-left">
          <div class="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-brand/40 bg-brand/10 sm:mx-0">
            <svg
              class="h-7 w-7 text-brand"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path :d="point.icon" />
            </svg>
          </div>
          <h3 class="mt-4 font-semibold text-white">{{ point.title }}</h3>
          <p class="mt-2 text-sm text-slate-400">{{ point.text }}</p>
        </div>
      </div>
    </div>
  </section>
</template>