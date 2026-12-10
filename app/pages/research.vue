<script setup lang="ts">
useHead({ title: 'Research | GeoShield' })

// Edit these lists with your team's real information.
const sections = [
  {
    title: 'Datasets',
    color: 'text-sky-400',
    icon: 'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3Z M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6 M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6',
    items: [
      'Satellite imagery (Sentinel-2, Landsat)',
      'Rainfall and weather records',
      'Elevation and slope data (DEM)',
      'Historical landslide and flood events',
    ],
  },
  {
    title: 'Models',
    color: 'text-brand',
    icon: 'M6 6h12v12H6z M9.5 9.5h5v5h-5z M9 3v3 M15 3v3 M9 18v3 M15 18v3 M3 9h3 M3 15h3 M18 9h3 M18 15h3',
    items: [
      'Landslide susceptibility model',
      'Flood risk prediction model',
      'Feature engineering from GIS layers',
      'Accuracy and evaluation results',
    ],
  },
  {
    title: 'Publications',
    color: 'text-brand-teal',
    icon: 'M6 3h9l4 4v14H6z M14 3v5h5 M9 13h7 M9 17h7',
    items: [
      'Project report (7th semester)',
      'Literature review',
      'Methodology notes',
      'Presentation slides',
    ],
  },
]
</script>

<template>
  <div class="relative overflow-hidden">
    <div class="pointer-events-none absolute inset-0">
      <div class="absolute -right-32 -top-20 h-[36rem] w-[36rem] rounded-full bg-brand-teal/15 blur-3xl"></div>
    </div>

    <div class="relative mx-auto max-w-7xl px-6 py-16">
      <span class="inline-flex items-center gap-2 rounded-full border border-brand/40 px-4 py-2 text-sm text-white">
        <span class="text-brand">⚗</span> Research
      </span>
      <h1 class="mt-6 text-4xl font-extrabold text-white md:text-6xl">
        The Science Behind <span class="text-brand">GeoShield</span>
      </h1>
      <p class="mt-5 max-w-2xl text-lg text-slate-300">
        How we collect data, train our models and measure their accuracy.
      </p>
      <div class="mt-6 h-1 w-40 rounded-full bg-gradient-to-r from-brand-teal to-transparent"></div>

      <div class="mt-12 grid gap-6 md:grid-cols-3">
        <section v-for="s in sections" :key="s.title" class="glass-card p-6">
          <div class="flex h-12 w-12 items-center justify-center rounded-full border border-brand/40" :class="s.color">
            <svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                 stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
              <path :d="s.icon" />
            </svg>
          </div>
          <h2 class="mt-4 text-xl font-semibold text-white">{{ s.title }}</h2>
          <ul class="mt-4 space-y-2">
            <li v-for="i in s.items" :key="i" class="flex items-start gap-3 text-sm text-slate-300">
              <span class="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand text-[10px] font-bold text-navy-950">✓</span>
              {{ i }}
            </li>
          </ul>
        </section>
      </div>

      <div class="glass-card mt-10 flex flex-col items-center justify-between gap-4 p-6 text-center md:flex-row md:text-left">
        <p class="text-slate-300">
          <span class="font-semibold text-white">More coming soon.</span>
          Results and papers will be added here as the model team finishes training.
        </p>
        <NuxtLink to="/contact" class="btn-outline shrink-0">Get in Touch →</NuxtLink>
      </div>
    </div>
  </div>
</template>