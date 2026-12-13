<script setup lang="ts">
const demoOpen = ref(false)
</script>
<template>
  <section class="relative overflow-hidden">
           <!-- Deep-space background that fades into the page -->
    <div class="pointer-events-none absolute inset-0">
      <div class="absolute inset-0 bg-[url('/space-bg.jpg')] bg-cover bg-center"></div>
      <!-- keep the left side dark so the text is easy to read -->
      <div class="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-950/30 to-transparent"></div>
      <!-- fade the bottom into the next section so there is no hard edge -->
      <div class="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-navy-950"></div>
    </div>

<div class="relative mx-auto grid max-w-7xl items-center gap-4 px-6 py-8 sm:py-12 lg:grid-cols-2 lg:gap-12 lg:py-24">      <!-- Left: text -->
      <div>
        <p class="text-xs font-semibold tracking-[0.2em] text-brand">
          AI-POWERED • GIS-DRIVEN • DISASTER READY
        </p>

        <h1 class="mt-3 text-4xl font-extrabold leading-tight text-white sm:text-5xl md:text-7xl">
          Predict. Protect.
          <span class="text-brand">Preserve.</span>
        </h1>
        <div class="mt-2 h-1 w-56 rounded-full bg-gradient-to-r from-brand to-transparent"></div>

        <h2 class="mt-5 text-xl font-semibold text-white sm:text-2xl md:text-3xl lg:mt-8">
          AI-Powered Watershed Monitoring &amp; Early Disaster Warning System.
        </h2>
        <p class="mt-4 max-w-md text-slate-300">
          Monitor. Analyze. Alert — for a safer, greener and more resilient tomorrow.
        </p>

        <div class="mt-6 grid grid-cols-2 gap-3 sm:flex sm:gap-4 lg:mt-8">
  <NuxtLink to="/dashboard" class="btn-primary justify-center !px-4 text-sm sm:!px-6 sm:text-base">
            Try Now
            <span aria-hidden="true">→</span>
          </NuxtLink>
                    <button
            type="button"
            class="btn-outline justify-center !px-4 text-sm sm:!px-6 sm:text-base"
            @click="demoOpen = true"
          >
            <span aria-hidden="true">▷</span>
            Watch Demo
          </button>
        </div>
      </div>

            <!-- Right: real 3D Earth -->
      <div class="relative mx-auto h-80 w-80 sm:h-[26rem] sm:w-[26rem] lg:h-[34rem] lg:w-[34rem]">
              <!-- Right: globe -->
      <div class="mx-auto w-full max-w-[15rem] sm:max-w-sm lg:max-w-none">
  <HomeGlobe />
</div>

        <!-- Landslide risk badge -->
        <!-- <div class="glass-card pointer-events-none absolute right-0 top-4 flex items-center gap-3 px-4 py-3">
          <span class="text-2xl text-risk-veryhigh">⚠</span>
          <div>
            <p class="text-xs text-slate-300">Landslide Risk</p>
            <p class="text-sm font-bold text-risk-veryhigh">High</p>
          </div>
        </div> -->
      </div>
    </div>
        <HomeDemoModal v-model="demoOpen" />
  </section>
</template>