<script setup lang="ts">
import type { TimelineItem } from '../../data/profile'

interface Props {
  items: TimelineItem[]
}

const props = defineProps<Props>()

const categoryLabel: Record<TimelineItem['category'], string> = {
  education: '教育背景',
  award: '荣誉奖项',
}

const categoryColor: Record<TimelineItem['category'], string> = {
  education: 'bg-emerald-500/20 text-emerald-300 ring-emerald-500/40',
  award: 'bg-amber-500/20 text-amber-200 ring-amber-500/40',
}
</script>

<template>
  <div>
    <header class="mb-8">
      <h2 class="section-title">教育与获奖时间轴</h2>
      <p class="section-subtitle">
        以时间为线索，梳理个人教育经历与重要荣誉，帮助对方快速了解你的成长路径。
      </p>
    </header>

    <div class="relative grid gap-6 sm:grid-cols-[auto_minmax(0,1fr)]">
      <div class="pointer-events-none relative hidden sm:block">
        <div class="absolute left-1/2 h-full w-px -translate-x-1/2 bg-slate-800/80">
          <div
            class="absolute inset-x-[-1px] top-0 bg-gradient-to-b from-sky-500 to-transparent opacity-60"
          />
        </div>
      </div>

      <div class="space-y-6">
        <article
          v-for="item in props.items"
          :key="item.id"
          class="relative flex gap-4"
        >
          <div class="relative hidden flex-none sm:block">
            <div class="flex h-full items-center">
              <div class="relative h-1.5 w-1.5 rounded-full bg-sky-400 shadow-[0_0_16px_rgba(56,189,248,0.8)]">
                <div
                  class="absolute inset-[-6px] rounded-full bg-sky-500/20 blur"
                />
              </div>
            </div>
          </div>

          <div
            class="group relative flex-1 rounded-2xl border border-slate-800/60 bg-slate-900/80 px-4 py-4 shadow-[0_18px_40px_rgba(15,23,42,0.55)] transition hover:-translate-y-0.5 hover:border-sky-500/60 hover:shadow-[0_26px_60px_rgba(15,23,42,0.9)]"
          >
            <div class="flex flex-wrap items-center gap-3 text-xs">
              <span class="font-mono text-slate-400">
                {{ item.period }}
              </span>
              <span class="text-slate-400">·</span>
              <span class="text-slate-300">
                {{ item.organization }}
              </span>
              <span
                class="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium ring-1"
                :class="categoryColor[item.category]"
              >
                {{ categoryLabel[item.category] }}
              </span>
            </div>

            <h3 class="mt-3 text-sm font-semibold text-slate-50">
              {{ item.title }}
            </h3>
            <p class="mt-2 text-sm text-slate-300 leading-relaxed">
              {{ item.description }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </div>
</template>

