<script setup lang="ts">
import { computed } from 'vue'
import { SOURCE_LABELS, STAGE_LABELS, UNITS_BY_STAGE, WORDS } from '../data/words'
import { useStudyStore } from '../composables/useStudyStore'
import { useSpeech } from '../composables/useSpeech'
import { todayStr } from '../utils/schedule'
import type { Stage, WordSource } from '../types/word'

const store = useStudyStore()
const { speak, notify } = useSpeech()

const dailyOptions = [5, 10, 15, 20, 30]
const stages: Stage[] = ['primary', 'junior', 'senior']
const sources: WordSource[] = ['textbook', 'extra']
const unitOptions = computed(() => [
  { id: 0, name: '全部' },
  ...UNITS_BY_STAGE(store.state.settings.stage, store.state.settings.source)
    .map((u) => ({ id: u.id, name: u.name }))
])
const today = todayStr()

function setDaily(n: number) {
  store.state.settings.daily = n
  notify(`每日新词量已设为 ${n} 词`)
}

function setStage(s: Stage) {
  store.state.settings.stage = s
  store.state.settings.unit = 0
}

function setSource(s: WordSource) {
  store.state.settings.source = s
  store.state.settings.unit = 0
}

function setUnit(id: number) {
  store.state.settings.unit = id
}

function wordState(word: string): { cls: string; label: string } {
  const r = store.state.records[word]
  if (!r?.learned) return { cls: 'new', label: '未学' }
  if (r.stage >= 4) return { cls: 'mastered', label: '已掌握' }
  if (r.due <= today) return { cls: 'learning', label: '待复习' }
  return { cls: 'mastered', label: '已学' }
}

function handleReset() {
  if (confirm('确定清空所有学习进度吗？此操作不可恢复。')) {
    store.reset()
    notify('进度已重置')
  }
}
</script>

<template>
  <section class="page">
    <div class="top">
      <div class="brand"><span class="logo">斩</span>词书</div>
      <span class="pill">{{ STAGE_LABELS[store.state.settings.stage] }} · {{ SOURCE_LABELS[store.state.settings.source] }} {{ WORDS.filter(w => w.stage === store.state.settings.stage && w.source === store.state.settings.source).length }} 词</span>
    </div>
    <div class="page-title">我的词书</div>
    <p class="page-sub">小学到高中全年级，按阶段、课本内/课外与年级自选</p>

    <div class="card">
      <div class="group-title">学习阶段</div>
      <div class="seg">
        <button v-for="s in stages" :key="s" :class="{ on: store.state.settings.stage === s }"
          @click="setStage(s)">
          {{ STAGE_LABELS[s] }}
        </button>
      </div>
      <div class="group-title">词库范围</div>
      <div class="seg">
        <button v-for="s in sources" :key="s" :class="{ on: store.state.settings.source === s }"
          @click="setSource(s)">
          {{ s === 'textbook' ? '📘' : '📚' }} {{ SOURCE_LABELS[s] }}
        </button>
      </div>
      <div class="group-title">每日新词量</div>
      <div class="seg">
        <button v-for="n in dailyOptions" :key="n" :class="{ on: store.state.settings.daily === n }" @click="setDaily(n)">
          {{ n }} 词/天
        </button>
      </div>
      <div class="group-title">选择范围</div>
      <div class="seg">
        <button v-for="u in unitOptions" :key="u.id" :class="{ on: store.state.settings.unit === u.id }"
          @click="setUnit(u.id)">
          {{ u.name }}
        </button>
      </div>
    </div>

    <div class="section-title">单词表 <small>共 {{ store.poolWords.value.length }} 词</small></div>
    <div class="word-list">
      <div v-for="w in store.poolWords.value" :key="w.w" class="word-row">
        <span class="em">{{ w.e }}</span>
        <div class="info">
          <b>{{ w.w }} <span class="phonetic">{{ w.p }}</span></b>
          <span>{{ w.pos }} {{ w.m }}</span>
        </div>
        <span class="state" :class="wordState(w.w).cls">{{ wordState(w.w).label }}</span>
        <button class="say" @click="speak(w.w)">🔊</button>
      </div>
    </div>

    <div class="foot-note">
      <button class="btn btn-outline small-btn" @click="store.exportData()">导出学习数据</button>
      <button class="btn btn-outline small-btn danger" @click="handleReset">重置进度</button>
    </div>
  </section>
</template>

<style scoped>
.group-title { font-size: 13px; font-weight: 800; margin-bottom: 8px }
.group-title:not(:first-child) { margin-top: 4px }
.phonetic { font-size: 11px; font-weight: 500; color: var(--muted) }
.small-btn { padding: 9px 14px; font-size: 12px; margin: 6px 4px }
.danger { color: #d95355 }
</style>
