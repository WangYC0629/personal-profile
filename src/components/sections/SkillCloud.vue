<script setup lang="ts">
import type { SkillCategory } from '../../data/profile'

interface Props {
  categories: SkillCategory[]
}

defineProps<Props>()
</script>

<template>
  <div>
    <header class="mb-8">
      <h2 class="section-title">技术栈与技能</h2>
      <p class="section-subtitle">
        从编程语言、专业领域到工具链，按类别梳理你的技能地图，突出核心能力。
      </p>
    </header>

    <div class="grid gap-5 md:grid-cols-3">
      <section
        v-for="(category, index) in categories"
        :key="category.id"
        class="relative overflow-hidden rounded-3xl border border-slate-800/70 bg-slate-900/80 p-4 shadow-soft-card transition duration-500"
        :class="[
          index % 2 === 0
            ? 'animate-[fadeInUp_0.6s_ease-out_forwards]'
            : 'animate-[fadeInUp_0.8s_ease-out_forwards]',
        ]"
        style="opacity: 0; transform: translateY(16px)"
      >
        <div
          class="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-sky-500/15 via-transparent to-transparent"
        />
        <h3 class="relative text-sm font-semibold text-slate-50">
          {{ category.label }}
        </h3>

        <div class="relative mt-3 flex flex-wrap gap-2">
          <span
            v-for="(skill, i) in category.skills"
            :key="skill.name"
            class="inline-flex items-center rounded-full px-2.5 py-1 text-xs transition"
            :class="[
              skill.level === 'core'
                ? 'bg-sky-500/20 text-sky-100 ring-1 ring-sky-500/60 shadow-[0_0_18px_rgba(56,189,248,0.35)]'
                : 'bg-slate-800/80 text-slate-200 ring-1 ring-slate-700/80',
              i % 2 === 0
                ? 'animate-[fadeInUp_0.5s_ease-out_forwards]'
                : 'animate-[fadeInUp_0.7s_ease-out_forwards]',
            ]"
            style="opacity: 0; transform: translateY(10px)"
          >
            <span
              v-if="skill.level === 'core'"
              class="mr-1.5 h-1.5 w-1.5 rounded-full bg-sky-400"
            />
            {{ skill.name }}
          </span>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
@keyframes fadeInUp {
  0% {
    opacity: 0;
    transform: translateY(16px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>

