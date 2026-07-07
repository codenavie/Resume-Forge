<template>
  <button
    class="glass-hud glow-cyan flex h-11 w-11 items-center justify-center rounded-full text-cyan-400 transition-transform hover:scale-105"
    :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
    @click="emit('toggle')"
  >
    <SunIcon v-if="isDark" class="h-4 w-4" />
    <MoonIcon v-else class="h-4 w-4" />
  </button>
</template>

<script setup>
import { Moon as MoonIcon, Sun as SunIcon } from 'lucide-vue-next'

defineProps({ isDark: Boolean })
const emit = defineEmits(['toggle'])
</script>
