<template>
  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="activeSection"
        class="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm"
        aria-hidden="true"
        @click="emit('close')"
      />
    </Transition>

    <Transition name="slide-right">
      <aside
        v-if="activeSection"
        class="glass-hud fixed bottom-0 right-0 top-16 z-40 w-full max-w-2xl overflow-y-auto border-l border-white/10"
        aria-label="Portfolio section details"
      >
        <button
          class="glass-hud ml-4 mt-4 flex h-11 w-11 items-center justify-center rounded text-[var(--color-muted)] transition-colors hover:text-cyan-400"
          aria-label="Close panel"
          @click="emit('close')"
        >
          <XIcon class="h-4 w-4" />
        </button>

        <div class="px-5 pb-10 sm:px-8">
          <component :is="panels[activeSection]" @navigate="emit('navigate', $event)" />
        </div>
      </aside>
    </Transition>
  </Teleport>
</template>

<script setup>
import { X as XIcon } from 'lucide-vue-next'
import HeroPanel from './panels/HeroPanel.vue'
import ProjectsPanel from './panels/ProjectsPanel.vue'
import AboutPanel from './panels/AboutPanel.vue'
import ContactPanel from './panels/ContactPanel.vue'

defineProps({ activeSection: String })
const emit = defineEmits(['close', 'navigate'])

const panels = {
  hero: HeroPanel,
  projects: ProjectsPanel,
  about: AboutPanel,
  contact: ContactPanel,
}
</script>

<style scoped>
.slide-right-enter-from,
.slide-right-leave-to {
  transform: translateX(100%);
}

.slide-right-enter-active,
.slide-right-leave-active {
  transition: transform 0.35s cubic-bezier(0.4, 0, 0.2, 1);
}
</style>
