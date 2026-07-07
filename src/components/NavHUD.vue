<template>
  <nav class="glass-hud fixed left-0 right-0 top-0 z-50">
    <div class="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
      <button
        class="min-h-11 font-mono text-sm font-bold tracking-widest text-cyan-400"
        @click="emit('navigate', null)"
      >
        GP<span class="text-[var(--color-muted)]">://SYS</span>
      </button>

      <div class="hidden items-center gap-8 md:flex">
        <button
          v-for="item in navItems"
          :key="item.id"
          class="min-h-11 font-mono text-xs tracking-wider text-[var(--color-muted)] transition-colors hover:text-cyan-400"
          @click="emit('navigate', item.id)"
        >
          {{ item.label }}
        </button>
        <ThemeToggle :is-dark="isDark" @toggle="emit('toggle-theme')" />
      </div>

      <div class="flex items-center gap-3 md:hidden">
        <ThemeToggle :is-dark="isDark" @toggle="emit('toggle-theme')" />
        <button
          class="flex h-11 w-11 items-center justify-center rounded text-cyan-400"
          aria-label="Toggle navigation menu"
          @click="mobileOpen = !mobileOpen"
        >
          <MenuIcon v-if="!mobileOpen" class="h-5 w-5" />
          <XIcon v-else class="h-5 w-5" />
        </button>
      </div>
    </div>

    <Transition name="slide-down">
      <div v-if="mobileOpen" class="glass-hud flex flex-col gap-2 border-t border-white/10 px-6 py-4 md:hidden">
        <button
          v-for="item in navItems"
          :key="item.id"
          class="min-h-11 text-left font-mono text-sm tracking-wider text-[var(--color-muted)] transition-colors hover:text-cyan-400"
          @click="navigateMobile(item.id)"
        >
          {{ item.label }}
        </button>
      </div>
    </Transition>
  </nav>
</template>

<script setup>
import { ref } from 'vue'
import { Menu as MenuIcon, X as XIcon } from 'lucide-vue-next'
import ThemeToggle from './ThemeToggle.vue'

defineProps({ isDark: Boolean })
const emit = defineEmits(['toggle-theme', 'navigate'])
const mobileOpen = ref(false)

const navItems = [
  { label: 'COMMAND', id: 'hero' },
  { label: 'PROJECTS', id: 'projects' },
  { label: 'LOGIC_CORE', id: 'about' },
  { label: 'UPLINK', id: 'contact' },
]

function navigateMobile(id) {
  emit('navigate', id)
  mobileOpen.value = false
}
</script>
