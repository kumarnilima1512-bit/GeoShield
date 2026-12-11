<script setup lang="ts">
// Legend colors. They come from the "risk" colors we added to tailwind.config.ts
const legend = [
  { label: 'Very High', color: 'bg-risk-veryhigh' },
  { label: 'High', color: 'bg-risk-high' },
  { label: 'Moderate', color: 'bg-risk-moderate' },
  { label: 'Low', color: 'bg-risk-low' },
]
</script>

<template>
  <section class="mx-auto max-w-7xl px-6 pb-10 lg:pb-20">
    <div class="grid items-center gap-10 lg:grid-cols-[1fr_2fr]">
      <!-- Left: text -->
      <div>
        <p class="flex items-center gap-3 text-xs font-semibold tracking-widest text-brand">
          REAL-TIME MONITORING
          <span class="h-px w-16 bg-brand/40"></span>
        </p>
        <h2 class="mt-3 text-3xl font-bold text-white sm:text-4xl">Interactive Risk Map</h2>
        <p class="mt-4 text-slate-300">
          Explore disaster risk across regions with our dynamic GIS dashboard.
        </p>
        <NuxtLink to="/dashboard" class="btn-primary mt-5 sm:mt-8">
          View Live Map
          <span aria-hidden="true">→</span>
        </NuxtLink>
      </div>

      <!-- Right: map + region overview -->
      <div class="glass-card grid gap-4 p-3 md:grid-cols-[2fr_1fr]">
        <!-- Map placeholder -->
        <div
          class="relative min-h-[14rem] sm:min-h-[20rem] overflow-hidden rounded-xl
                 bg-[radial-gradient(circle_at_40%_40%,#134e4a_0%,#0c2a4a_60%,#07111f_100%)]"
        >
          <!-- risk blobs -->
          <div class="absolute left-[30%] top-[20%] h-40 w-32 rounded-full bg-risk-moderate/50 blur-2xl"></div>
          <div class="absolute left-[35%] top-[28%] h-24 w-20 rounded-full bg-risk-high/60 blur-xl"></div>
          <div class="absolute left-[40%] top-[34%] h-12 w-12 rounded-full bg-risk-veryhigh/80 blur-lg"></div>
          <div class="absolute bottom-[20%] left-[45%] h-24 w-24 rounded-full bg-risk-low/40 blur-2xl"></div>

          <!-- zoom buttons -->
          <div class="absolute left-3 top-3 flex flex-col overflow-hidden rounded-lg bg-white text-lg font-bold text-navy-900">
            <button class="px-3 py-1 hover:bg-slate-200" aria-label="Zoom in">+</button>
            <button class="border-t border-slate-300 px-3 py-1 hover:bg-slate-200" aria-label="Zoom out">−</button>
          </div>

          <!-- legend -->
          <ul class="absolute bottom-3 left-3 space-y-1.5 rounded-lg bg-navy-950/80 p-3 text-xs text-slate-200">
            <li v-for="item in legend" :key="item.label" class="flex items-center gap-2">
              <span class="h-3 w-3 rounded-full" :class="item.color"></span>
              {{ item.label }}
            </li>
          </ul>
        </div>

        <!-- Region overview -->
        <div class="flex flex-col gap-4 p-2">
          <h3 class="flex items-center gap-2 font-semibold text-white">
            <span class="text-brand">▮</span> Region Overview
          </h3>

          <div class="flex items-center justify-between text-sm">
            <span class="text-slate-400">Overall Risk Level</span>
            <span class="rounded-full bg-risk-veryhigh/20 px-3 py-1 text-xs font-semibold text-risk-veryhigh">High</span>
          </div>
          <div class="flex items-center justify-between text-sm">
            <span class="text-slate-400">Affected Area</span>
            <span class="text-white">~ 1,24,500 km²</span>
          </div>
          <div class="flex items-center justify-between text-sm">
            <span class="text-slate-400">Nearest Alert</span>
            <span class="text-white">2h ago</span>
          </div>

          <!-- Alert card -->
          <div class="mt-auto rounded-xl border border-risk-veryhigh/30 bg-risk-veryhigh/10 p-4">
            <p class="flex items-center gap-2 text-sm font-semibold text-risk-veryhigh">
              ⚠ Landslide Alert
            </p>
            <p class="mt-1 text-sm font-medium text-white">Uttarakhand</p>
            <p class="mt-1 text-xs text-slate-400">Increased risk in hilly regions.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>