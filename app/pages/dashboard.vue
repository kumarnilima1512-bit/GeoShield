<script setup lang="ts">
definePageMeta({ layout: 'dashboard' })
useHead({ title: 'Dashboard | GeoShield' })

// ---------- Location ----------
const tabs = ['Search', 'Map Click', 'Coordinates'] as const
const tab = ref<(typeof tabs)[number]>('Search')

const places = [
  { name: 'Darjeeling, West Bengal', short: 'Darjeeling', lat: 27.04, lng: 88.26 },
  { name: 'Chamoli, Uttarakhand', short: 'Chamoli', lat: 30.4, lng: 79.32 },
  { name: 'Wayanad, Kerala', short: 'Wayanad', lat: 11.69, lng: 76.13 },
  { name: 'Kullu, Himachal Pradesh', short: 'Kullu', lat: 31.96, lng: 77.11 },
]
const place = ref({ ...places[0] })
const query = ref(places[0].name)

function pick(p: (typeof places)[number]) {
  place.value = { ...p }
  query.value = p.name
}

// ---------- Prediction ----------
type Kind = 'landslide' | 'flood'
const kind = ref<Kind>('landslide')

// Auto-filled input values (later these come from GIS data)
const params: Record<Kind, { label: string; value: string }[]> = {
  landslide: [
    { label: 'Rainfall (mm)', value: '142.5' },
    { label: 'Slope (°)', value: '32.8' },
    { label: 'Elevation (m)', value: '1867' },
    { label: 'NDVI', value: '0.74' },
    { label: 'Soil Type', value: 'Loamy' },
    { label: 'Distance from River (km)', value: '1.2' },
  ],
  flood: [
    { label: 'Rainfall (mm)', value: '210.4' },
    { label: 'River Level (m)', value: '4.8' },
    { label: 'Elevation (m)', value: '1867' },
    { label: 'Soil Moisture (%)', value: '68' },
    { label: 'Drainage Density', value: '2.1' },
    { label: 'Distance from River (km)', value: '1.2' },
  ],
}

// Placeholder results. TODO (Nilima + model team): replace with the real API response.
const results: Record<Kind, number> = { landslide: 82, flood: 64 }
const shown = ref(results.landslide)
const loading = ref(false)

watch(kind, (k) => (shown.value = results[k]))

async function analyse() {
  loading.value = true
  await new Promise((r) => setTimeout(r, 900)) // fake waiting time
  shown.value = results[kind.value]
  loading.value = false
}

const level = computed(() => {
  const v = shown.value
  if (v >= 85) return 'Very High'
  if (v >= 60) return 'High'
  if (v >= 35) return 'Moderate'
  return 'Low'
})

const levelStyle: Record<string, { text: string; hex: string }> = {
  'Very High': { text: 'text-risk-veryhigh', hex: '#ef4444' },
  High: { text: 'text-risk-high', hex: '#f97316' },
  Moderate: { text: 'text-risk-moderate', hex: '#eab308' },
  Low: { text: 'text-risk-low', hex: '#22c55e' },
}

// Gauge maths: a circle whose outline is "filled" up to the percentage
const C = 2 * Math.PI * 54
const offset = computed(() => C * (1 - shown.value / 100))

const insights: Record<Kind, { label: string; pct: number; level: string; bar: string; text: string }[]> = {
  landslide: [
    { label: 'Rainfall Impact', pct: 88, level: 'High', bar: 'bg-risk-veryhigh', text: 'text-risk-veryhigh' },
    { label: 'Terrain Stability', pct: 62, level: 'Low', bar: 'bg-risk-high', text: 'text-risk-high' },
    { label: 'Slope Factor', pct: 70, level: 'High', bar: 'bg-risk-moderate', text: 'text-risk-moderate' },
    { label: 'Vegetation Cover', pct: 45, level: 'Moderate', bar: 'bg-risk-low', text: 'text-risk-low' },
  ],
  flood: [
    { label: 'Rainfall Impact', pct: 80, level: 'High', bar: 'bg-risk-veryhigh', text: 'text-risk-veryhigh' },
    { label: 'River Level', pct: 66, level: 'High', bar: 'bg-risk-high', text: 'text-risk-high' },
    { label: 'Soil Saturation', pct: 58, level: 'Moderate', bar: 'bg-risk-moderate', text: 'text-risk-moderate' },
    { label: 'Drainage', pct: 35, level: 'Low', bar: 'bg-risk-low', text: 'text-risk-low' },
  ],
}

const summary: Record<Kind, string> = {
  landslide: 'Heavy rainfall and steep terrain significantly increase the risk of landslides in this region.',
  flood: 'High rainfall and a rising river level increase the chance of flooding in low-lying areas.',
}

