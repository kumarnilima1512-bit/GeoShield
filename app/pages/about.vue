<script setup lang="ts">
// Page title in the browser tab
useHead({ title: 'About | GeoShield' })

const steps = [
  { title: 'Collect', text: 'Satellite imagery, rainfall and terrain data are gathered for each watershed.' },
  { title: 'Analyze', text: 'Our AI models study the data to find areas at risk of landslides and floods.' },
  { title: 'Map', text: 'Results are shown as colour-coded risk zones on an interactive GIS map.' },
  { title: 'Alert', text: 'Early warnings are sent so communities can act in time.' },
]

// Project team members
const team = [
  { name: 'Muskan', role: 'Frontend Developer' },
  { name: 'Nilima', role: 'Backend Developer' },
  { name: 'Prachi', role: 'Model Training' },
  { name: 'Payel', role: 'Model Training' },
  { name: 'Debjit', role: 'Model Training' },
]
</script>

<template>
  <div>
    <PageHeader
      label="ABOUT GEOSHIELD"
      title="Protecting Lives. Preserving Nature."
      text="GeoShield combines AI, GIS and remote sensing to monitor watersheds and warn communities about landslides and floods early."
    />

    <!-- Mission and Vision -->
    <section class="mx-auto grid max-w-7xl gap-6 px-6 md:grid-cols-2">
      <div class="glass-card p-8">
        <h2 class="text-xl font-bold text-brand">Our Mission</h2>
        <p class="mt-3 text-slate-300">
          To turn satellite and terrain data into clear, timely risk information that helps
          people prepare for natural disasters.
        </p>
      </div>
      <div class="glass-card p-8">
        <h2 class="text-xl font-bold text-brand-teal">Our Vision</h2>
        <p class="mt-3 text-slate-300">
          A disaster resilient world where every community gets a warning in time, and
          watersheds are protected for future generations.
        </p>
      </div>
    </section>

    <!-- How it works -->
    <section class="mx-auto max-w-7xl px-6 py-20">
      <h2 class="section-title text-center">How GeoShield Works</h2>
      <div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div v-for="(step, i) in steps" :key="step.title" class="glass-card p-6">
          <span class="flex h-10 w-10 items-center justify-center rounded-full bg-brand/15 font-bold text-brand">
            {{ i + 1 }}
          </span>
          <h3 class="mt-4 text-lg font-semibold text-white">{{ step.title }}</h3>
          <p class="mt-2 text-sm text-slate-400">{{ step.text }}</p>
        </div>
      </div>
    </section>

    <!-- Team -->
    <section class="mx-auto max-w-7xl px-6 pb-20">
      <h2 class="section-title text-center">Meet the Team</h2>
      <div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
        <div v-for="member in team" :key="member.name" class="glass-card p-6 text-center">
          <div class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-brand to-brand-teal text-2xl font-bold text-navy-950">
            {{ member.name[0] }}
          </div>
          <h3 class="mt-4 font-semibold text-white">{{ member.name }}</h3>
          <p class="mt-1 text-xs text-slate-400">{{ member.role }}</p>
        </div>
      </div>
    </section>
  </div>
</template>