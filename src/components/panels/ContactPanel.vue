<template>
  <section class="space-y-6 pt-8">
    <p class="panel-title">UPLINK_STATION // EXTERNAL_COMMS</p>
    <h2 class="font-mono text-3xl font-bold text-[var(--color-text)]">OPEN CHANNEL</h2>

    <div class="terminal-card overflow-hidden rounded-lg">
      <div class="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span class="h-3 w-3 rounded-full bg-red-400" />
        <span class="h-3 w-3 rounded-full bg-yellow-300" />
        <span class="h-3 w-3 rounded-full bg-emerald-400" />
        <span class="ml-3 font-mono text-[10px] tracking-widest text-[var(--color-muted)]">uplink_terminal_v2.0</span>
      </div>

      <div class="p-5">
        <p class="mb-5 min-h-6 font-mono text-sm text-cyan-400">
          {{ typedText }}<span class="animate-pulse">_</span>
        </p>

        <Transition name="fade" mode="out-in">
          <form v-if="!sent" class="space-y-4" @submit.prevent="submit">
            <label class="block">
              <span class="mb-2 block font-mono text-[10px] tracking-widest text-[var(--color-muted)]">IDENTIFIER</span>
              <input
                v-model="form.name"
                class="min-h-11 w-full rounded border border-white/10 bg-black/20 px-3 text-[var(--color-text)]"
                required
                autocomplete="name"
              />
            </label>

            <label class="block">
              <span class="mb-2 block font-mono text-[10px] tracking-widest text-[var(--color-muted)]">RETURN_ADDR</span>
              <input
                v-model="form.email"
                class="min-h-11 w-full rounded border border-white/10 bg-black/20 px-3 text-[var(--color-text)]"
                type="email"
                required
                autocomplete="email"
              />
            </label>

            <label class="block">
              <span class="mb-2 block font-mono text-[10px] tracking-widest text-[var(--color-muted)]">PAYLOAD</span>
              <textarea
                v-model="form.message"
                class="w-full resize-none rounded border border-white/10 bg-black/20 px-3 py-3 text-[var(--color-text)]"
                rows="4"
                required
              />
            </label>

            <button
              class="glow-cyan inline-flex min-h-11 items-center gap-2 rounded bg-cyan-400 px-5 font-mono text-xs font-bold tracking-widest text-black"
              type="submit"
            >
              <SendIcon class="h-4 w-4" />
              TRANSMIT
            </button>
          </form>

          <div v-else class="flex min-h-56 flex-col items-center justify-center rounded border border-cyan-400/30 bg-cyan-400/5 text-center">
            <CheckCircleIcon class="h-12 w-12 text-cyan-400" />
            <p class="mt-4 font-mono text-sm tracking-widest text-cyan-400">TRANSMISSION_SENT</p>
          </div>
        </Transition>
      </div>
    </div>

    <div class="glass-hud rounded-lg p-5">
      <p class="mb-4 font-mono text-[10px] tracking-widest text-[var(--color-muted)]">DIRECT_LINKS</p>
      <div class="grid gap-3 sm:grid-cols-2">
        <a
          v-for="link in links"
          :key="link.label"
          class="flex min-h-11 items-center gap-3 rounded border border-white/10 px-3 py-3 text-[var(--color-text)] transition-colors hover:border-cyan-400/60 hover:text-cyan-400"
          :href="link.href"
          :target="link.external ? '_blank' : undefined"
          :rel="link.external ? 'noopener noreferrer' : undefined"
          :aria-label="link.ariaLabel"
        >
          <component :is="link.icon" class="h-4 w-4 flex-shrink-0 text-cyan-400" />
          <span class="min-w-0">
            <span class="block font-mono text-[9px] tracking-widest text-[var(--color-muted)]">{{ link.label }}</span>
            <span class="block break-words text-sm">{{ link.value }}</span>
          </span>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { markRaw, onMounted, reactive, ref } from 'vue'
import {
  CheckCircle as CheckCircleIcon,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send as SendIcon,
} from 'lucide-vue-next'

const terminalText = 'GPEREZ@SYS_ADMIN > TYPE_MESSAGE_'
const typedText = ref('')
const sent = ref(false)
const form = reactive({ name: '', email: '', message: '' })

const links = [
  {
    label: 'Phone',
    value: '09562040142',
    href: 'tel:09562040142',
    icon: markRaw(Phone),
    ariaLabel: 'Call 09562040142',
  },
  {
    label: 'Email',
    value: 'gylesperez49@gmail.com',
    href: 'mailto:gylesperez49@gmail.com',
    icon: markRaw(Mail),
    ariaLabel: 'Email gylesperez49@gmail.com',
  },
  {
    label: 'Location',
    value: 'Lipa City, Batangas',
    href: '#',
    icon: markRaw(MapPin),
    ariaLabel: 'Location Lipa City, Batangas',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/Gyles Perez',
    href: 'https://linkedin.com/in/Gyles%20Perez',
    icon: markRaw(Linkedin),
    external: true,
    ariaLabel: 'Open LinkedIn profile for Gyles Perez',
  },
]

onMounted(() => {
  let index = 0
  const timer = window.setInterval(() => {
    typedText.value = terminalText.slice(0, index)
    index += 1
    if (index > terminalText.length) window.clearInterval(timer)
  }, 50)
})

function submit() {
  sent.value = true
}
</script>
