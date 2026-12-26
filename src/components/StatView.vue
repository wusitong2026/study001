<script setup lang="ts">
import { computed } from 'vue'
import { useStudyStore } from '../composables/useStudyStore'
import { useSpeech } from '../composables/useSpeech'

const store = useStudyStore()
const { speak } = useSpeech()

const maxVal = computed(() => Math.max(10, ...store.recentDays.value.map((d) => d.val)))
const barHeight = (val: number) => `${Math.max(4, Math.round((val / maxVal.value) * 90))}px`
</script>

<template>
  <section class="page">
    <div class="top">
      <div class="brand"><span class="logo">斩</span>统计</div>
      <span class="pill">坚持就是胜利</span>
    </div>
    <div class="page-title">学习报告</div>
    <p class="page-sub">每一天的积累都算数</p>

    <div class="stats">
      <div class="stat"><b>{{ store.learnedCount.value }}</b><span>累计已学</span></div>
      <div class="stat orange"><b>{{ store.masteredCount.value }}</b><span>已掌握</span></div>
      <div class="stat blue"><b>{{ store.accuracy.value }}%</b><span>正确率</span></div>
    </div>

    <div class="card">
      <div class="section-title chart-title">近 7 天学习量 <small>新学 + 复习</small></div>
      <div class="chart">
        <div v-for="d in store.recentDays.value" :key="d.label" class="bar-col">
          <b>{{ d.val || '' }}</b>
          <div class="bar" :style="{ height: barHeight(d.val) }"></div>
          <span>{{ d.label }}</span>
        </div>
      </div>
    </div>

    <div class="card spell-stat">
      <div class="spell-row">
        <span>✍️ 拼写正确率</span>
        <b>{{ store.spellAccuracy.value.percent }}%</b>
      </div>
      <div class="spell-sub">累计拼对 {{ store.spellAccuracy.value.right }} 次 · 拼错 {{ store.spellAccuracy.value.wrong }} 次</div>
    </div>

    <div class="section-title">错词本 <small>点单词可听发音</small></div>
    <div class="card">
      <div class="wrong-list">
        <span v-for="w in store.wrongWords.value" :key="w.w" class="wrong-chip" @click="speak(w.w)">
          {{ w.w }} {{ w.e }}
        </span>
        <span v-if="!store.wrongWords.value.length" class="empty">暂无错词，继续保持 👍</span>
      </div>
    </div>
    <div class="foot-note">掌握标准：连续答对并进入 7 天以上复习间隔</div>
  </section>
</template>

<style scoped>
.chart-title { margin: 0 0 6px }
.empty { font-size: 13px; color: var(--muted) }
.spell-stat { margin-top: 12px }
.spell-row { display: flex; justify-content: space-between; align-items: baseline; font-size: 14px; font-weight: 700 }
.spell-row b { font-size: 20px; color: var(--brand-dark) }
.spell-sub { font-size: 12px; color: var(--muted); margin-top: 5px }
</style>
