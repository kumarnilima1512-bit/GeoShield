<script setup lang="ts">
const { result } = useDashboard()

const ranges = ['7D', '30D', '90D'] as const
const range = ref<'7D' | '30D' | '90D'>('7D')

// Only offer ranges the model actually sent
const available = computed(() => ranges.filter((r) => result.value?.forecast?.[r]?.length))
watch(
  available,
  (a) => {
    if (a.length && !a.includes(range.value)) range.value = a[0]
  },
  { immediate: true },
)
const data = computed(() => result.value?.forecast?.[range.value] ?? [])

// Chart geometry
const W = 320
const H = 170
const L = 36
const RT = 12
const T = 14
const B = 28
const ticks = [0, 25, 50, 75, 100]
const yOf = (v: number) => T + (1 - Math.min(Math.max(v, 0), 100) / 100) * (H - T - B)

const pts = computed(() =>
  data.value.map((d, i, arr) => ({
    ...d,
    x: L + (arr.length === 1 ? 0 : i / (arr.length - 1)) * (W - L - RT),
    y: yOf(d.value),
  })),
)

// Smooth curve through the points
function smooth(p: { x: number; y: number }[]) {
  if (p.length < 2) return ''
  let d = `M${p[0].x},${p[0].y}`
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] ?? p[i]
    const p1 = p[i]
    const p2 = p[i + 1]
    const p3 = p[i + 2] ?? p2
    d += ` C${p1.x + (p2.x - p0.x) / 6},${p1.y + (p2.y - p0.y) / 6} ${p2.x - (p3.x - p1.x) / 6},${p2.y - (p3.y - p1.y) / 6} ${p2.x},${p2.y}`
  }
  return d
}
const line = computed(() => smooth(pts.value))
const area = computed(() => {
  const p = pts.value
  return p.length > 1 ? `${line.value} L${p[p.length - 1].x},${H - B} L${p[0].x},${H - B} Z` : ''
})
const last = computed(() => pts.value[pts.value.length - 1])
const every = computed(() => Math.max(1, Math.ceil(pts.value.length / 6)))
</script>

<template>
  <section class="glass-card p-5">
    <div class="flex items-center justify-between">
      <h3 class="flex items-center gap-2 text-sm font-semibold text-white">
        <svg class="h-5 w-5 text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 17l6-6 4 4 8-9" />
        </svg>
        Forecast Trend
      </h3>
      <div v-if="available.length" class="flex gap-1 rounded-lg bg-navy-950/60 p-1 text-xs">
        <button
          v-for="r in available"
          :key="r"
          class="rounded-md px-2.5 py-1 transition"
          :class="range === r ? 'bg-brand font-semibold text-navy-950' : 'text-slate-300 hover:text-white'"
          @click="range = r"
        >
          {{ r }}
        </button>
      </div>
    </div>

    <!-- Chart -->
    <svg v-if="pts.length > 1" :viewBox="`0 0 ${W} ${H}`" class="mt-3 w-full">
      <defs>
        <linearGradient id="fcArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#4ade80" stop-opacity="0.35" />
          <stop offset="100%" stop-color="#4ade80" stop-opacity="0" />
        </linearGradient>
      </defs>

      <!-- grid + % labels -->
      <g v-for="t in ticks" :key="t">
        <line :x1="L" :x2="W - RT" :y1="yOf(t)" :y2="yOf(t)" stroke="rgba(255,255,255,0.1)" stroke-width="1" />
        <text :x="L - 6" :y="yOf(t) + 3" text-anchor="end" font-size="9" fill="#94a3b8">{{ t }}%</text>
      </g>

      <path :d="area" fill="url(#fcArea)" />
      <path :d="line" fill="none" stroke="#4ade80" stroke-width="2.5" stroke-linecap="round" />
      <circle v-for="(p, i) in pts" :key="i" :cx="p.x" :cy="p.y" r="2.5" fill="#4ade80" />

      <!-- date labels -->
      <template v-for="(p, i) in pts" :key="'d' + i">
        <text v-if="i % every === 0 || i === pts.length - 1" :x="p.x" :y="H - 10" text-anchor="middle" font-size="9" fill="#94a3b8">
          {{ p.date }}
        </text>
      </template>

      <!-- last value bubble -->
      <g v-if="last">
        <circle :cx="last.x" :cy="last.y" r="5" fill="#fff" stroke="#4ade80" stroke-width="2" />
        <rect :x="last.x - 22" :y="last.y - 28" width="40" height="18" rx="6" fill="#040a14" stroke="rgba(255,255,255,0.3)" />
        <text :x="last.x - 2" :y="last.y - 15.5" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">{{ last.value }}%</text>
      </g>
    </svg>

    <p v-else class="mt-4 text-xs leading-relaxed text-slate-400">
      The risk forecast for the coming days will appear here after the model analyses this location.
    </p>
  </section>
</template>