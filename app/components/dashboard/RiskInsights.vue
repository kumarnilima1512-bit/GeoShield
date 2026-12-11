<script setup lang="ts">
const { result } = useDashboard()
const items = computed(() => result.value?.insights ?? [])
</script>

<template>
  <section class="glass-card p-5">
    <h3 class="flex items-center gap-2 text-sm font-semibold text-white">
      <svg class="h-5 w-5 text-yellow-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M9 18h6 M10 21h4 M12 3a6 6 0 0 0-4 10c1 1 1 2 1 3h6c0-1 0-2 1-3a6 6 0 0 0-4-10z" />
      </svg>
      Risk Insights
    </h3>

    <ul v-if="items.length" class="mt-4 space-y-4">
      <li v-for="item in items" :key="item.label">
        <div class="flex items-center justify-between text-xs">
          <span class="text-slate-200">{{ item.label }}</span>
          <span class="font-semibold" :style="{ color: riskColor(item.level) }">{{ item.level }}</span>
        </div>
        <div class="mt-1.5 h-2 overflow-hidden rounded-full bg-white/10">
          <div
            class="h-full rounded-full transition-all duration-700"
            :style="{ width: Math.min(Math.max(item.value, 0), 100) + '%', background: riskColor(item.level) }"
          ></div>
        </div>
      </li>
    </ul>

    <p v-else class="mt-4 text-xs leading-relaxed text-slate-400">
      The factors behind the risk (rainfall, terrain, slope, vegetation) will appear here after the model analyses this location.
    </p>
  </section>
</template>