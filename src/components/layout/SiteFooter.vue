<script setup lang="ts">
import type { SocialLink } from '../../data/profile'
import { Github, Linkedin, Mail, Globe } from 'lucide-vue-next'

interface Props {
  links: SocialLink[]
}

const props = defineProps<Props>()

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
  blog: Globe,
} as const
</script>

<template>
  <footer class="mt-10 border-t border-slate-800/80 bg-slate-950/80">
    <div class="section-container flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
      <p class="text-xs text-slate-500">
        © {{ new Date().getFullYear() }} {{ props.links?.[0]?.label || 'Your Name' }}.
        个人主页 · 学术 / 技术名片。
      </p>

      <div class="flex flex-wrap gap-3">
        <a
          v-for="link in props.links"
          :key="link.id"
          :href="link.url"
          target="_blank"
          class="group inline-flex items-center gap-1.5 rounded-full border border-slate-800/80 bg-slate-900/80 px-3 py-1.5 text-xs text-slate-200 shadow-sm shadow-slate-950/40 transition hover:-translate-y-0.5 hover:border-sky-500/70 hover:bg-slate-900 hover:text-sky-100"
        >
          <component
            :is="iconMap[link.icon]"
            class="h-3.5 w-3.5 transition group-hover:scale-110"
          />
          <span>{{ link.label }}</span>
        </a>
      </div>
    </div>
  </footer>
</template>

