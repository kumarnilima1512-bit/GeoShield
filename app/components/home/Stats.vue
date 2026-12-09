<script setup lang="ts">
// Each card is one object. To change a number or add a card, edit this list.
const stats = [
  {
    label: 'Landslide Risk',
    value: '78%',
    change: '↑ +12%',
    changeColor: 'text-risk-veryhigh',
    color: 'text-risk-veryhigh',
    icon: 'M3 20l6-10 4 6 3-4 5 8H3Z',
    line: '0,24 15,20 30,22 45,14 60,16 75,8 100,4',
  },
  {
    label: 'Flood Risk',
    value: '62%',
    change: '↓ -8%',
    changeColor: 'text-brand',
    color: 'text-sky-400',
    icon: 'M2 8c3-3 5 3 8 0s5 3 8 0 4 3 4 3M2 14c3-3 5 3 8 0s5 3 8 0 4 3 4 3',
    line: '0,22 15,18 30,24 45,12 60,18 75,10 100,8',
  },
  {
    label: 'Water Bodies Monitored',
    value: '12,480+',
    change: '',
    changeColor: '',
    color: 'text-sky-400',
    icon: 'M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z',
    line: '0,24 20,20 40,22 60,14 80,12 100,6',
  },
  {
    label: 'Regions Covered',
    value: '24+',
    change: '',
    changeColor: '',
    color: 'text-brand',
    icon: 'M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3Z',
    line: '0,24 25,22 50,16 75,12 100,6',
  },
]
</script>

<template>
  <section class="mx-auto max-w-7xl px-6">
    <div class="glass-card grid gap-6 p-6 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-white/10">
      <div v-for="stat in stats" :key="stat.label" class="flex items-center gap-4 lg:px-4">
        <!-- Icon -->
        <svg class="h-10 w-10 shrink-0" :class="stat.color" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round">
          <path :d="stat.icon" />
        </svg>

        <div class="min-w-0 flex-1">
          <p class="text-xs text-slate-300">{{ stat.label }}</p>
          <p class="text-2xl font-bold text-white">
            {{ stat.value }}
            <span v-if="stat.change" class="ml-1 text-xs font-medium" :class="stat.changeColor">
              {{ stat.change }}
            </span>
          </p>
          <!-- Tiny trend line -->
          <svg class="mt-1 h-6 w-full" :class="stat.color" viewBox="0 0 100 28" preserveAspectRatio="none">
            <polyline :points="stat.line" fill="none" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke" />
          </svg>
        </div>
      </div>
    </div>
  </section>
</template>