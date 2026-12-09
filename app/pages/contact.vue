<script setup lang="ts">
useHead({ title: 'Contact | GeoShield' })

const info = [
  { title: 'Our Office', lines: ['Salt Lake Electronics Complex,', 'Kolkata – 700091, West Bengal, India'],
    icon: 'M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z M12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z' },
  { title: 'Email Us', lines: ['geoshield@research.in'],
    icon: 'M3 5h18v14H3z M3 7l9 6 9-6' },
  { title: 'Call Us', lines: ['+91 98765 43210'],
    icon: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z' },
  { title: 'Our Hours', lines: ['Mon – Sat: 9:00 AM – 6:00 PM (IST)'],
    icon: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z M12 7v5l3 2' },
]

const subjects = ['General Question', 'Collaboration', 'Report an Issue', 'Feedback']

const quickLinks = [
  { label: 'Home', to: '/' }, { label: 'Dashboard', to: '/dashboard' },
  { label: 'About', to: '/about' }, { label: 'Research', to: '/research' },
  { label: 'Features', to: '/features' }, { label: 'Contact', to: '/contact' },
]

// Form state
const form = reactive({ name: '', email: '', subject: '', message: '' })
const sent = ref(false)

function submit() {
  // TODO (Nilima): send `form` to the backend here
  console.log('Contact form:', { ...form })
  sent.value = true
  form.name = form.email = form.subject = form.message = ''
  setTimeout(() => (sent.value = false), 4000)
}

// Shared look for inputs
const input =
  'w-full rounded-xl border border-white/15 bg-navy-900/70 px-4 py-3 text-sm text-white placeholder-slate-400 outline-none transition focus:border-brand focus:ring-1 focus:ring-brand'
</script>

<template>
  <div class="relative overflow-hidden">
    <div class="pointer-events-none absolute inset-0">
      <div class="absolute -right-32 -top-20 h-[40rem] w-[40rem] rounded-full bg-brand-teal/15 blur-3xl"></div>
    </div>

    <div class="relative mx-auto max-w-7xl px-6 py-16">
      <div class="grid gap-12 lg:grid-cols-2">
        <!-- Left -->
        <div>
          <p class="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-brand">
            LET'S STAY CONNECTED <span class="h-px w-16 bg-brand/40"></span>
          </p>
          <h1 class="mt-4 text-5xl font-extrabold text-white md:text-7xl">
            Contact <span class="text-brand">Us</span>
          </h1>
          <p class="mt-5 max-w-md text-lg text-slate-200">
            Have questions, suggestions or collaboration ideas? We'd love to hear from you!
          </p>
          <div class="mt-5 h-1 w-32 rounded-full bg-gradient-to-r from-brand to-transparent"></div>

          <ul class="mt-10 space-y-5">
            <li v-for="i in info" :key="i.title" class="flex items-center gap-4">
              <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-brand/50 text-brand">
                <svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                     stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                  <path :d="i.icon" />
                </svg>
              </div>
              <div>
                <p class="font-semibold text-white">{{ i.title }}</p>
                <p v-for="l in i.lines" :key="l" class="text-sm text-slate-300">{{ l }}</p>
              </div>
            </li>
          </ul>
        </div>

        <!-- Right: form -->
        <form class="glass-card self-start border-brand/30 p-6 md:p-8" @submit.prevent="submit">
          <div class="flex items-center justify-between gap-3">
            <h2 class="flex items-center gap-3 text-xl font-semibold text-white">
              <span class="text-brand">➤</span> Send Us a Message
            </h2>
            <span class="rounded-full border border-brand/40 px-3 py-1 text-xs text-white">⚡ We'll reply soon!</span>
          </div>

          <div class="mt-6 grid gap-4 sm:grid-cols-2">
            <input v-model="form.name" type="text" required placeholder="Your Name *" :class="input" />
            <input v-model="form.email" type="email" required placeholder="Your Email *" :class="input" />
          </div>

          <select v-model="form.subject" required :class="[input, 'mt-4']">
            <option value="" disabled>Select Subject</option>
            <option v-for="s in subjects" :key="s" :value="s">{{ s }}</option>
          </select>

          <textarea v-model="form.message" required rows="5" placeholder="Your Message..." :class="[input, 'mt-4 resize-none']"></textarea>

          <button type="submit" class="btn-primary mt-4 w-full justify-center">
            Send Message <span aria-hidden="true">→</span>
          </button>

          <p v-if="sent" class="mt-4 rounded-lg bg-brand/15 px-4 py-3 text-center text-sm text-brand">
            ✓ Thanks! Your message has been sent.
          </p>
        </form>
      </div>

      <!-- Follow + quick links -->
      <div class="glass-card mt-14 grid gap-8 p-6 md:grid-cols-2">
        <div>
          <h3 class="text-lg font-semibold text-white">Follow Our Journey</h3>
          <p class="mt-1 text-sm text-slate-400">Stay updated with our latest research, projects and insights.</p>
          <div class="mt-4 flex gap-3">
            <a href="https://github.com/kumarnilima1512-bit/GeoShield" target="_blank" rel="noopener"
               class="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-sm text-white hover:border-brand hover:text-brand">GH</a>
            <a href="#" class="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-sm text-white hover:border-brand hover:text-brand">in</a>
            <a href="#" class="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-sm text-white hover:border-brand hover:text-brand">YT</a>
            <a href="#" class="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-sm text-white hover:border-brand hover:text-brand">X</a>
          </div>
        </div>

        <div class="md:border-l md:border-white/10 md:pl-8">
          <h3 class="text-lg font-semibold text-white">Quick Links</h3>
          <ul class="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-slate-300">
            <li v-for="l in quickLinks" :key="l.to">
              <NuxtLink :to="l.to" class="flex items-center justify-between hover:text-brand">
                {{ l.label }} <span class="text-slate-500">›</span>
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>