<script setup lang="ts">
useSeoMeta({ robots: 'noindex, nofollow' })
definePageMeta({ layout: 'dashboard', middleware: 'auth' })// sidebar layout, no site header or footer
useHead({ title: 'Dashboard | GeoShield' })


const { place, type, result, analysing, error } = useDashboard()

// When the place or type changes, the old result is no longer valid
watch([place, type], () => {
  result.value = null
  error.value = ''
})

const strip = [
  { text: 'Powered by Satellite Imagery & AI', icon: 'M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0 M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18' },
  { text: 'Integrated GIS Analysis', icon: 'M12 4c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3z M4 7v10c0 1.7 3.6 3 8 3s8-1.3 8-3V7 M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3' },
  { text: 'Early Warning for a Safer Community', icon: 'M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6l7-3z M9 12l2 2 4-4' },
]
</script>

<template>
  <div>
    <!-- Title -->
    <header class="mt-6">
      <h1 class="text-3xl font-extrabold text-white md:text-4xl">
        Disaster Prediction <span class="text-brand">Dashboard</span>
      </h1>
      <p class="mt-2 flex items-center gap-3 text-slate-200">
        <span class="h-px w-10 bg-brand"></span>
        Analyse. Predict. Stay Prepared.
      </p>
    </header>

    <!-- Main grid -->
    <div class="mt-6 grid gap-6 lg:grid-cols-[22rem_1fr]">
      <DashboardLocationPanel />

      <!-- Map and result cards come in the next two parts -->
            <div class="flex min-w-0 flex-col gap-6">
        <ClientOnly>
          <DashboardRiskMapPanel />
          <template #fallback>
            <div class="glass-card flex h-[22rem] items-center justify-center text-sm text-slate-400 lg:h-[30rem]">
              Loading map…
            </div>
          </template>
        </ClientOnly>

        <!-- Temporary result line. Part C replaces this with the gauge, insights and chart. -->
        <div class="glass-card p-5 text-center">
          <p class="text-lg font-semibold text-white">{{ place.name }}</p>
          <p v-if="analysing" class="mt-1 text-slate-300">Analysing…</p>
          <p v-else-if="result" class="mt-1 text-slate-300">
            {{ type === 'landslide' ? 'Landslide' : 'Flood' }} risk:
            <span class="font-bold text-brand">{{ result.probability }}% ({{ result.level }})</span>
          </p>
          <p v-else-if="error" class="mt-1 text-amber-300">{{ error }}</p>
          <p v-else class="mt-1 text-slate-400">No prediction yet. Click "Analyse &amp; Predict".</p>
        </div>
                <!-- Result cards -->
        <div class="grid gap-6 md:grid-cols-2 2xl:grid-cols-3">
          <DashboardRiskGauge />
          <DashboardRiskInsights />
          <div class="md:col-span-2 2xl:col-span-1">
            <DashboardForecastTrend />
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom info strip -->
    <div class="glass-card mt-6 grid gap-4 p-4 sm:grid-cols-3 sm:divide-x sm:divide-white/10">
      <p v-for="item in strip" :key="item.text" class="flex items-center justify-center gap-3 text-sm text-slate-200">
        <svg class="h-5 w-5 shrink-0 text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
          <path :d="item.icon" />
        </svg>
        {{ item.text }}
      </p>
    </div>
  </div>
</template>