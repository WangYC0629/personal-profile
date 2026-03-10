<script setup lang="ts">
import type { ProfileData } from '../../data/profile'

interface Props {
  profile: ProfileData
}

defineProps<Props>()
</script>

<template>
  <section class="grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
    <div class="space-y-6">
      <p
        class="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-200"
      >
        <span
          class="flex h-5 w-5 items-center justify-center rounded-full bg-sky-500 text-[10px] font-semibold text-slate-950"
        >
          {{ profile.initials }}
        </span>
        <span> {{ profile.role }} </span>
      </p>

      <div class="space-y-3">
        <h1
          class="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-slate-50"
        >
          {{ profile.name }}
        </h1>
        <p class="text-sm sm:text-base text-slate-300 max-w-xl">
          {{ profile.tagline }}
        </p>
        <p class="text-xs sm:text-sm text-slate-400">
          {{ profile.location }}
        </p>
      </div>

      <p class="max-w-2xl text-sm sm:text-base leading-relaxed text-slate-300">
        {{ profile.bio }}
      </p>

      <div class="flex flex-wrap gap-3">
        <a
          :href="profile.resumeUrl"
          download
          class="inline-flex items-center justify-center gap-2 rounded-full bg-sky-500 px-5 py-2.5 text-sm font-medium text-slate-950 shadow-soft-card transition hover:-translate-y-0.5 hover:bg-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/80"
        >
          <span>下载 PDF 简历</span>
        </a>

        <a
          href="#projects"
          class="inline-flex items-center justify-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/60 px-4 py-2.5 text-sm font-medium text-slate-100 transition hover:-translate-y-0.5 hover:border-sky-500/80 hover:text-sky-100"
        >
          <span>查看项目经历</span>
        </a>
      </div>
    </div>

    <div
      class="relative rounded-3xl border border-slate-800/80 bg-gradient-to-b from-slate-900/80 to-slate-950/80 p-5 shadow-soft-card"
    >
      <div class="flex items-center justify-between text-xs text-slate-400">
        <span>Profile overview</span>
        <span>个人侧写</span>
      </div>
      <div class="mt-4 space-y-4 text-sm text-slate-200">
        <div class="flex justify-between gap-4">
          <span class="text-slate-400">专长方向</span>
          <span class="text-right">数据挖掘 · 系统开发 · 可视化</span>
        </div>
        <div class="flex justify-between gap-4">
          <span class="text-slate-400">偏好角色</span>
          <span class="text-right">全栈 / 数据工程 / 后端</span>
        </div>
        <div class="flex justify-between gap-4">
          <span class="text-slate-400">合作方式</span>
          <span class="text-right">科研项目 · 实习 · 远程协作</span>
        </div>
      </div>
    </div>
  </section>
</template>

