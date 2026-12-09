<script setup lang="ts">
// Props are the "inputs" of a component. Each page passes its own label, title and text.
defineProps<{
  label: string
  title: string
  text?: string
}>()
</script>

<template>
  <section class="relative overflow-hidden">
    <div class="pointer-events-none absolute inset-0">
      <div class="absolute -right-40 -top-20 h-[30rem] w-[30rem] rounded-full bg-brand-teal/15 blur-3xl"></div>
    </div>
    <div class="relative mx-auto max-w-7xl px-6 py-16 text-center lg:py-24">
      <p class="flex items-center justify-center gap-4 text-xs font-semibold tracking-[0.2em] text-brand">
        <span class="h-px w-12 bg-brand/40"></span>
        {{ label }}
        <span class="h-px w-12 bg-brand/40"></span>
      </p>
      <h1 class="mt-4 text-4xl font-extrabold text-white md:text-6xl">{{ title }}</h1>
      <p v-if="text" class="mx-auto mt-4 max-w-2xl text-slate-300">{{ text }}</p>
    </div>
  </section>
</template>