// ---------- Forecast trend ----------
const ranges = ['7D', '30D', '90D'] as const
const range = ref<(typeof ranges)[number]>('7D')
const forecast = {
  '7D': { labels: ['Dec 2', 'Dec 3', 'Dec 4', 'Dec 5', 'Dec 6', 'Dec 7', 'Dec 8'], values: [45, 62, 68, 64, 66, 71, 82] },
  '30D': { labels: ['Nov 10', 'Nov 16', 'Nov 22', 'Nov 28', 'Dec 4', 'Dec 8'], values: [38, 50, 47, 60, 66, 82] },
  '90D': { labels: ['Sep 10', 'Oct 10', 'Oct 25', 'Nov 10', 'Nov 25', 'Dec 8'], values: [30, 42, 55, 48, 63, 82] },
}
const series = computed(() => forecast[range.value])

// Turn values (0-100) into SVG points inside a 300 x 120 box
const points = computed(() => {
  const v = series.value.values
  return v.map((val, i) => `${(i / (v.length - 1)) * 300},${120 - val * 1.2}`).join(' ')
})
const area = computed(() => `0,120 ${points.value} 300,120`)

// ---------- Map + legend ----------
const mapMode = ref<'Satellite' | 'Terrain'>('Satellite')
const legend = [
  { label: 'Low Risk', color: 'bg-risk-low' },
  { label: 'Moderate Risk', color: 'bg-risk-moderate' },
  { label: 'High Risk', color: 'bg-risk-high' },
  { label: 'Very High Risk', color: 'bg-risk-veryhigh' },
]
const footerItems = [
  'Powered by Satellite Imagery & AI',
  'Integrated GIS Analysis',
  'Early Warning for a Safer Community',
]
</script>

