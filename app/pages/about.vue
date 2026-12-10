<script setup lang="ts">
useHead({ title: 'About | GeoShield' })

// Four small chips under the paragraph
const chips = [
  { label: 'AI-Powered Prediction', color: 'text-brand',
    icon: 'M6 6h12v12H6z M9.5 9.5h5v5h-5z M9 3v3 M15 3v3 M9 18v3 M15 18v3 M3 9h3 M3 15h3 M18 9h3 M18 15h3' },
  { label: 'Satellite Image Analysis', color: 'text-sky-400',
    icon: 'M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0 M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18' },
  { label: 'GIS Mapping', color: 'text-brand',
    icon: 'M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z M12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z' },
  { label: 'Early Warning System', color: 'text-brand',
    icon: 'M6 16V11a6 6 0 1 1 12 0v5l2 2H4l2-2z M10 21h4' },
]

const reasons = [
  'Real-time risk assessment using AI & GIS',
  'Accurate disaster forecasting',
  'Data-driven decision support',
  'Building a resilient and sustainable tomorrow',
]
</script>

<template>
  <div class="relative overflow-hidden">
    <!-- Background art placeholder (right side) -->
    <div class="pointer-events-none absolute inset-0">
      <div class="absolute -right-32 top-0 h-[44rem] w-[44rem] rounded-full bg-brand-teal/15 blur-3xl"></div>
            <img
        src="/about-hero.jpg"
        alt=""
        class="absolute right-0 top-0 hidden h-full w-3/5 object-cover object-left opacity-80 lg:block"
        :style="{
          maskImage: 'linear-gradient(to right, transparent, black 40%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 40%)',
        }"
      />
    </div>

    <div class="relative mx-auto max-w-7xl px-6 py-16">
      <!-- Top: text -->
      <div class="max-w-2xl">
        <span class="inline-flex items-center gap-2 rounded-full border border-brand/40 px-4 py-2 text-sm text-white">
          <span class="text-brand">⛨</span> About GeoShield
        </span>

        <h1 class="mt-8 text-5xl font-extrabold text-white md:text-7xl">
          About <span class="bg-gradient-to-r from-brand to-brand-teal bg-clip-text text-transparent">GeoShield</span>
        </h1>
        <p class="mt-6 text-2xl italic leading-snug text-slate-200 md:text-3xl">
          Harnessing the power of AI and GIS for a safer, more resilient tomorrow.
        </p>
        <div class="mt-6 h-1 w-40 rounded-full bg-gradient-to-r from-brand-teal to-transparent"></div>

        <p class="mt-8 text-slate-300">
          <span class="font-semibold text-white">GeoShield</span> is an AI-powered platform designed to
          predict and mitigate natural disasters, with a special focus on landslides, floods, and
          watershed management. By leveraging satellite data, GIS technology, and machine learning,
          we aim to build a safer, more resilient future for communities around the world.
        </p>
      </div>

      <!-- Chips -->
      <div class="mt-10 grid max-w-2xl grid-cols-2 gap-4 sm:grid-cols-4">
        <div v-for="c in chips" :key="c.label" class="glass-card flex flex-col items-center gap-3 p-4 text-center">
          <svg class="h-8 w-8" :class="c.color" viewBox="0 0 24 24" fill="none" stroke="currentColor"
               stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path :d="c.icon" />
          </svg>
          <span class="text-xs text-slate-200">{{ c.label }}</span>
        </div>
      </div>

      <!-- Bottom: mission, vision, why -->
      <div class="mt-12 grid items-center gap-8 lg:grid-cols-[1fr_1fr_1fr]">
        <div class="glass-card p-6">
          <h3 class="flex items-center gap-3 text-xl font-semibold text-white">
            <span class="text-2xl text-brand">◎</span> Our Mission
          </h3>
          <p class="mt-4 text-sm text-slate-300">
            To empower communities with intelligent insights and early warnings for disaster
            preparedness and sustainable management of natural resources.
          </p>
        </div>

        <div class="glass-card p-6">
          <h3 class="flex items-center gap-3 text-xl font-semibold text-white">
            <span class="text-2xl text-sky-400">◉</span> Our Vision
          </h3>
          <p class="mt-4 text-sm text-slate-300">
            A disaster-resilient world where technology and nature coexist for a safer, greener
            and more sustainable future.
          </p>
        </div>

        <div class="lg:pl-6">
          <h3 class="flex items-center gap-4 text-2xl font-bold text-white">
            <span class="hidden h-px w-10 bg-white/40 sm:block"></span>
            Why <span class="text-brand">GeoShield</span>?
          </h3>
          <ul class="mt-6 space-y-3">
            <li v-for="r in reasons" :key="r" class="flex items-center gap-3 text-sm text-slate-200">
              <span class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-bold text-navy-950">✓</span>
              {{ r }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>