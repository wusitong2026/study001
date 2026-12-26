<script setup lang="ts">
import type { TabName } from '../types/tab'

defineProps<{ active: TabName }>()
defineEmits<{ change: [tab: TabName] }>()

const tabs: { id: TabName; icon: string; label: string }[] = [
  { id: 'home', icon: '🏠', label: '首页' },
  { id: 'study', icon: '📖', label: '学习' },
  { id: 'book', icon: '📚', label: '词书' },
  { id: 'stat', icon: '📊', label: '统计' }
]
</script>

<template>
  <nav class="tabbar">
    <button
      v-for="tab in tabs"
      :key="tab.id"
      class="tab"
      :class="{ on: active === tab.id }"
      @click="$emit('change', tab.id)"
    >
      <i>{{ tab.icon }}</i>{{ tab.label }}
    </button>
  </nav>
</template>
