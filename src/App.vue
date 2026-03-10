<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { SunMedium, MoonStar } from 'lucide-vue-next'
import { profile, type ProfileData } from './data/profile'
import NavBar from './components/layout/NavBar.vue'
import HeroSection from './components/sections/HeroSection.vue'
import Timeline from './components/sections/Timeline.vue'
import ProjectGrid from './components/sections/ProjectGrid.vue'
import SkillCloud from './components/sections/SkillCloud.vue'
import SiteFooter from './components/layout/SiteFooter.vue'

const data = profile as ProfileData

type SectionId = 'about' | 'timeline' | 'projects' | 'skills' | 'interests'

const activeSection = ref<SectionId>('about')
const isDark = ref(true)

const navItems = computed(() => [
  { id: 'about', label: '关于我' },
  { id: 'timeline', label: '教育与获奖' },
  { id: 'projects', label: '项目经验' },
  { id: 'skills', label: '技术栈' },
  { id: 'interests', label: '兴趣爱好' },
])

const toggleDark = () => {
  isDark.value = !isDark.value
  const root = document.documentElement
  if (isDark.value) {
    root.classList.add('dark')
  } else {
    root.classList.remove('dark')
  }
  localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
}

const initTheme = () => {
  const stored = localStorage.getItem('theme')
  if (stored === 'light') {
    isDark.value = false
    document.documentElement.classList.remove('dark')
  } else {
    isDark.value = true
    document.documentElement.classList.add('dark')
  }
}

const handleScrollTo = (id: string) => {
  const sectionId = id as SectionId
  const el = document.getElementById(sectionId)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    activeSection.value = sectionId
  }
}

onMounted(() => {
  initTheme()
})
</script>

<template>
  <div
    class="min-h-screen bg-slate-950 text-slate-50 selection:bg-sky-500/40 dark:bg-slate-950"
  >
    <div
      class="fixed inset-x-0 top-0 z-40 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur"
    >
      <div class="section-container flex items-center justify-between py-3">
        <div class="flex items-center gap-2 text-sm font-medium text-slate-100">
          <span
            class="inline-flex h-7 w-7 items-center justify-center rounded-full bg-sky-500/10 text-sky-400 ring-1 ring-sky-500/30"
          >
            {{ data.initials }}
          </span>
          <div class="hidden sm:flex flex-col leading-tight">
            <span>{{ data.name }}</span>
            <span class="text-xs text-slate-400">{{ data.tagline }}</span>
          </div>
        </div>

        <NavBar
          :items="navItems"
          :active-id="activeSection"
          @navigate="handleScrollTo"
        />

        <button
          type="button"
          class="ml-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/80 text-slate-200 shadow-sm shadow-slate-900/40 transition hover:-translate-y-0.5 hover:border-sky-500/80 hover:bg-slate-900 hover:text-sky-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/80"
          @click="toggleDark"
          aria-label="切换暗黑模式"
        >
          <SunMedium v-if="!isDark" class="h-4 w-4" />
          <MoonStar v-else class="h-4 w-4" />
        </button>
      </div>
    </div>

    <main class="pt-20 pb-14 space-y-20 sm:space-y-28">
      <section id="about" class="section-container">
        <HeroSection :profile="data" />
      </section>

      <section
        id="timeline"
        class="section-container scroll-mt-24"
      >
        <Timeline :items="data.timeline" />
      </section>

      <section
        id="projects"
        class="section-container scroll-mt-24"
      >
        <ProjectGrid :projects="data.projects" />
      </section>

      <section
        id="skills"
        class="section-container scroll-mt-24"
      >
        <SkillCloud :categories="data.skillCategories" />
      </section>

      <section
        id="interests"
        class="section-container scroll-mt-24"
      >
        <h2 class="section-title">兴趣爱好</h2>
        <p class="section-subtitle">
          {{ data.interestsSummary }}
        </p>
        <ul class="mt-6 flex flex-wrap gap-2 text-sm text-slate-300">
          <li
            v-for="interest in data.interests"
            :key="interest"
            class="rounded-full border border-slate-700/70 bg-slate-900/60 px-3 py-1"
          >
            {{ interest }}
          </li>
        </ul>
      </section>
    </main>

    <SiteFooter :links="data.socialLinks" />
  </div>
</template>
