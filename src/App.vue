<template>
  <div class="relative h-screen w-screen overflow-hidden bg-[var(--color-bg)] text-[var(--color-text)]">
    <PortfolioMap :active-section="activeSection" @node-click="setActiveSection" />
    <NavHUD :is-dark="isDark" @toggle-theme="toggleTheme" @navigate="setActiveSection" />
    <MapLegend @navigate="setActiveSection" />
    <SectionOverlay :active-section="activeSection" @close="activeSection = null" @navigate="setActiveSection" />
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import PortfolioMap from './components/PortfolioMap.vue'
import NavHUD from './components/NavHUD.vue'
import MapLegend from './components/MapLegend.vue'
import SectionOverlay from './components/SectionOverlay.vue'

const isDark = ref(true)
const activeSection = ref(null)

function toggleTheme() {
  isDark.value = !isDark.value
}

function setActiveSection(id) {
  activeSection.value = id
}

watch(
  isDark,
  (dark) => {
    document.documentElement.classList.toggle('light', !dark)
  },
  { immediate: true },
)
</script>
