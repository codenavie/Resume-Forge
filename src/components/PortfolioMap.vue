<template>
  <div ref="containerRef" class="absolute inset-0">
    <div class="pointer-events-none absolute inset-0 z-10 grid-bg opacity-70" />
    <div class="pointer-events-none absolute left-0 top-0 z-10 h-24 w-full bg-gradient-to-b from-[var(--color-bg)] to-transparent" />
    <div class="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-cyan-400/70 animate-scan-line" />

    <button
      v-for="label in nodeLabels"
      :key="label.id"
      class="glass-hud absolute z-20 hidden min-h-11 -translate-x-1/2 -translate-y-1/2 rounded px-3 py-2 text-left transition duration-200 hover:scale-105 sm:block"
      :class="{ 'opacity-100 glow-cyan': activeSection === label.id, 'opacity-80 hover:opacity-100': activeSection !== label.id }"
      :style="{
        left: `${label.x}px`,
        top: `${label.y}px`,
        borderColor: `${label.color}55`,
        display: label.visible ? undefined : 'none',
      }"
      @click="emit('node-click', label.id)"
    >
      <span class="block whitespace-nowrap font-mono text-[10px] font-bold tracking-widest" :style="{ color: label.color }">
        {{ label.label }}
      </span>
      <span class="block whitespace-nowrap font-mono text-[8px] text-[var(--color-muted)]">{{ label.sublabel }}</span>
    </button>

    <Transition name="fade">
      <div
        v-if="hoveredNode"
        class="glass-hud pointer-events-none fixed z-20 min-w-[140px] rounded-lg px-4 py-3"
        :style="{ left: `${tooltipPos.x + 16}px`, top: `${tooltipPos.y - 10}px` }"
      >
        <p class="whitespace-pre-line font-mono text-[10px] leading-relaxed tracking-widest text-cyan-400">
          {{ hoveredNode.label }}
        </p>
        <p class="mt-1 font-mono text-[9px] text-[var(--color-muted)]">{{ hoveredNode.sublabel }}</p>
        <p class="mt-2 font-mono text-[9px] text-cyan-400/60">[ CLICK TO ENTER ]</p>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { usePortfolioMap } from '../composables/usePortfolioMap.js'

const props = defineProps({ activeSection: String })
const emit = defineEmits(['node-click'])

const activeSectionRef = computed(() => props.activeSection)
const containerRef = ref(null)
const { hoveredNode, tooltipPos, nodeLabels } = usePortfolioMap(containerRef, emit, activeSectionRef)
</script>
