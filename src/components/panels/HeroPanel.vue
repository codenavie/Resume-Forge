<template>
  <section class="space-y-6 pt-8">
    <p class="panel-title">COMMAND_CENTER // HOME_BASE</p>
    <div>
      <h1 class="text-glow font-mono text-4xl font-bold tracking-normal text-[var(--color-text)] sm:text-5xl">
        GYLES PEREZ
      </h1>
      <div class="mt-4 flex flex-wrap gap-3">
        <span class="rounded border border-cyan-400/60 px-3 py-2 font-mono text-[10px] tracking-widest text-cyan-400">
          FULL STACK DEVELOPER
        </span>
        <span class="rounded border border-violet-600/70 px-3 py-2 font-mono text-[10px] tracking-widest text-violet-600">
          SYSTEMS ANALYST
        </span>
        <span class="rounded border border-cyan-400/40 px-3 py-2 font-mono text-[10px] tracking-widest text-cyan-400/90">
          QA ENGINEER
        </span>
      </div>
    </div>

    <div class="terminal-card rounded-lg p-5">
      <p class="font-mono text-xs text-cyan-400">&gt; bio.exec</p>
      <p class="mt-4 leading-7 text-[var(--color-text)]/85">
        Fresh BS Information Technology graduate with internship experience at the Cyber Command, Armed Forces of the
        Philippines (AFP). Passionate about backend development, systems analysis, workflow automation, cybersecurity,
        and building practical software solutions.
      </p>
    </div>

    <div class="grid grid-cols-2 gap-3">
      <div v-for="item in status" :key="item.label" class="glass-hud rounded-lg p-4">
        <p class="font-mono text-[10px] tracking-widest text-[var(--color-muted)]">{{ item.label }}</p>
        <p class="mt-2 text-sm font-semibold" :class="item.valueClass">{{ item.value }}</p>
      </div>
    </div>

    <div class="flex flex-wrap gap-3">
      <a
        class="glow-cyan inline-flex min-h-11 items-center justify-center rounded bg-cyan-400 px-5 font-mono text-xs font-bold tracking-widest text-black transition-transform hover:scale-[1.02]"
        href="/resume.pdf"
        download="Gyles Perez Resume.pdf"
        aria-label="Download resume"
      >
        DOWNLOAD RESUME
      </a>
      <a
        class="inline-flex min-h-11 items-center justify-center rounded border border-cyan-400/50 px-5 font-mono text-xs font-bold tracking-widest text-cyan-400 transition-colors hover:bg-cyan-400/10"
        href="/resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="View resume in a new tab"
      >
        VIEW RESUME
      </a>
      <button
        class="inline-flex min-h-11 items-center justify-center rounded border border-cyan-400/50 px-5 font-mono text-xs font-bold tracking-widest text-cyan-400 transition-colors hover:bg-cyan-400/10"
        @click="emit('navigate', 'projects')"
      >
        VIEW PROJECTS
      </button>
    </div>
  </section>
</template>

<script setup>
const emit = defineEmits(['navigate'])

const status = [
  { label: 'STATUS', value: 'Open to Opportunities', valueClass: 'text-emerald-400' },
  { label: 'LOCATION', value: 'Lipa City, Batangas', valueClass: 'text-[var(--color-text)]' },
  { label: 'FOCUS', value: 'Backend + Automation', valueClass: 'text-[var(--color-text)]' },
  { label: 'STAGE', value: 'BSIT Graduate', valueClass: 'text-[var(--color-text)]' },
]
</script>
