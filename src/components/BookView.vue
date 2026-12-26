<script setup lang="ts">
import { UNITS } from '../data/words'
import { useStudyStore } from '../composables/useStudyStore'
import { useSpeech } from '../composables/useSpeech'
import { todayStr } from '../utils/schedule'

const store = useStudyStore()
const { speak, notify } = useSpeech()

const dailyOptions = [5, 10, 15, 20, 30]
const unitOptions = [{ id: 0, name: '全部' }, ...UNITS.map((u) => ({ id: u.id, name: u.name.replace('年级', '') }))]
const today = todayStr()

function setDaily(n: number) {
  store.state.settings.daily = n
  notify(`每日新词量已设为 ${n} 词`)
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
      <span class="pill">初中 · 中考</span>
    </div>
    <div class="page-title">我的词书</div>
    <p class="page-sub">按单元挑着背，也能一次刷完</p>

    <div class="card">
      <div class="group-title">每日新词量</div>
      <div class="seg">
        <button v-for="n in dailyOptions" :key="n" :class="{ on: store.state.settings.daily === n }" @click="setDaily(n)">
          {{ n }} 词/天
        </button>
      </div>
      <div class="group-title">选择范围</div>
      <div class="seg">
        <button v-for="u in unitOptions" :key="u.id" :class="{ on: store.state.settings.unit === u.id }"
          @click="store.state.settings.unit = u.id">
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
