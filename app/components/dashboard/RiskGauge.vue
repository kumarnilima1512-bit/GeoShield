<script setup lang="ts">
const { place, type, result, analysing, error } = useDashboard()

// A 270° ring: a grey track plus a coloured arc on top
const R = 52
const C = 2 * Math.PI * R
const ARC = C * 0.75

const color = computed(() => riskColor(result.value?.level))
const dash = computed(() => `${ARC * ((result.value?.probability ?? 0) / 100)} ${C}`)
const city = computed(() => place.value.name.split(',')[0])
const typeLabel = computed(() => (type.value === 'landslide' ? 'Landslide' : 'Flood'))
</script>

<template>
  <section class="glass-card flex items-center gap-4 p-5 sm:gap-5">
    <!-- Ring -->
    <div class="relative h-32 w-32 shrink-0 sm:h-40 sm:w-40">
      <svg viewBox="0 0 140 140" class="h-full w-full">
        <g transform="rotate(135 70 70)" fill="none" stroke-width="12" stroke-linecap="round">
          <circle cx="70" cy="70" :r="R" stroke="rgba(255,255,255,0.1)" :stroke-dasharray="`${ARC} ${C}`" />
          <circle
            cx="70" cy="70" :r="R"
            :stroke="color"
            :stroke-dasharray="dash"
            :opacity="result ? 1 : 0"
            style="transition: stroke-dasharray 0.8s ease, stroke 0.4s"
          />
        </g>
      </svg>
      <div class="absolute inset-0 flex flex-col items-center justify-center">
        <span class="text-2xl font-bold text-white sm:text-3xl">
          {{ analysing ? '…' : result ? result.probability + '%' : '—' }}
        </span>
        <span class="text-[11px] text-slate-300">Risk Probability</span>
      </div>
    </div>

    <!-- Text -->
    <div class="min-w-0 border-l border-white/10 pl-4 sm:pl-5">
      <p v-if="analysing" class="text-slate-300">Analysing…</p>

      <template v-else-if="result">
        <span
          class="inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-base font-bold sm:text-lg"
          :style="{ background: color + '26', color }"
        >
          ⚠ {{ result.level }} Risk
        </span>
        <p class="mt-3 text-sm font-medium text-white">{{ typeLabel }} Risk in {{ city }}</p>
        <p v-if="result.summary" class="mt-2 text-xs leading-relaxed text-slate-300">{{ result.summary }}</p>
      </template>

      <template v-else>
        <p class="font-semibold text-white">No prediction yet</p>
        <p v-if="error" class="mt-2 text-xs text-amber-300">{{ error }}</p>
        <p v-else class="mt-2 text-xs text-slate-400">Click “Analyse &amp; Predict” to see the risk for this location.</p>
      </template>
    </div>
  </section>
</template>