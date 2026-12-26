<script setup lang="ts">
import { computed } from 'vue'
import { SOURCE_LABELS, STAGE_LABELS, WORDS } from '../data/words'
import type { Stage, WordSource } from '../types/word'
import { useStudyStore } from '../composables/useStudyStore'

const emit = defineEmits<{ start: [extra: boolean] }>()
const store = useStudyStore()

const todayLabel = new Date().toLocaleDateString('zh-CN', {
  month: 'long', day: 'numeric', weekday: 'long'
})

const fresh = computed(() =>
  Math.min(store.newWordsLeft.value.length, Math.max(0, store.state.settings.daily - store.dueWords.value.length))
)
const plan = computed(() => store.dueWords.value.length + fresh.value)
const done = computed(() => Math.min(store.totalToday.value, plan.value || 1))
const pct = computed(() => plan.value ? Math.min(100, Math.round(done.value / plan.value * 100)) : 100)
const ringOffset = computed(() => 220 * (1 - pct.value / 100))
const startLabel = computed(() => {
  if (plan.value > 0) return '开始学习 →'
  if (store.totalToday.value > 0 && store.newWordsLeft.value.length > 0) return '已完成 · 再来一组 →'
  return '词库已全部学完 🎉'
})

const modes: { id: 'choice' | 'spell' | 'mixed'; icon: string; label: string }[] = [
  { id: 'choice', icon: '🖼️', label: '只认词' },
  { id: 'spell', icon: '✍️', label: '只拼写' },
  { id: 'mixed', icon: '🖼️✍️', label: '认词 + 拼写' }
]

const stages: { id: Stage; desc: string }[] = [
  { id: 'primary', desc: '1-6 年级' },
  { id: 'junior', desc: '7-9 年级' },
  { id: 'senior', desc: '10-12 年级' }
]
const sources: WordSource[] = ['textbook', 'extra']
const stageCount = (s: Stage) => WORDS.filter((w) => w.stage === s).length
const sourceCount = (s: WordSource) =>
  WORDS.filter((w) => w.stage === store.state.settings.stage && w.source === s).length

function setMode(id: 'choice' | 'spell' | 'mixed') {
  store.state.settings.mode = id
}

function setStage(s: Stage) {
  store.state.settings.stage = s
  store.state.settings.unit = 0
}

function setSource(s: WordSource) {
  store.state.settings.source = s
  store.state.settings.unit = 0
}
</script>

<template>
  <section class="page">
    <div class="top">
      <div class="brand"><span class="logo">斩</span>斩词</div>
      <span class="pill">{{ STAGE_LABELS[store.state.settings.stage] }} · {{ SOURCE_LABELS[store.state.settings.source] }} · {{ store.poolWords.value.length }} 词</span>
    </div>
    <div class="page-title">今天也要加油鸭</div>
    <p class="page-sub">{{ todayLabel }}</p>

    <div class="hero">
      <div class="hero-top">
        <div>
          <div class="hero-kicker">今日学习任务</div>
          <h2>{{ done }} / {{ plan }} 词</h2>
          <div class="desc">新词 {{ fresh }} · 复习 {{ store.dueWords.value.length }}<span v-if="plan === 0"> · 今日任务已清空</span></div>
        </div>
        <div class="ring-wrap">
          <svg width="84" height="84" viewBox="0 0 84 84">
            <circle cx="42" cy="42" r="35" fill="none" stroke="rgba(255,255,255,.28)" stroke-width="7" />
            <circle cx="42" cy="42" r="35" fill="none" stroke="#fff" stroke-width="7"
              stroke-linecap="round" stroke-dasharray="220" :stroke-dashoffset="ringOffset" />
          </svg>
          <div class="ring-txt"><b>{{ pct }}%</b><span>完成</span></div>
        </div>
      </div>
      <div class="hero-bar"><i :style="{ width: pct + '%' }"></i></div>
      <button class="btn btn-white" @click="emit('start', plan === 0 && store.totalToday.value > 0)">
        {{ startLabel }}
      </button>
    </div>

    <div class="card mode-card">
      <div class="mode-title">学习阶段 <small>小学到高中全年级覆盖</small></div>
      <div class="mode-seg">
        <button v-for="s in stages" :key="s.id" :class="{ on: store.state.settings.stage === s.id }"
          @click="setStage(s.id)">
          <b>{{ STAGE_LABELS[s.id] }}</b> <small>{{ s.desc }} · {{ stageCount(s.id) }}词</small>
        </button>
      </div>
      <div class="mode-title" style="margin-top: 14px">词库范围 <small>易混词族辨析</small></div>
      <div class="mode-seg">
        <button v-for="s in sources" :key="s" :class="{ on: store.state.settings.source === s }"
          @click="setSource(s)">
          {{ s === 'textbook' ? '📘' : '📚' }} {{ SOURCE_LABELS[s] }} <small>{{ sourceCount(s) }}</small>
        </button>
      </div>
      <div class="mode-title" style="margin-top: 14px">练习模式 <small>推荐「认词 + 拼写」，会认也会写</small></div>
      <div class="mode-seg">
        <button v-for="m in modes" :key="m.id" :class="{ on: store.state.settings.mode === m.id }"
          @click="setMode(m.id)">{{ m.icon }} {{ m.label }}</button>
      </div>
    </div>

    <div class="stats">
      <div class="stat"><b>{{ store.streakDays.value }}</b><span>连续打卡(天)</span></div>
      <div class="stat orange"><b>{{ store.learnedCount.value }}</b><span>累计已学</span></div>
      <div class="stat blue"><b>{{ store.dueWords.value.length }}</b><span>待复习</span></div>
    </div>

    <div class="section-title">学习节奏 <small>科学间隔，记得更牢</small></div>
    <div class="card rhythm">
      <div>🔁 <b>优先复习</b>：到期的旧词先出现，答错次日重现</div>
      <div>🔍 <b>近义辨析</b>：同词族四选一，不再靠图片蒙答案</div>
      <div>✍️ <b>拼写巩固</b>：看中文、听发音拼出单词，逐字母纠错</div>
      <div>🔊 <b>听读结合</b>：点击发音，跟着读一遍效果更好</div>
    </div>
    <div class="foot-note">原型数据保存在本机浏览器 · 可在「词书」页导出备份</div>
  </section>
</template>

<style scoped>
.mode-card { padding: 15px 16px }
.mode-title { font-size: 13px; font-weight: 800; margin-bottom: 10px }
.mode-title small { font-size: 11px; font-weight: 500; color: var(--muted); margin-left: 4px }
.mode-seg { display: flex; gap: 7px }
.mode-seg button { flex: 1; border: 1px solid var(--line); background: #fff; color: var(--muted);
  font-size: 12px; font-weight: 700; padding: 9px 4px; border-radius: 12px; cursor: pointer; font-family: inherit }
.mode-seg button.on { background: var(--brand); border-color: var(--brand); color: #fff }
.mode-seg button small { font-size: 10px; font-weight: 600; opacity: .75 }
.mode-seg button b { display: block; font-size: 13px; margin-bottom: 2px }
.rhythm { font-size: 13px; line-height: 1.9; color: var(--muted) }
.rhythm b { color: var(--ink) }
</style>
