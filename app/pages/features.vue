<script setup lang="ts">
useHead({ title: 'Features | GeoShield' })

// Each feature is one object. Edit this list to change text or add a card.
const features = [
  {
    title: 'AI Risk Prediction',
    text: 'Machine learning models forecast landslide and flood risk from rainfall, slope and soil data.',
    color: 'text-brand',
    icon: 'M6 6h12v12H6z M9.5 9.5h5v5h-5z M9 3v3 M15 3v3 M9 18v3 M15 18v3 M3 9h3 M3 15h3 M18 9h3 M18 15h3',
  },
  {
    title: 'Satellite Image Analysis',
    text: 'Real-time satellite imagery is processed to track changes in land, water and vegetation.',
    color: 'text-sky-400',
    icon: 'M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0 M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18',
  },
  {
    title: 'GIS Risk Mapping',
    text: 'Colour-coded risk zones on an interactive map, from Low to Very High.',
    color: 'text-brand',
    icon: 'M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z M12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  },
  {
    title: 'Early Warning Alerts',
    text: 'Timely alerts for at-risk regions so communities can act before disaster strikes.',
    color: 'text-risk-high',
    icon: 'M6 16V11a6 6 0 1 1 12 0v5l2 2H4l2-2z M10 21h4',
  },
  {
    title: 'Watershed Monitoring',
    text: 'Keep track of water bodies and catchment areas across regions in one place.',
    color: 'text-sky-400',
    icon: 'M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z',
  },
  {
    title: 'Trend Analytics',
    text: 'Charts and trend lines show how risk is changing over days, months and seasons.',
    color: 'text-brand-teal',
    icon: 'M4 19V9m6 10V5m6 14v-7m6 7H2',
  },
]

const tech = [
  { name: 'Python', use: 'Model training and data processing' },
  { name: 'Remote Sensing', use: 'Satellite data collection' },
  { name: 'GIS', use: 'Spatial analysis and risk maps' },
  { name: 'Nuxt + Tailwind', use: 'The website you are looking at' },
]
</script>

<template>
  <div>
    <PageHeader
      label="OUR FEATURES"
      title="Smarter Insights. Greater Safety."
      text="Everything GeoShield offers to predict, monitor and respond to landslide and flood risk."
    />

    <!-- Feature cards -->
    <section class="mx-auto max-w-7xl px-6">
      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="feature in features"
          :key="feature.title"
          class="glass-card p-8 transition hover:-translate-y-1 hover:border-brand/40 hover:shadow-glow"
        >
          <svg
            class="h-12 w-12"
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
          <h3 class="mt-5 text-xl font-semibold text-white">{{ feature.title }}</h3>
          <p class="mt-2 text-sm text-slate-400">{{ feature.text }}</p>
        </div>
      </div>
    </section>

    <!-- Technology -->
    <section class="mx-auto max-w-7xl px-6 py-20">
      <h2 class="section-title text-center">Built With</h2>
      <div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div v-for="item in tech" :key="item.name" class="glass-card p-6 text-center">
          <h3 class="font-semibold text-brand">{{ item.name }}</h3>
          <p class="mt-2 text-sm text-slate-400">{{ item.use }}</p>
        </div>
      </div>
    </section>

    <!-- Call to action -->
    <section class="mx-auto max-w-7xl px-6 pb-20">
      <div class="glass-card flex flex-col items-center gap-6 p-10 text-center">
        <h2 class="text-2xl font-bold text-white md:text-3xl">See it in action</h2>
        <p class="max-w-lg text-slate-300">Open the dashboard to explore risk zones and live alerts.</p>
        <NuxtLink to="/dashboard" class="btn-primary">
          Explore Dashboard
          <span aria-hidden="true">→</span>
        </NuxtLink>
      </div>
    </section>
  </div>
</template>