<script setup lang="ts">
const { initials } = useAuth()
const { logout, loggingOut } = useLogout()
const sidebarOpen = ref(false)
</script>

<template>
  <div class="min-h-screen bg-navy-950 text-slate-200 lg:flex">
    <!-- dark overlay behind the sidebar on phones -->
    <div v-if="sidebarOpen" class="fixed inset-0 z-30 bg-black/60 lg:hidden" @click="sidebarOpen = false"></div>

    <DashboardSidebar :open="sidebarOpen" @close="sidebarOpen = false" />

    <div class="relative min-w-0 flex-1">
      <!-- Earth glow at the top of the page, fading out -->
      <div class="pointer-events-none absolute inset-x-0 top-0 h-80">
        <img
          src="/earth-horizon.jpg"
          alt=""
          class="h-full w-full object-cover opacity-35"
          style="-webkit-mask-image: linear-gradient(to bottom, #000 20%, transparent 100%);
                 mask-image: linear-gradient(to bottom, #000 20%, transparent 100%)"
        />
      </div>

      <div class="relative px-4 py-5 sm:px-6 lg:px-8">
        <!-- Top bar -->
        <div class="flex items-center justify-between gap-4">
          <div class="flex items-center gap-3">
            <button class="text-white lg:hidden" aria-label="Open menu" @click="sidebarOpen = true">
              <svg class="h-7 w-7" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <p class="hidden items-center gap-3 text-sm text-slate-200 sm:flex">
              <svg class="h-6 w-10 text-brand" viewBox="0 0 40 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M1 12h8l3-8 5 16 4-12 3 4h15" />
              </svg>
              AI-Powered Disaster Intelligence
            </p>
          </div>

          <div class="flex items-center gap-4">
            <p class="hidden items-center gap-2 text-sm text-slate-200 md:flex">
              <span class="text-brand">❦</span>
              Building Resilience for a Sustainable Future
            </p>
            <!-- bell -->
            <!-- <button class="relative text-slate-200 hover:text-white" aria-label="Notifications">
              <svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                <path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4l2-2z M10 21h4" />
              </svg>
              <span class="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-risk-veryhigh"></span>
            </button> -->
            <!-- avatar: later show the logged-in user's initials -->
                        <span class="flex h-10 w-10 items-center justify-center rounded-full border border-brand/50 bg-navy-800 text-sm font-semibold text-white">
              {{ initials }}
            </span>
            <button
                type="button"
                :disabled="loggingOut"
                aria-label="Logout"
                class="flex items-center gap-2 rounded-full border border-white/20 bg-navy-900/70 px-3 py-2.5 text-sm font-semibold text-white transition hover:border-red-400 hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-70 sm:px-5"
                @click="logout"
              >
                <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4 M16 17l5-5-5-5 M21 12H9" />
                </svg>
                <span class="hidden sm:inline">{{ loggingOut ? 'Logging out…' : 'Logout' }}</span>
              </button>
          </div>
        </div>

        <slot />
      </div>
    </div>
  </div>
</template>