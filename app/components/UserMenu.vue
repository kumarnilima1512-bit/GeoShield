<script setup lang="ts">
const { user, initials, logout } = useAuth()
const route = useRoute()

const open = ref(false)
const root = ref<HTMLElement | null>(null)

// Close when clicking outside, or when the page changes
function onDocClick(e: MouseEvent) {
  if (root.value && !root.value.contains(e.target as Node)) open.value = false
}
onMounted(() => document.addEventListener('click', onDocClick))
onBeforeUnmount(() => document.removeEventListener('click', onDocClick))
watch(() => route.fullPath, () => (open.value = false))
</script>

<template>
  <div ref="root" class="relative">
    <button
      type="button"
      class="flex items-center gap-2 rounded-full border border-brand/50 bg-navy-800 p-0.5 pr-3 text-sm text-white transition hover:border-brand"
      aria-haspopup="menu"
      :aria-expanded="open"
      @click="open = !open"
    >
      <img
        v-if="user?.avatar"
        :src="user.avatar"
        alt=""
        referrerpolicy="no-referrer"
        class="h-9 w-9 rounded-full object-cover"
      />
      <span v-else class="flex h-9 w-9 items-center justify-center rounded-full bg-brand/20 font-semibold text-brand">
        {{ initials }}
      </span>
      <span class="hidden max-w-[8rem] truncate sm:block">{{ user?.name }}</span>
    </button>

    <div
      v-if="open"
      role="menu"
      class="absolute right-0 z-50 mt-2 w-60 overflow-hidden rounded-xl border border-white/15 bg-navy-800 shadow-xl"
    >
      <div class="border-b border-white/10 px-4 py-3">
        <p class="truncate font-semibold text-white">{{ user?.name }}</p>
        <p class="truncate text-xs text-slate-400">{{ user?.email }}</p>
      </div>
      <NuxtLink
        v-if="route.path !== '/dashboard'"
        to="/dashboard"
        role="menuitem"
        class="block px-4 py-2.5 text-sm text-slate-200 hover:bg-white/5"
      >
        Dashboard
      </NuxtLink>
      <button
        type="button"
        role="menuitem"
        class="block w-full px-4 py-2.5 text-left text-sm text-red-300 hover:bg-white/5"
        @click="logout"
      >
        Logout
      </button>
    </div>
  </div>
</template>