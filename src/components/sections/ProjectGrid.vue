<script setup lang="ts">
import type { Project } from '../../data/profile'
import { ExternalLink } from 'lucide-vue-next'

interface Props {
  projects: Project[]
}

defineProps<Props>()
</script>

<template>
  <div>
    <header class="mb-8">
      <h2 class="section-title">项目经验</h2>
      <p class="section-subtitle">
        重点展示与数据处理、系统设计相关的项目，突出你的技术决策与核心贡献。
      </p>
    </header>

    <div class="grid gap-6 md:grid-cols-2">
      <article
        v-for="project in projects"
        :key="project.id"
        class="group flex flex-col overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-900/80 shadow-soft-card transition hover:-translate-y-1 hover:border-sky-500/70 hover:shadow-[0_28px_70px_rgba(15,23,42,0.9)]"
      >
        <div class="relative h-40 overflow-hidden bg-slate-900/80">
          <div
            class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.32),transparent_55%),radial-gradient(circle_at_bottom,_rgba(129,140,248,0.16),transparent_50%)] opacity-80 transition duration-500 group-hover:scale-105"
          />
          <div class="relative flex h-full items-center justify-center px-6">
            <div
              class="w-full max-w-xs rounded-2xl border border-slate-700/70 bg-slate-950/90 px-4 py-3 text-[11px] text-slate-300"
            >
              <div class="mb-1 flex items-center justify-between gap-2">
                <span class="font-mono text-[10px] text-slate-500">
                  Architecture
                </span>
                <span class="rounded-full bg-sky-500/15 px-2 py-0.5 text-[10px] text-sky-300">
                  高层架构示意
                </span>
              </div>
              <p class="leading-snug">
                {{ project.architectureNote }}
              </p>
            </div>
          </div>
        </div>

        <div class="flex flex-1 flex-col gap-3 px-5 pb-5 pt-4">
          <header>
            <h3 class="text-base font-semibold text-slate-50">
              {{ project.title }}
            </h3>
            <p
              v-if="project.subtitle"
              class="mt-1 text-xs text-slate-400"
            >
              {{ project.subtitle }}
            </p>
          </header>

          <p class="text-sm text-slate-300 leading-relaxed">
            {{ project.highlight }}
          </p>

          <div class="mt-1 flex flex-wrap gap-2">
            <span
              v-for="tech in project.techStack"
              :key="tech"
              class="rounded-full bg-slate-800/80 px-2.5 py-1 text-xs text-slate-200 ring-1 ring-slate-700/80"
            >
              {{ tech }}
            </span>
          </div>

          <div class="mt-3 flex flex-wrap gap-2">
            <a
              v-for="link in project.links"
              :key="link.url"
              :href="link.url"
              target="_blank"
              class="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-100 transition hover:border-sky-500/80 hover:bg-slate-900 hover:text-sky-100"
            >
              <ExternalLink class="h-3.5 w-3.5" />
              <span>{{ link.label }}</span>
            </a>
          </div>
        </div>
      </article>
    </div>
  </div>
</template>

