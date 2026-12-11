<script setup lang="ts">
// ====== SET ONE OF THESE WHEN YOUR DEMO VIDEO IS READY ======
// Option A (recommended): a YouTube video. Use only the ID, the part after "v=" in the link.
//   https://www.youtube.com/watch?v=AbC123xyz  →  'AbC123xyz'
const DEMO_YOUTUBE_ID = 'THyt_Irnk1Q?si=rEDE9lQW-yy4G0yP'
// Option B: a video file inside the public folder, for example '/demo.mp4' (keep it small)
const DEMO_FILE = ''
// ============================================================

const props = defineProps<{ modelValue: boolean }>()
const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>()

const closeBtn = ref<HTMLButtonElement | null>(null)

const close = () => emit('update:modelValue', false)

const embedUrl = computed(() =>
  DEMO_YOUTUBE_ID
    ? `https://www.youtube-nocookie.com/embed/${DEMO_YOUTUBE_ID}?autoplay=1&rel=0`
    : '',
)

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') close()
}

// When it opens: stop the page behind from scrolling, listen for Esc, focus the close button
watch(
  () => props.modelValue,
  (open) => {
    if (!import.meta.client) return
    document.body.style.overflow = open ? 'hidden' : ''
    if (open) {
      window.addEventListener('keydown', onKey)
      nextTick(() => closeBtn.value?.focus())
    } else {
      window.removeEventListener('keydown', onKey)
    }
  },
)

onBeforeUnmount(() => {
  if (!import.meta.client) return
  document.body.style.overflow = ''
  window.removeEventListener('keydown', onKey)
})
</script>

<template>
  <ClientOnly>
    <Teleport to="body">
      <div
        v-if="modelValue"
        class="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        aria-label="GeoShield demo video"
        @click.self="close"
      >
        <div class="w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-navy-900 shadow-glow">
          <!-- Title bar -->
          <div class="flex items-center justify-between border-b border-white/10 px-5 py-3">
            <p class="font-semibold text-white">GeoShield <span class="text-brand">Demo</span></p>
            <button
              ref="closeBtn"
              type="button"
              class="flex h-9 w-9 items-center justify-center rounded-full text-slate-300 transition hover:bg-white/10 hover:text-white"
              aria-label="Close demo"
              @click="close"
            >
              ✕
            </button>
          </div>

          <!-- Video area (it only exists while open, so closing the pop-up stops the video) -->
          <div class="aspect-video w-full bg-black">
            <iframe
              v-if="embedUrl"
              :src="embedUrl"
              title="GeoShield demo video"
              class="h-full w-full"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowfullscreen
            ></iframe>

            <video
              v-else-if="DEMO_FILE"
              :src="DEMO_FILE"
              class="h-full w-full"
              controls
              autoplay
              playsinline
            ></video>

            <!-- No video yet -->
            <div v-else class="flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
              <span class="flex h-16 w-16 items-center justify-center rounded-full border border-brand/50 text-2xl text-brand">▷</span>
              <p class="text-lg font-semibold text-white">Demo video coming soon</p>
              <p class="max-w-sm text-sm text-slate-300">
                We're preparing a walkthrough of GeoShield. In the meantime, have a look at what it can do.
              </p>
              <NuxtLink to="/features" class="btn-primary !px-5 !py-2 text-sm" @click="close">
                See the Features <span aria-hidden="true">→</span>
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </ClientOnly>
</template>