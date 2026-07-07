<template>
  <section class="space-y-5 pt-8">
    <p class="panel-title">PROJECT_CLUSTERS // DEPLOYED_SYSTEMS</p>
    <h2 class="font-mono text-3xl font-bold text-[var(--color-text)]">PROJECT MANIFESTS</h2>

    <div class="space-y-4">
      <article
        v-for="project in projects"
        :key="project.id"
        class="terminal-card overflow-hidden rounded-lg transition-transform duration-200 hover:-translate-y-1"
      >
        <div class="relative min-h-36 p-5">
          <div class="absolute inset-0 opacity-35" :style="{ background: project.bgStyle }" />
          <div class="relative">
            <div class="flex items-start justify-between gap-3">
              <h3 class="font-mono text-lg font-bold text-[var(--color-text)]">{{ project.title }}</h3>
              <span class="rounded border border-cyan-400/40 px-2 py-1 font-mono text-[9px] text-cyan-400">
                {{ project.status }}
              </span>
            </div>
            <p class="mt-3 leading-6 text-[var(--color-text)]/78">{{ project.description }}</p>
            <div class="mt-4 flex flex-wrap gap-2">
              <span
                v-for="tech in project.tech"
                :key="tech"
                class="rounded border border-white/10 bg-white/5 px-2 py-1 font-mono text-[9px] text-[var(--color-muted)]"
              >
                {{ tech }}
              </span>
            </div>
            <button
              class="mt-4 min-h-11 font-mono text-xs tracking-widest text-cyan-400"
              @click="expanded = expanded === project.id ? null : project.id"
            >
              {{ expanded === project.id ? 'HIDE MANIFEST' : 'OPEN MANIFEST' }}
            </button>
          </div>
        </div>

        <Transition name="fade">
          <div v-if="expanded === project.id" class="border-t border-white/10 p-5">
            <dl class="grid gap-4 sm:grid-cols-2">
              <div>
                <dt class="font-mono text-[10px] tracking-widest text-[var(--color-muted)]">ROLE</dt>
                <dd class="mt-1 text-sm text-[var(--color-text)]">{{ project.role }}</dd>
              </div>
              <div>
                <dt class="font-mono text-[10px] tracking-widest text-[var(--color-muted)]">KPI</dt>
                <dd class="mt-1 text-sm text-[var(--color-text)]">{{ project.kpi }}</dd>
              </div>
            </dl>
            <div class="mt-5 flex gap-3">
              <a class="min-h-11 rounded border border-cyan-400/50 px-4 py-3 font-mono text-xs text-cyan-400 transition-colors hover:bg-cyan-400/10" href="#" :aria-label="`View ${project.title} code`">
                CODE
              </a>
              <a class="min-h-11 rounded bg-cyan-400 px-4 py-3 font-mono text-xs font-bold text-black transition-transform hover:scale-[1.03]" href="#" :aria-label="`View ${project.title} live demo`">
                LIVE
              </a>
            </div>
          </div>
        </Transition>
      </article>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const expanded = ref('ragai')

const projects = [
  {
    id: 'ragai',
    title: 'RAGAI PARSER',
    description:
      'Automated document processing system designed to process high-volume documents and extract structured data through backend processing, validation, and quality assurance testing.',
    tech: ['Node.js', 'REST APIs', 'MongoDB', 'JavaScript'],
    role: 'Full Stack Developer Intern',
    status: 'DEPLOYED',
    kpi: 'Automated document extraction, validation, and QA workflows',
    bgStyle:
      'radial-gradient(circle at 20% 20%, rgba(0,240,255,0.55), transparent 34%), linear-gradient(135deg, rgba(112,0,255,0.35), transparent 65%)',
  },
  {
    id: 'osint',
    title: 'OSINT TOOLKIT',
    description:
      'Security-focused OSINT automation platform featuring username correlation, exposed email record search, reverse image investigation workflows, and automated investigative pipelines.',
    tech: ['Node.js', 'JavaScript', 'MCP', 'REST APIs'],
    role: 'Systems Analyst & Backend Developer',
    status: 'IN_DEVELOPMENT',
    kpi: 'Automated username, email, image, and investigation workflows',
    bgStyle:
      'linear-gradient(120deg, rgba(0,240,255,0.28), transparent), repeating-linear-gradient(90deg, rgba(255,255,255,0.16) 0 1px, transparent 1px 18px)',
  },
]
</script>
