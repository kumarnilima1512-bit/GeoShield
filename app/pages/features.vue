<script setup lang="ts">
useHead({ title: 'Features | GeoShield' })

// Each card is one object. Edit the text or add a card here.
const features = [
  {
    title: 'AI-Powered Prediction',
    text: 'Leverage advanced machine learning models to predict landslide and flood risks with high accuracy.',
    points: ['Real-time Analysis', 'High Accuracy', 'Data-Driven Insights'],
    color: 'text-brand',
    icon: 'M6 6h12v12H6z M9.5 9.5h5v5h-5z M9 3v3 M15 3v3 M9 18v3 M15 18v3 M3 9h3 M3 15h3 M18 9h3 M18 15h3',
  },
  {
    title: 'Satellite Image Analysis',
    text: 'Utilize high-resolution satellite data to monitor terrain changes, vegetation and water bodies.',
    points: ['Multi-Spectral Data', 'Change Detection', 'NDVI Analysis'],
    color: 'text-sky-400',
    icon: 'M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0 M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18',
  },
  {
    title: 'GIS Mapping',
    text: 'Explore risk zones with interactive geospatial maps and visualize disaster-prone areas.',
    points: ['Interactive Maps', 'Risk Heatmaps', 'Location-Based Insights'],
    color: 'text-brand',
    icon: 'M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z M12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  },
  {
    title: 'Early Warning System',
    text: 'Get timely alerts for potential disasters and stay one step ahead.',
    points: ['Instant Notifications', 'Risk Alerts', 'Safety Recommendations'],
    color: 'text-brand',
    icon: 'M6 16V11a6 6 0 1 1 12 0v5l2 2H4l2-2z M10 21h4',
  },
  {
    title: 'Risk Assessment Dashboard',
    text: 'Analyze risk levels with detailed reports, graphs and real-time data visualization.',
    points: ['Risk Analytics', 'Trend Analysis', 'Data Reports'],
    color: 'text-brand',
    icon: 'M5 20V12 M12 20V6 M19 20V10',
  },
  {
    title: 'Disaster Mitigation Support',
    text: 'Plan better, act early and reduce damage with data-backed insights and actionable solutions.',
    points: ['Strategic Planning', 'Community Safety', 'Resilient Future'],
    color: 'text-brand',
    icon: 'M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3Z M9 12l2 2 4-4',
  },
]
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="relative overflow-hidden">
      <div class="pointer-events-none absolute inset-0">
        <div class="absolute -right-32 -top-20 h-[36rem] w-[36rem] rounded-full bg-brand-teal/20 blur-3xl"></div>
      </div>

      <div class="relative mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 lg:grid-cols-2">
        <div>
          <span class="inline-flex items-center gap-2 rounded-full border border-brand/40 px-4 py-2 text-sm text-white">
            <span class="text-risk-moderate">★</span> Our Features
          </span>
          <h1 class="mt-6 text-4xl font-extrabold leading-tight text-white md:text-6xl">
            Powerful Features for a
            <span class="text-brand">Safer Tomorrow</span>
          </h1>
          <p class="mt-6 max-w-lg text-slate-300">
            GeoShield combines the power of AI, GIS and satellite technology to help you predict,
            monitor and mitigate natural disasters.
          </p>
          <div class="mt-6 h-1 w-40 rounded-full bg-gradient-to-r from-brand-teal to-transparent"></div>
        </div>

        <!-- Shield with rings (CSS placeholder) -->
        <div class="relative mx-auto flex h-72 w-72 items-center justify-center">
          <div class="absolute inset-0 rounded-full border border-brand-teal/30"></div>
          <div class="absolute inset-6 rounded-full border border-brand-teal/20"></div>
          <svg class="h-40 w-40 drop-shadow-[0_0_30px_rgba(45,212,191,0.6)]" viewBox="0 0 24 24" fill="none">
            <path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3Z" fill="#0c1a2e" stroke="#2dd4bf" stroke-width="1" />
            <path d="M7 16l3.5-5 2.5 3 2-2.5L17 16H7Z" fill="#4ade80" />
          </svg>
        </div>
      </div>
    </section>

    <!-- Feature cards -->
    <section class="mx-auto max-w-7xl px-6 pb-12">
      <div class="grid gap-6 md:grid-cols-2">
        <article
          v-for="f in features"
          :key="f.title"
          class="glass-card p-6 transition hover:border-brand/40 hover:shadow-glow"
        >
          <div class="flex items-start gap-4">
            <div class="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-brand/40" :class="f.color">
              <svg class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                   stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                <path :d="f.icon" />
              </svg>
            </div>
            <div>
              <h2 class="text-xl font-semibold text-white">{{ f.title }}</h2>
              <p class="mt-2 text-sm text-slate-300">{{ f.text }}</p>
            </div>
          </div>

          <ul class="mt-5 space-y-2">
            <li v-for="p in f.points" :key="p" class="flex items-center gap-3 text-sm text-slate-200">
              <span class="flex h-4 w-4 items-center justify-center rounded-full bg-brand text-[10px] font-bold text-navy-950">✓</span>
              {{ p }}
            </li>
          </ul>
        </article>
      </div>
    </section>

    <!-- Bottom banner -->
    <section class="mx-auto max-w-7xl px-6 pb-20">
      <div class="glass-card flex flex-col items-center justify-between gap-6 overflow-hidden p-8 md:flex-row">
        <div class="flex items-center gap-5">
          <span class="text-4xl text-brand">🌱</span>
          <div>
            <h2 class="text-2xl font-semibold text-white">Together for a Safer Planet</h2>
            <p class="mt-1 max-w-xl text-sm text-slate-300">
              GeoShield empowers communities, supports disaster preparedness, and builds resilience
              for a sustainable future.
            </p>
          </div>
        </div>
        <NuxtLink to="/dashboard" class="btn-primary shrink-0">
          Explore Dashboard
          <span aria-hidden="true">→</span>
        </NuxtLink>
      </div>
    </section>
  </div>
</template>