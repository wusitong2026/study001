<script setup lang="ts">
import { ref } from 'vue'
import { useSpeech } from './composables/useSpeech'
import { useStudyStore } from './composables/useStudyStore'
import type { TabName } from './types/tab'
import TabBar from './components/TabBar.vue'
import HomeView from './components/HomeView.vue'
import StudyView from './components/StudyView.vue'
import BookView from './components/BookView.vue'
import StatView from './components/StatView.vue'

const active = ref<TabName>('home')
const studyExtra = ref(false)
const studyKey = ref(0)
const { message } = useSpeech()
const store = useStudyStore()

function startStudy(extra = false) {
  studyExtra.value = extra
  studyKey.value++
  active.value = 'study'
}

function changeTab(tab: TabName) {
  if (tab === 'study') {
    const extra = store.totalToday.value > 0 && store.buildQueue().length === 0
    startStudy(extra)
  } else {
    active.value = tab
  }
}
</script>

<template>
  <HomeView v-if="active === 'home'" @start="startStudy" />
  <StudyView v-else-if="active === 'study'" :key="studyKey" :extra="studyExtra"
    :mode="store.state.settings.mode" @quit="active = 'home'" />
  <BookView v-else-if="active === 'book'" />
  <StatView v-else />

  <TabBar :active="active" @change="changeTab" />
  <div class="toast" :class="{ show: !!message }">{{ message }}</div>
</template>
