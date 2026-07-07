<template>
  <div class="glass-hud fixed bottom-4 left-4 z-20 w-[calc(100vw-2rem)] max-w-56 rounded-lg p-4 sm:bottom-6 sm:left-6">
    <p class="mb-3 font-mono text-[9px] tracking-[0.25em] text-[var(--color-muted)]">MAP_COORDINATES</p>
    <div class="space-y-2">
      <button
        v-for="node in nodes"
        :key="node.id"
        class="group flex min-h-11 w-full items-center gap-2 text-left opacity-80 transition-opacity hover:opacity-100"
        @click="emit('navigate', node.id)"
      >
        <span class="h-1.5 w-1.5 flex-shrink-0 rounded-full" :style="{ background: node.color }" />
        <span>
          <span class="block font-mono text-[9px] text-[var(--color-text)] transition-colors group-hover:text-cyan-400">
            {{ node.label }}
          </span>
          <span class="block font-mono text-[8px] text-[var(--color-muted)]">{{ node.coord }}</span>
        </span>
      </button>
    </div>
    <div class="mt-3 border-t border-white/10 pt-2">
      <p class="font-mono text-[8px] text-[var(--color-muted)]">CLICK NODE TO ENTER</p>
    </div>
  </div>
</template>

<script setup>
const emit = defineEmits(['navigate'])

const nodes = [
  { id: 'hero', label: 'COMMAND CENTER', coord: '00.00, 00.00', color: '#00F0FF' },
  { id: 'projects', label: 'PROJECT CLUSTERS', coord: '-07.00, -05.00', color: '#00F0FF' },
  { id: 'about', label: 'LOGIC CORE', coord: '+07.00, -04.00', color: '#7000FF' },
  { id: 'contact', label: 'UPLINK STATION', coord: '00.00, -10.00', color: '#7000FF' },
]
</script>
