<template>
  <section class="space-y-6 pt-8">
    <p class="panel-title">LOGIC_CORE // SYSTEM_PROFILE</p>
    <h2 class="font-mono text-3xl font-bold text-[var(--color-text)]">SYSTEM PROFILE</h2>

    <div class="flex justify-center">
      <img
        class="animate-float h-56 w-full max-w-sm object-contain drop-shadow-[0_0_28px_rgba(0,240,255,0.35)]"
        src="../../assets/wireframe-brain.svg"
        alt="Cyan and violet wireframe brain"
        loading="lazy"
      />
    </div>

    <article class="terminal-card rounded-lg p-5">
      <p class="font-mono text-xs text-cyan-400">&gt; cat profile.sys</p>
      <div class="mt-4 space-y-4 leading-7 text-[var(--color-text)]/82">
        <p>
          I am a Bachelor of Science in Information Technology graduate majoring in Network Technology from Batangas
          State University TNEU - Lipa Campus.
        </p>
        <p>
          During my internship at the Cyber Command of the Armed Forces of the Philippines, I contributed to software
          development, backend integration, QA testing, document processing automation, and OSINT security tools.
        </p>
        <p>
          I enjoy solving real-world problems through automation, API development, systems analysis, and secure software
          engineering. My interests include backend development, cybersecurity, workflow optimization, and data-driven
          systems.
        </p>
      </div>
    </article>

    <article class="terminal-card rounded-lg p-5">
      <p class="font-mono text-xs text-cyan-400">&gt; experience.log</p>
      <div class="mt-4">
        <h3 class="font-mono text-lg font-bold text-[var(--color-text)]">Cyber Command, Armed Forces of the Philippines (AFP)</h3>
        <p class="mt-1 text-sm font-semibold text-cyan-400">Full Stack Developer Intern</p>
        <p class="mt-1 font-mono text-[10px] tracking-widest text-[var(--color-muted)]">
          February 2026 - May 2026 // Quezon City, Philippines
        </p>
        <ul class="mt-4 space-y-3 text-sm leading-6 text-[var(--color-text)]/82">
          <li v-for="item in responsibilities" :key="item" class="flex gap-3">
            <span class="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan-400" />
            <span>{{ item }}</span>
          </li>
        </ul>
      </div>
    </article>

    <div class="space-y-5">
      <div v-for="group in skillGroups" :key="group.label" class="glass-hud rounded-lg p-5">
        <h3 class="flex items-center gap-2 font-mono text-xs tracking-[0.22em] text-cyan-400">
          <component :is="group.icon" class="h-4 w-4" />
          {{ group.label }}
        </h3>
        <div class="mt-4 space-y-4">
          <div v-for="skill in group.skills" :key="skill.name">
            <div class="mb-2 flex items-center justify-between gap-4">
              <span class="font-mono text-xs text-[var(--color-text)]">{{ skill.name }}</span>
              <span class="font-mono text-[10px] text-[var(--color-muted)]">{{ skill.level }}%</span>
            </div>
            <div class="h-2 overflow-hidden rounded-full bg-white/10">
              <div
                class="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-600 transition-[width] duration-1000 ease-out"
                :style="{ width: ready ? `${skill.level}%` : '0%' }"
              />
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="glass-hud rounded-lg p-5">
      <h3 class="font-mono text-xs tracking-[0.22em] text-cyan-400">SOFT_SKILLS</h3>
      <div class="mt-4 flex flex-wrap gap-2">
        <span
          v-for="skill in softSkills"
          :key="skill"
          class="rounded border border-white/10 bg-white/5 px-3 py-2 font-mono text-[10px] text-[var(--color-text)] transition-colors hover:border-cyan-400/60 hover:text-cyan-400"
        >
          {{ skill }}
        </span>
      </div>
    </div>

    <div class="grid gap-4 sm:grid-cols-2">
      <article class="terminal-card rounded-lg p-5">
        <p class="font-mono text-xs text-cyan-400">&gt; education.dat</p>
        <h3 class="mt-4 font-mono text-base font-bold text-[var(--color-text)]">
          Batangas State University TNEU - Lipa Campus
        </h3>
        <p class="mt-3 text-sm leading-6 text-[var(--color-text)]/82">
          Bachelor of Science in Information Technology<br />
          Major in Network Technology
        </p>
        <p class="mt-3 font-mono text-[10px] tracking-widest text-[var(--color-muted)]">2023 - 2026</p>
      </article>

      <article class="terminal-card rounded-lg p-5">
        <p class="font-mono text-xs text-cyan-400">&gt; cert.verify</p>
        <h3 class="mt-4 font-mono text-base font-bold text-[var(--color-text)]">Certificate of Internship Completion</h3>
        <p class="mt-3 text-sm leading-6 text-[var(--color-text)]/82">
          Cyber Command, Armed Forces of the Philippines
        </p>
        <p class="mt-3 font-mono text-[10px] tracking-widest text-[var(--color-muted)]">May 2026</p>
      </article>
    </div>
  </section>
</template>

<script setup>
import { markRaw, onMounted, ref } from 'vue'
import { Code2, Database, Network, Settings2 } from 'lucide-vue-next'

const ready = ref(false)

onMounted(() => {
  requestAnimationFrame(() => {
    ready.value = true
  })
})

const responsibilities = [
  'Assisted in developing and testing the RAGAI Parser system for automated document processing and structured data extraction.',
  'Conducted functional, validation, and integration testing to improve extraction accuracy and identify edge cases.',
  'Collaborated on backend API integrations for seamless communication between processing modules.',
  'Developed OSINT security modules using Model Context Protocol (MCP) workflows.',
  'Built search tools including username correlation and exposed-email record search.',
  'Implemented reverse image search workflows for tracing digital assets and online occurrences.',
  'Documented investigation workflows and transformed manual processes into automated pipelines.',
]

const skillGroups = [
  {
    label: 'SOFTWARE_DEV',
    icon: markRaw(Code2),
    skills: [
      { name: 'JavaScript', level: 85 },
      { name: 'React', level: 80 },
      { name: 'Node.js', level: 82 },
      { name: 'HTML5/CSS3', level: 88 },
      { name: 'REST APIs/JSON', level: 84 },
    ],
  },
  {
    label: 'SYSTEMS_QA',
    icon: markRaw(Settings2),
    skills: [
      { name: 'Manual Testing', level: 84 },
      { name: 'Test Case Execution', level: 82 },
      { name: 'Debugging', level: 80 },
      { name: 'Systems Analysis', level: 85 },
      { name: 'Workflow Automation', level: 86 },
    ],
  },
  {
    label: 'NETWORK_SECURITY',
    icon: markRaw(Network),
    skills: [
      { name: 'TCP/IP', level: 78 },
      { name: 'Cisco Packet Tracer', level: 76 },
      { name: 'Network Configuration', level: 74 },
      { name: 'OSINT', level: 84 },
      { name: 'Security Workflows', level: 82 },
    ],
  },
  {
    label: 'DATABASES_TOOLS',
    icon: markRaw(Database),
    skills: [
      { name: 'MongoDB', level: 80 },
      { name: 'SQL/MySQL', level: 78 },
      { name: 'PostgreSQL', level: 75 },
      { name: 'Docker', level: 70 },
      { name: 'Git/GitHub', level: 84 },
    ],
  },
]

const softSkills = [
  'Analytical Thinking',
  'Communication',
  'Collaboration',
  'Problem Solving',
  'Attention to Detail',
  'Adaptability',
  'Critical Thinking',
]
</script>
