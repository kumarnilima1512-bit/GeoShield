<script setup lang="ts">
const { place, type, analysing, runPrediction } = useDashboard()
const places = usePlaces()
type PlaceType = (typeof places)[number]

// ----- Tabs -----
const tab = ref<'search' | 'map' | 'coords'>('search')
// Tells the map that clicks should pick a location
const pickMode = useState('dash-pick', () => false)
watch(tab, (t) => (pickMode.value = t === 'map'), { immediate: true })
onBeforeUnmount(() => (pickMode.value = false))

const tabs = [
  { id: 'search', label: 'Search', icon: 'M21 21l-4.3-4.3 M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14z' },
  { id: 'map', label: 'Map Click', icon: 'M5 3l14 7-6 2-2 6z' },
  { id: 'coords', label: 'Coordinates', icon: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 3v4 M12 17v4 M3 12h4 M17 12h4' },
] as const

// ----- Search -----
const query = ref(place.value.name)
const showList = ref(false)
const matches = computed(() => {
  const q = query.value.trim().toLowerCase()
  return q ? places.filter((p) => p.name.toLowerCase().includes(q)) : places
})
function choose(p: PlaceType) {
  place.value = p
  query.value = p.name
  showList.value = false
}
function clearSearch() {
  query.value = ''
  showList.value = true
}

// ----- Coordinates -----
function fmt(n: number, pos: string, neg: string) {
  return `${Math.abs(n).toFixed(2)}° ${n >= 0 ? pos : neg}`
}
const coordText = computed(() => `${fmt(place.value.lat, 'N', 'S')}, ${fmt(place.value.lon, 'E', 'W')}`)

function setCoord(which: 'lat' | 'lon', e: Event) {
  const n = parseFloat((e.target as HTMLInputElement).value)
  if (Number.isNaN(n)) return
  place.value = { ...place.value, name: 'Custom location', [which]: n }
}

// ----- Prediction type -----
const types = [
  { id: 'landslide', label: 'Landslide Prediction', icon: 'M3 20l6-10 4 6 3-4 5 8H3z' },
  { id: 'flood', label: 'Flood Prediction', icon: 'M2 9c3-3 5 3 8 0s5 3 8 0 4 3 4 3 M2 15c3-3 5 3 8 0s5 3 8 0 4 3 4 3' },
] as const

// ----- Input parameters (auto-filled from the chosen place) -----
const rows = computed(() => {
  const p = place.value.params
  return [
    { label: 'Rainfall (mm)', value: p.rainfall, icon: 'M7 16a4 4 0 0 1 0-8 5 5 0 0 1 9.6-1A4 4 0 0 1 17 16 M8 19l-1 2 M12 19l-1 2 M16 19l-1 2' },
    { label: 'Slope (°)', value: p.slope, icon: 'M4 20h16L8 8z' },
    { label: 'Elevation (m)', value: p.elevation, icon: 'M3 20l6-10 4 6 3-4 5 8z' },
    { label: 'NDVI', value: p.ndvi, icon: 'M5 19c0-9 5-14 14-14 0 9-5 14-14 14z M5 19l8-8' },
    { label: 'Soil Type', value: p.soil, icon: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M8 10h.01 M14 9h.01 M11 14h.01 M15 15h.01' },
    { label: 'Distance from River (km)', value: p.river, icon: 'M2 9c3-3 5 3 8 0s5 3 8 0 4 3 4 3 M2 15c3-3 5 3 8 0s5 3 8 0 4 3 4 3' },
  ]
})
</script>

<template>
  <section class="glass-card flex flex-col gap-5 p-5">
    <!-- Title -->
    <h2 class="flex items-center gap-2 text-lg font-semibold text-white">
      <svg class="h-5 w-5 text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z M12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />
      </svg>
      Select Location
    </h2>

    <!-- Tabs -->
    <div class="grid grid-cols-3 gap-1 rounded-xl bg-navy-950/60 p-1">
      <button
        v-for="t in tabs"
        :key="t.id"
        type="button"
        class="flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-xs font-medium transition"
        :class="tab === t.id ? 'bg-brand text-navy-950' : 'text-slate-300 hover:text-white'"
        @click="tab = t.id"
      >
        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path :d="t.icon" />
        </svg>
        {{ t.label }}
      </button>
    </div>

    <!-- Search tab -->
    <div v-if="tab === 'search'" class="relative">
      <svg class="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
        <path d="M21 21l-4.3-4.3 M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14z" />
      </svg>
      <input
        v-model="query"
        type="text"
        placeholder="Search a place…"
        class="w-full rounded-xl border border-white/20 bg-navy-950/50 py-3 pl-10 pr-10 text-sm text-white placeholder-slate-400 outline-none focus:border-brand focus:ring-1 focus:ring-brand"
        @focus="showList = true"
        @blur="showList = false"
        @input="showList = true"
      />
      <button
        v-if="query"
        type="button"
        class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-300 hover:text-white"
        aria-label="Clear"
        @mousedown.prevent="clearSearch"
      >
        ✕
      </button>

      <!-- Suggestions -->
      <ul
        v-if="showList"
        class="absolute left-0 right-0 top-full z-20 mt-1 max-h-56 overflow-auto rounded-xl border border-white/15 bg-navy-800 py-1 shadow-xl"
      >
        <li v-for="p in matches" :key="p.name">
          <button
            type="button"
            class="w-full px-4 py-2 text-left text-sm text-slate-200 hover:bg-brand/15"
            @mousedown.prevent="choose(p)"
          >
            {{ p.name }}
          </button>
        </li>
        <li v-if="!matches.length" class="px-4 py-2 text-sm text-slate-400">No match found</li>
      </ul>
    </div>

    <!-- Map click tab -->
    <p v-else-if="tab === 'map'" class="rounded-xl border border-dashed border-white/20 p-4 text-sm text-slate-300">
      Now click any point on the map to select it.
    </p>

    <!-- Coordinates tab -->
    <div v-else class="grid grid-cols-2 gap-3">
      <label class="text-xs text-slate-300">
        Latitude
        <input
          type="number" step="0.01" :value="place.lat"
          class="mt-1 w-full rounded-xl border border-white/20 bg-navy-950/50 px-3 py-2.5 text-sm text-white outline-none focus:border-brand"
          @input="setCoord('lat', $event)"
        />
      </label>
      <label class="text-xs text-slate-300">
        Longitude
        <input
          type="number" step="0.01" :value="place.lon"
          class="mt-1 w-full rounded-xl border border-white/20 bg-navy-950/50 px-3 py-2.5 text-sm text-white outline-none focus:border-brand"
          @input="setCoord('lon', $event)"
        />
      </label>
    </div>

    <!-- Selected place card -->
    <div class="flex items-center gap-4 rounded-xl border border-white/10 bg-navy-950/50 p-3">
      <div class="h-14 w-20 shrink-0 overflow-hidden rounded-lg bg-[linear-gradient(135deg,#0b3b2e,#0c1a2e)]">
        <img src="/about-landscape.jpg" alt="" class="h-full w-full object-cover" />
      </div>
      <div class="min-w-0">
        <p class="truncate text-sm font-semibold text-white">{{ place.name }}</p>
        <p class="text-xs text-slate-300">{{ coordText }}</p>
      </div>
    </div>

    <!-- Prediction type -->
    <div>
      <h3 class="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
        <svg class="h-5 w-5 text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 3l9 5-9 5-9-5 9-5z M3 13l9 5 9-5" />
        </svg>
        Select Prediction Type
      </h3>
      <div class="grid grid-cols-2 gap-2">
        <button
          v-for="t in types"
          :key="t.id"
          type="button"
          class="flex items-center justify-center gap-2 rounded-full border px-3 py-2.5 text-xs font-semibold transition"
          :class="type === t.id
            ? 'border-brand bg-brand text-navy-950'
            : 'border-white/25 text-slate-200 hover:border-brand hover:text-brand'"
          @click="type = t.id"
        >
          <svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path :d="t.icon" />
          </svg>
          {{ t.label }}
        </button>
      </div>
    </div>

    <!-- Input parameters -->
    <div>
      <h3 class="mb-3 flex items-baseline gap-2 text-sm font-semibold text-white">
        Input Parameters
        <span class="text-[11px] font-normal text-slate-400">(Auto-filled from GIS Data)</span>
      </h3>
      <ul class="space-y-2">
        <li v-for="row in rows" :key="row.label" class="flex items-center gap-3 text-sm">
          <svg class="h-5 w-5 shrink-0 text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
            <path :d="row.icon" />
          </svg>
          <span class="flex-1 text-slate-200">{{ row.label }}</span>
          <span class="min-w-[5rem] rounded-lg bg-navy-950/70 px-3 py-1 text-center text-white">{{ row.value }}</span>
        </li>
      </ul>
    </div>

    <!-- Analyse button -->
    <button
      type="button"
      :disabled="analysing"
      class="btn-primary w-full justify-center py-3.5 disabled:cursor-wait disabled:opacity-70"
      @click="runPrediction"
    >
      <span v-if="analysing">Analysing…</span>
      <template v-else>
        ✦ Analyse &amp; Predict
        <span aria-hidden="true">→</span>
      </template>
    </button>
  </section>
</template>