<template>
  <div class="p-4 md:p-6">
    <!-- Page header -->
    <div class="flex flex-wrap items-start justify-between gap-4">
      <div>
        <p class="flex items-center gap-3 text-sm text-slate-300">
          <span class="text-brand">∿</span> AI-Powered Disaster Intelligence
        </p>
        <h1 class="mt-1 text-3xl font-bold text-white md:text-4xl">
          Disaster Prediction <span class="text-brand-teal">Dashboard</span>
        </h1>
        <p class="mt-2 text-sm text-slate-300">Analyse. Predict. Stay Prepared.</p>
      </div>
      <div class="flex items-center gap-4 text-sm text-slate-300">
        <span class="hidden items-center gap-2 md:flex"><span class="text-brand">🌿</span> Building Resilience for a Sustainable Future</span>
        <span class="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500 text-sm font-bold text-white">NK</span>
      </div>
    </div>

    <div class="mt-6 grid gap-5 xl:grid-cols-[22rem_1fr]">
      <!-- ========== LEFT PANEL ========== -->
      <div class="glass-card space-y-5 p-5">
        <!-- Select location -->
        <div>
          <h2 class="flex items-center gap-2 font-semibold text-white"><span class="text-brand">⌖</span> Select Location</h2>

          <div class="mt-3 grid grid-cols-3 gap-1 rounded-xl bg-navy-900/70 p-1 text-xs">
            <button
              v-for="t in tabs"
              :key="t"
              class="rounded-lg py-2 transition"
              :class="tab === t ? 'bg-brand font-semibold text-navy-950' : 'text-slate-300 hover:text-white'"
              @click="tab = t"
            >
              {{ t }}
            </button>
          </div>

          <!-- Search tab -->
          <div v-if="tab === 'Search'" class="mt-3">
            <input
              v-model="query"
              type="text"
              placeholder="Search a place..."
              class="w-full rounded-xl border border-white/15 bg-navy-900/70 px-4 py-2.5 text-sm text-white outline-none focus:border-brand"
            />
            <div class="mt-2 flex flex-wrap gap-2">
              <button
                v-for="p in places"
                :key="p.name"
                class="rounded-full border border-white/20 px-3 py-1 text-xs text-slate-300 hover:border-brand hover:text-brand"
                @click="pick(p)"
              >
                {{ p.short }}
              </button>
            </div>
          </div>

          <!-- Map click tab -->
          <p v-else-if="tab === 'Map Click'" class="mt-3 rounded-xl bg-navy-900/70 p-4 text-sm text-slate-400">
            Click anywhere on the map to pick a spot. (This works once the real map is connected.)
          </p>

          <!-- Coordinates tab -->
          <div v-else class="mt-3 grid grid-cols-2 gap-3">
            <input v-model.number="place.lat" type="number" step="0.01" placeholder="Latitude"
                   class="rounded-xl border border-white/15 bg-navy-900/70 px-3 py-2.5 text-sm text-white outline-none focus:border-brand" />
            <input v-model.number="place.lng" type="number" step="0.01" placeholder="Longitude"
                   class="rounded-xl border border-white/15 bg-navy-900/70 px-3 py-2.5 text-sm text-white outline-none focus:border-brand" />
          </div>

          <!-- Selected place card -->
          <div class="mt-3 flex items-center gap-3 rounded-xl border border-white/10 bg-navy-900/60 p-3">
            <div class="h-14 w-20 shrink-0 rounded-lg bg-[linear-gradient(135deg,#134e4a,#0c4a6e_60%,#7dd3fc)]"></div>
            <div>
              <p class="text-sm font-semibold text-white">{{ place.short }}, India</p>
              <p class="text-xs text-slate-400">{{ place.lat }}° N, {{ place.lng }}° E</p>
            </div>
          </div>
        </div>

        <!-- Prediction type -->
        <div>
          <h2 class="flex items-center gap-2 font-semibold text-white"><span class="text-brand">◈</span> Select Prediction Type</h2>
          <div class="mt-3 grid grid-cols-2 gap-3">
            <button
              class="rounded-full px-3 py-2.5 text-sm font-semibold transition"
              :class="kind === 'landslide' ? 'bg-brand text-navy-950' : 'border border-white/20 text-slate-200 hover:border-brand'"
              @click="kind = 'landslide'"
            >
              ⛰ Landslide
            </button>
            <button
              class="rounded-full px-3 py-2.5 text-sm font-semibold transition"
              :class="kind === 'flood' ? 'bg-brand text-navy-950' : 'border border-white/20 text-slate-200 hover:border-brand'"
              @click="kind = 'flood'"
            >
              ≋ Flood
            </button>
          </div>
        </div>

        <!-- Input parameters -->
        <div>
          <h2 class="font-semibold text-white">
            Input Parameters <span class="text-xs font-normal text-slate-400">(Auto-filled from GIS Data)</span>
          </h2>
          <ul class="mt-3 space-y-2">
            <li v-for="p in params[kind]" :key="p.label" class="flex items-center justify-between text-sm">
              <span class="text-slate-300">{{ p.label }}</span>
              <span class="w-24 rounded-lg bg-navy-900/80 px-3 py-1 text-right text-white">{{ p.value }}</span>
            </li>
          </ul>
        </div>

        <button class="btn-primary w-full justify-center disabled:opacity-60" :disabled="loading" @click="analyse">
          {{ loading ? 'Analysing...' : 'Analyse & Predict →' }}
        </button>
      </div>

      <!-- ========== RIGHT SIDE ========== -->
      <div class="min-w-0 space-y-5">
        <!-- Map placeholder -->
        <div id="map" class="glass-card relative min-h-[22rem] overflow-hidden p-0 md:min-h-[26rem]">
          <div
            class="absolute inset-0 transition-colors"
            :class="mapMode === 'Satellite'
              ? 'bg-[radial-gradient(circle_at_50%_40%,#2f6b3a_0%,#14452c_45%,#0a2418_100%)]'
              : 'bg-[radial-gradient(circle_at_50%_40%,#6b7f4a_0%,#3f5a3a_45%,#1f3322_100%)]'"
          ></div>

          <!-- risk blobs -->
          <div class="absolute left-[38%] top-[18%] h-56 w-64 rounded-full bg-risk-moderate/50 blur-2xl"></div>
          <div class="absolute left-[44%] top-[26%] h-40 w-44 rounded-full bg-risk-high/60 blur-2xl"></div>
          <div class="absolute left-[50%] top-[34%] h-20 w-24 rounded-full bg-risk-veryhigh/80 blur-xl"></div>

          <!-- Location pin + tooltip -->
          <div class="absolute left-[52%] top-[30%] flex items-center gap-2">
            <span class="text-2xl text-risk-veryhigh drop-shadow">📍</span>
            <div class="rounded-lg bg-navy-950/90 px-3 py-2 text-sm text-white">
              {{ place.short }}
              <p class="font-bold" :class="levelStyle[level].text">Risk: {{ level }}</p>
            </div>
          </div>

          <!-- Zoom buttons -->
          <div class="absolute left-4 top-4 flex flex-col overflow-hidden rounded-lg bg-white text-lg font-bold text-navy-900">
            <button class="px-3 py-1 hover:bg-slate-200" aria-label="Zoom in">+</button>
            <button class="border-t border-slate-300 px-3 py-1 hover:bg-slate-200" aria-label="Zoom out">−</button>
          </div>

          <!-- Satellite / terrain toggle -->
          <div class="absolute right-4 top-4 flex gap-1 rounded-full bg-navy-950/80 p-1 text-xs">
            <button
              v-for="m in (['Satellite', 'Terrain'] as const)"
              :key="m"
              class="rounded-full px-4 py-1.5"
              :class="mapMode === m ? 'bg-brand font-semibold text-navy-950' : 'text-slate-200'"
              @click="mapMode = m"
            >
              {{ m }}
            </button>
          </div>

          <!-- Legend -->
          <ul class="absolute bottom-4 left-4 space-y-1.5 rounded-lg bg-navy-950/80 p-3 text-xs text-slate-200">
            <li v-for="item in legend" :key="item.label" class="flex items-center gap-2">
              <span class="h-3 w-3 rounded-full" :class="item.color"></span> {{ item.label }}
            </li>
          </ul>
        </div>

        <!-- Results row -->
        <div class="grid gap-5 lg:grid-cols-[1.1fr_1fr_1.1fr]">
          <!-- Probability -->
          <div class="glass-card flex items-center gap-5 p-5">
            <div class="relative h-32 w-32 shrink-0">
              <svg viewBox="0 0 128 128" class="h-full w-full -rotate-90">
                <circle cx="64" cy="64" r="54" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="10" />
                <circle
                  cx="64" cy="64" r="54" fill="none" stroke-width="10" stroke-linecap="round"
                  :stroke="levelStyle[level].hex"
                  :stroke-dasharray="C"
                  :stroke-dashoffset="offset"
                  style="transition: stroke-dashoffset 0.8s ease"
                />
              </svg>
              <div class="absolute inset-0 flex flex-col items-center justify-center">
                <span class="text-3xl font-bold text-white">{{ shown }}%</span>
                <span class="text-[10px] text-slate-300">Risk Probability</span>
              </div>
            </div>
            <div>
              <p class="text-xl font-bold" :class="levelStyle[level].text">⚠ {{ level }} Risk</p>
              <p class="mt-1 text-sm text-white">
                {{ kind === 'landslide' ? 'Landslide' : 'Flood' }} Risk in {{ place.short }}
              </p>
              <p class="mt-3 text-xs text-slate-400">{{ summary[kind] }}</p>
            </div>
          </div>

          <!-- Insights -->
          <div class="glass-card p-5">
            <h3 class="flex items-center gap-2 font-semibold text-white"><span class="text-risk-moderate">💡</span> Risk Insights</h3>
            <ul class="mt-4 space-y-3">
              <li v-for="i in insights[kind]" :key="i.label">
                <div class="flex items-center justify-between text-xs">
                  <span class="text-slate-200">{{ i.label }}</span>
                  <span :class="i.text">{{ i.level }}</span>
                </div>
                <div class="mt-1 h-2 rounded-full bg-white/10">
                  <div class="h-2 rounded-full" :class="i.bar" :style="{ width: i.pct + '%' }"></div>
                </div>
              </li>
            </ul>
          </div>

          <!-- Forecast -->
          <div class="glass-card p-5">
            <div class="flex items-center justify-between">
              <h3 class="flex items-center gap-2 font-semibold text-white"><span class="text-brand">📈</span> Forecast Trend</h3>
              <div class="flex gap-1 rounded-full bg-navy-900/80 p-1 text-xs">
                <button
                  v-for="r in ranges"
                  :key="r"
                  class="rounded-full px-3 py-1"
                  :class="range === r ? 'bg-brand font-semibold text-navy-950' : 'text-slate-300'"
                  @click="range = r"
                >
                  {{ r }}
                </button>
              </div>
            </div>

            <svg viewBox="-4 -8 308 136" class="mt-4 h-32 w-full overflow-visible">
              <line v-for="y in [0, 30, 60, 90, 120]" :key="y" x1="0" x2="300" :y1="y" :y2="y" stroke="rgba(255,255,255,0.08)" />
              <polygon :points="area" fill="rgba(74,222,128,0.15)" />
              <polyline :points="points" fill="none" stroke="#4ade80" stroke-width="2.5" stroke-linejoin="round" />
            </svg>
            <div class="mt-1 flex justify-between text-[10px] text-slate-400">
              <span v-for="l in series.labels" :key="l">{{ l }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom info bar -->
    <div class="glass-card mt-5 grid gap-4 px-6 py-4 text-sm text-slate-200 md:grid-cols-3 md:divide-x md:divide-white/10">
      <p v-for="f in footerItems" :key="f" class="flex items-center gap-3 md:justify-center">
        <span class="text-brand">◆</span> {{ f }}
      </p>
    </div>
  </div>
</template>