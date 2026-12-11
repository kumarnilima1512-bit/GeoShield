<script setup lang="ts">
// Three small highlights. Edit this list to change them.
const pillars = [
  {
    label: 'Build Resilience',
    color: 'text-brand',
    icon: 'M5 19c0-8 5-13 14-14 0 9-5 14-14 14Z M5 19c2-4 5-7 9-9',
  },
  {
    label: 'Protect Lives',
    color: 'text-sky-400',
    icon: 'M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0 M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18',
  },
  {
    label: 'Preserve Nature',
    color: 'text-brand',
    icon: 'M12 21v-9 M12 12c0-4-3-6-7-6 0 4 3 6 7 6Z M12 14c0-3 2-5 6-5 0 3-2 5-6 5Z',
  },
]
</script>

<template>
  <section class="border-t border-white/10 bg-navy-900">
    <div class="mx-auto grid max-w-7xl items-center lg:grid-cols-2">
      <!-- Left: photo with a curved edge -->
      <div class="h-40 overflow-hidden sm:h-56 lg:h-full lg:min-h-[22rem] lg:rounded-r-[8rem]">
        <img
          src="/about-landslide.jpg"
          alt="Landslide on a forested mountain slope"
          class="h-full w-full object-cover"
        />
      </div>

      <!-- Right: text -->
      <div class="px-6 py-8 lg:px-16 lg:py-12">
        <h2 class="text-3xl font-bold text-white md:text-4xl">
          About <span class="text-brand">GeoShield</span>
        </h2>
        <p class="mt-4 max-w-xl text-slate-300">
          GeoShield is an AI-powered platform designed to predict and mitigate natural
          disasters, focusing on landslides, floods, and watershed management. By combining
          satellite data, GIS technology, and machine learning, we aim to build a safer,
          more resilient future.
        </p>

        <div class="mt-5 flex flex-wrap items-center gap-4 sm:mt-8 sm:gap-6">
          <ul class="grid w-full grid-cols-3 gap-2 sm:flex sm:w-auto sm:flex-wrap sm:gap-0 sm:divide-x sm:divide-white/10">
            <li
              v-for="p in pillars"
              :key="p.label"
              class="flex flex-col items-center gap-2 text-center text-xs text-slate-300 sm:px-6 sm:first:pl-0"
            >
              <svg
                class="h-7 w-7"
                :class="p.color"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path :d="p.icon" />
              </svg>
              {{ p.label }}
            </li>
          </ul>

          <NuxtLink to="/about" class="btn-outline !border-brand/60 !text-brand hover:bg-brand/10 sm:ml-auto">
            Learn More
            <span aria-hidden="true">→</span>
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>