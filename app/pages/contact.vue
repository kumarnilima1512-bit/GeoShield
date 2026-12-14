<script setup lang="ts">
useHead({ title: 'Contact | GeoShield' })

const REPO = 'https://github.com/kumarnilima1512-bit/GeoShield'

const info = [
  {
    title: 'Email Us',
    text: 'geoshieldadmin@gmail.com',
    href: 'mailto:geoshieldadmin@gmail.com',
    external: false,
    icon: 'M3 5h18v14H3z M3 7l9 6 9-6',
  },
  {
    title: 'GitHub',
    text: 'kumarnilima1512-bit/GeoShield',
    href: REPO,
    external: true,
    icon: 'M8 7l-5 5 5 5 M16 7l5 5-5 5 M14 4l-4 16',
  },
]

// Keep this list in sync with the server
const subjects = ['General Question', 'Collaboration', 'Report an Issue', 'Feedback']

// ---------------- Form ----------------
const MAX_MESSAGE = 1000

const form = reactive({ name: '', email: '', subject: '', message: '', website: '' }) // "website" is the spam trap
const fieldErrors = reactive({ name: '', email: '', subject: '', message: '' })
const status = ref<'idle' | 'sending' | 'success' | 'error'>('idle')
const feedback = ref('')

function validate() {
  fieldErrors.name = form.name.trim().length >= 2 ? '' : 'Please enter your name.'
  fieldErrors.email = /^\S+@\S+\.\S+$/.test(form.email.trim()) ? '' : 'Please enter a valid email address.'
  fieldErrors.subject = form.subject ? '' : 'Please choose a subject.'
  fieldErrors.message = form.message.trim().length >= 10 ? '' : 'Please write at least 10 characters.'
  return !Object.values(fieldErrors).some(Boolean)
}

async function submit() {
  if (status.value === 'sending') return
  feedback.value = ''
  if (!validate()) return

  if (form.website) {
    status.value = 'success'
    feedback.value = 'Thanks! Your message has been sent.'
    return
  }

  status.value = 'sending'
  try {
    await $fetch('/api/contact', {
      method: 'POST',
      timeout: 15000,
      body: {
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject,
        message: form.message.trim(),
        website: form.website,
      },
    })
    status.value = 'success'
    feedback.value = 'Thanks! Your message has been sent. We will reply soon.'
    form.name = form.email = form.subject = form.message = ''
  } catch (e: any) {
    status.value = 'error'
    const code = e?.statusCode ?? e?.status
    feedback.value =
      code === 429
        ? 'Too many messages. Please try again in a little while.'
        : code === 404 || code === 501
          ? 'The contact service is not available yet. Please email us directly.'
          : code === 400
            ? 'Please check the details and try again.'
            : 'Sorry, we could not send your message. Please try again.'
  }
}

const baseInput =
  'w-full rounded-xl border bg-navy-900/70 px-4 py-3 text-sm text-white placeholder-slate-400 outline-none transition focus:border-brand focus:ring-1 focus:ring-brand'
function field(key: keyof typeof fieldErrors) {
  return [baseInput, fieldErrors[key] ? 'border-risk-veryhigh/70' : 'border-white/15']
}
</script>

