<script setup lang="ts">
export interface NavItem {
  id: string
  label: string
}

interface Props {
  items: NavItem[]
  activeId: string
}

const props = defineProps<Props>()

const emit = defineEmits<{
  (e: 'navigate', id: string): void
}>()

const handleClick = (id: string) => {
  emit('navigate', id)
}
</script>

<template>
  <nav class="hidden md:flex items-center gap-2 text-xs font-medium text-slate-400">
    <button
      v-for="item in props.items"
      :key="item.id"
      type="button"
      class="relative rounded-full px-3.5 py-1.5 transition text-xs tracking-wide uppercase"
      :class="[
        item.id === props.activeId
          ? 'text-sky-200'
          : 'text-slate-400 hover:text-slate-100',
      ]"
      @click="handleClick(item.id)"
    >
      <span
        v-if="item.id === props.activeId"
        class="pointer-events-none absolute inset-0 -z-10 rounded-full bg-sky-500/20 ring-1 ring-sky-500/40"
      />
      {{ item.label }}
    </button>
  </nav>
</template>

