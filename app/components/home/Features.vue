<script setup lang="ts">
// Each card is one object. Edit this list to change the text or add a card.
const features = [
  {
    title: 'AI Prediction',
    text: 'Leverage advanced ML to forecast landslide & flood risks.',
    color: 'text-brand',
    icon: 'M6 6h12v12H6z M9.5 9.5h5v5h-5z M9 3v3 M15 3v3 M9 18v3 M15 18v3 M3 9h3 M3 15h3 M18 9h3 M18 15h3',
  },
  {
    title: 'Satellite Image Analysis',
    text: 'Process real-time satellite data for accurate monitoring.',
    color: 'text-sky-400',
    icon: 'M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0 M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18',
  },
  {
    title: 'GIS Mapping',
    text: 'Visualize risk zones with interactive geospatial maps.',
    color: 'text-brand',
    icon: 'M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z M12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  },
  {
    title: 'Early Warning',
    text: 'Get timely alerts and save lives.',
    color: 'text-brand',
    icon: 'M6 16V11a6 6 0 1 1 12 0v5l2 2H4l2-2z M10 21h4',
  },
]
</script>

<template>
  <section class="mx-auto max-w-7xl px-6 py-20">
    <!-- Heading -->
    <div class="text-center">
      <p class="flex items-center justify-center gap-4 text-sm font-semibold text-brand">
        <span class="h-px w-12 bg-brand/40"></span>
        Our Key Features
        <span class="h-px w-12 bg-brand/40"></span>
      </p>
      <h2 class="section-title mt-3">Smarter Insights. Greater Safety.</h2>
    </div>

    <!-- Cards -->
    <div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <div
        v-for="feature in features"
        :key="feature.title"
        class="glass-card p-6 text-center transition hover:-translate-y-1 hover:border-brand/40 hover:shadow-glow"
      >
        <svg
          class="mx-auto h-12 w-12"
          :class="feature.color"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path :d="feature.icon" />
        </svg>
        <h3 class="mt-4 text-lg font-semibold text-white">{{ feature.title }}</h3>
        <p class="mt-2 text-sm text-slate-400">{{ feature.text }}</p>
      </div>
    </div>
  </section>
</template>