<template>
  <div class="relative overflow-hidden">
    <div class="pointer-events-none absolute inset-0">
      <div class="absolute -right-32 -top-20 h-[40rem] w-[40rem] rounded-full bg-brand-teal/15 blur-3xl"></div>
    </div>

    <div class="relative mx-auto max-w-7xl px-6 py-8 sm:py-16">
      <div class="grid gap-10 lg:grid-cols-2 lg:gap-12">
        <!-- Left -->
        <div>
          <p class="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-brand">
            LET'S STAY CONNECTED <span class="h-px w-16 bg-brand/40"></span>
          </p>
          <h1 class="mt-4 text-4xl font-extrabold text-white sm:text-5xl md:text-7xl">
            Contact <span class="text-brand">Us</span>
          </h1>
          <p class="mt-4 max-w-md text-base text-slate-200 sm:mt-5 sm:text-lg">
            Have questions, suggestions or collaboration ideas? We'd love to hear from you!
          </p>
          <div class="mt-5 h-1 w-32 rounded-full bg-gradient-to-r from-brand to-transparent"></div>

          <ul class="mt-8 space-y-5 sm:mt-10">
            <li v-for="i in info" :key="i.title" class="flex items-center gap-4">
              <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-brand/50 text-brand">
                <svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                     stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                  <path :d="i.icon" />
                </svg>
              </div>
              <div class="min-w-0">
                <p class="font-semibold text-white">{{ i.title }}</p>
                <a
                  :href="i.href"
                  :target="i.external ? '_blank' : undefined"
                  :rel="i.external ? 'noopener' : undefined"
                  class="break-all text-sm text-slate-300 hover:text-brand"
                >
                  {{ i.text }}
                </a>
              </div>
            </li>
          </ul>
        </div>

        <!-- Right: form -->
        <form class="glass-card self-start border-brand/30 p-5 sm:p-6 md:p-8" novalidate @submit.prevent="submit">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <h2 class="flex items-center gap-3 text-xl font-semibold text-white">
              <span class="text-brand">➤</span> Send Us a Message
            </h2>
            <span class="rounded-full border border-brand/40 px-3 py-1 text-xs text-white">We'll reply soon!</span>
          </div>

          <!-- Spam trap: invisible to people, bots fill it in -->
          <div class="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
            <label>Leave this empty
              <input v-model="form.website" type="text" name="website" tabindex="-1" autocomplete="off" />
            </label>
          </div>

          <div class="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <label for="c-name" class="sr-only">Your name</label>
              <input
                id="c-name" v-model="form.name" type="text" name="name" autocomplete="name" maxlength="100"
                placeholder="Your Name *" :class="field('name')" :aria-invalid="!!fieldErrors.name"
                @input="fieldErrors.name = ''"
              />
              <p v-if="fieldErrors.name" class="mt-1 text-xs text-red-300">{{ fieldErrors.name }}</p>
            </div>
            <div>
              <label for="c-email" class="sr-only">Your email</label>
              <input
                id="c-email" v-model="form.email" type="email" name="email" autocomplete="email" maxlength="200"
                placeholder="Your Email *" :class="field('email')" :aria-invalid="!!fieldErrors.email"
                @input="fieldErrors.email = ''"
              />
              <p v-if="fieldErrors.email" class="mt-1 text-xs text-red-300">{{ fieldErrors.email }}</p>
            </div>
          </div>

          <div class="mt-4">
            <label for="c-subject" class="sr-only">Subject</label>
            <select
              id="c-subject" v-model="form.subject" name="subject"
              :class="field('subject')" :aria-invalid="!!fieldErrors.subject"
              @change="fieldErrors.subject = ''"
            >
              <option value="" disabled>Select Subject</option>
              <option v-for="s in subjects" :key="s" :value="s">{{ s }}</option>
            </select>
            <p v-if="fieldErrors.subject" class="mt-1 text-xs text-red-300">{{ fieldErrors.subject }}</p>
          </div>

          <div class="mt-4">
            <label for="c-message" class="sr-only">Your message</label>
            <textarea
              id="c-message" v-model="form.message" name="message" rows="5" :maxlength="MAX_MESSAGE"
              placeholder="Your Message..." :class="[field('message'), 'resize-none']"
              :aria-invalid="!!fieldErrors.message" @input="fieldErrors.message = ''"
            ></textarea>
            <div class="mt-1 flex justify-between gap-3 text-xs">
              <p class="text-red-300">{{ fieldErrors.message }}</p>
              <p class="shrink-0 text-slate-500">{{ form.message.length }}/{{ MAX_MESSAGE }}</p>
            </div>
          </div>

          <button
            type="submit"
            :disabled="status === 'sending'"
            class="btn-primary mt-3 w-full justify-center disabled:cursor-wait disabled:opacity-70"
          >
            <span v-if="status === 'sending'">Sending…</span>
            <template v-else>Send Message <span aria-hidden="true">→</span></template>
          </button>

          <p
            v-if="feedback"
            role="status"
            aria-live="polite"
            class="mt-4 rounded-lg px-4 py-3 text-center text-sm"
            :class="status === 'success' ? 'bg-brand/15 text-brand' : 'bg-risk-veryhigh/15 text-red-300'"
          >
            {{ feedback }}
          </p>
        </form>
      </div>
    </div>
  </div>
</template>