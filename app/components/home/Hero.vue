<template>
  <section class="relative overflow-hidden">
    <!-- Soft glow in the background -->
    <div class="pointer-events-none absolute inset-0">
      <div class="absolute -right-40 top-0 h-[40rem] w-[40rem] rounded-full bg-brand-teal/20 blur-3xl"></div>
      <div class="absolute right-20 top-40 h-96 w-96 rounded-full bg-brand/10 blur-3xl"></div>
    </div>

    <div class="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">
      <!-- Left: text -->
      <div>
        <p class="text-xs font-semibold tracking-[0.2em] text-brand">
          AI-POWERED • GIS-DRIVEN • DISASTER READY
        </p>

        <h1 class="mt-4 text-5xl font-extrabold leading-tight text-white md:text-7xl">
          Predict. Protect.
          <span class="text-brand">Preserve.</span>
        </h1>
        <div class="mt-2 h-1 w-56 rounded-full bg-gradient-to-r from-brand to-transparent"></div>

        <h2 class="mt-8 text-2xl font-semibold text-white md:text-3xl">
          AI-Powered Watershed &amp; Early Disaster Warning System.
        </h2>
        <p class="mt-4 max-w-md text-slate-300">
          Monitor. Analyze. Alert — for a safer, greener and more resilient tomorrow.
        </p>

        <div class="mt-8 flex flex-wrap gap-4">
          <NuxtLink to="/dashboard" class="btn-primary">
            Explore Dashboard
            <span aria-hidden="true">→</span>
          </NuxtLink>
          <button class="btn-outline">
            <span aria-hidden="true">▷</span>
            Watch Demo
          </button>
        </div>
      </div>

      <!-- Right: globe (made with CSS for now) -->
      <div class="relative mx-auto flex h-80 w-80 items-center justify-center md:h-[28rem] md:w-[28rem]">
        <!-- radar rings -->
        <div class="absolute inset-0 rounded-full border border-brand/20"></div>
        <div class="absolute inset-8 rounded-full border border-brand/20"></div>

        <!-- the globe -->
        <div
          class="relative h-4/5 w-4/5 rounded-full shadow-[0_0_80px_rgba(45,212,191,0.35)]
                 bg-[radial-gradient(circle_at_30%_30%,#2dd4bf_0%,#0c4a6e_45%,#07111f_100%)]"
        >
          <!-- risk hotspot -->
          <div class="absolute left-[55%] top-[35%] h-24 w-24 rounded-full bg-risk-high/70 blur-xl"></div>
          <div class="absolute left-[60%] top-[42%] h-12 w-12 rounded-full bg-risk-veryhigh/80 blur-lg"></div>
        </div>

        <!-- Landslide risk badge -->
        <div class="glass-card absolute right-0 top-4 flex items-center gap-3 px-4 py-3">
          <span class="text-2xl text-risk-veryhigh">⚠</span>
          <div>
            <p class="text-xs text-slate-300">Landslide Risk</p>
            <p class="text-sm font-bold text-risk-veryhigh">High</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>