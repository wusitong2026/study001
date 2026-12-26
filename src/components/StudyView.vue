<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { WORDS } from '../data/words'
import { useStudyStore } from '../composables/useStudyStore'
import { useSpeech } from '../composables/useSpeech'
import { getDistractors, shuffle } from '../utils/schedule'
import type { QueueItem, StudyMode, Word } from '../types/word'
import SpellCard from './SpellCard.vue'

const props = defineProps<{ extra: boolean; mode: StudyMode }>()
const emit = defineEmits<{ quit: [] }>()

const store = useStudyStore()
const { speak } = useSpeech()

type Phase = 'choose' | 'spell' | 'reveal'

const queue = ref<QueueItem[]>([])
const idx = ref(0)
const options = ref<Word[]>([])
const picked = ref<string | null>(null)
const phase = ref<Phase>('choose')
const choiceCorrect = ref(false)
const spellCorrect = ref(false)
const rightCount = ref(0)
const answeredCount = ref(0)
const spellRightCount = ref(0)
const spellAnsweredCount = ref(0)

const modeLabel = computed(() => ({
  choice: '🖼️ 图文认词',
  spell: '✍️ 拼写专项',
  mixed: '🖼️✍️ 认词 + 拼写'
}[props.mode]))

const current = computed<QueueItem | undefined>(() => queue.value[idx.value])
const accuracy = computed(() =>
  answeredCount.value ? Math.round((rightCount.value / answeredCount.value) * 100) : 0
)
const spellAccuracy = computed(() =>
  spellAnsweredCount.value ? Math.round((spellRightCount.value / spellAnsweredCount.value) * 100) : 0
)
const progress = computed(() =>
  queue.value.length ? Math.round((idx.value / queue.value.length) * 100) : 100
)

function loadCard() {
  const item = current.value
  if (!item) return
  picked.value = null
  choiceCorrect.value = false
  spellCorrect.value = false
  phase.value = props.mode === 'spell' ? 'spell' : 'choose'
  options.value = shuffle([item.word, ...getDistractors(item.word, WORDS)])
  if (props.mode !== 'spell') speak(item.word.w)
}

function choose(word: Word) {
  if (phase.value !== 'choose' || !current.value) return
  picked.value = word.w
  choiceCorrect.value = word.w === current.value.word.w
  answeredCount.value++
  if (choiceCorrect.value) rightCount.value++
  phase.value = props.mode === 'mixed' ? 'spell' : 'reveal'
}

function onSpellDone(correct: boolean) {
  spellCorrect.value = correct
  spellAnsweredCount.value++
  if (correct) spellRightCount.value++
  phase.value = 'reveal'
}

function grade(known: boolean) {
  if (!current.value) return
  const passed = props.mode === 'spell'
    ? known && spellCorrect.value
    : props.mode === 'mixed'
      ? known && choiceCorrect.value && spellCorrect.value
      : known && choiceCorrect.value
  const spellResult = props.mode === 'choice' ? undefined : spellCorrect.value
  store.grade(current.value.word, passed, spellResult)
  idx.value++
  loadCard()
}

function optionClass(word: Word): Record<string, boolean> {
  if (phase.value === 'choose' || !picked.value || !current.value) return {}
  const isCorrect = word.w === current.value.word.w
  return {
    right: isCorrect,
    wrong: !isCorrect && word.w === picked.value,
    dim: !isCorrect && word.w !== picked.value
  }
}

onMounted(() => {
  queue.value = store.buildQueue(props.extra)
  loadCard()
})
</script>

<template>
  <section class="page">
    <div class="study-top">
      <button class="icon-btn" @click="emit('quit')">✕</button>
      <div class="progress"><i :style="{ width: progress + '%' }"></i></div>
      <span class="study-count">{{ idx }} / {{ queue.length }}</span>
    </div>
    <div class="mode-line">{{ modeLabel }}</div>

    <template v-if="current">
      <div v-if="mode !== 'spell'" class="word-card" :class="{ compact: mode === 'mixed' && phase !== 'choose' }">
        <h2 class="word">{{ current.word.w }}</h2>
        <div class="phonetic">{{ current.word.p }} <span class="phonetic-pos">· {{ current.word.pos }}</span></div>
        <button class="speak" @click="speak(current.word.w)">🔊 听发音</button>
        <div class="hint">选出与这个单词对应的图片</div>
        <div class="options">
          <button
            v-for="(opt, i) in options"
            :key="opt.w"
            class="opt"
            :class="[`c${i + 1}`, optionClass(opt)]"
            :disabled="phase !== 'choose'"
            @click="choose(opt)"
          >
            <span class="idx">{{ i + 1 }}</span>{{ opt.e }}
          </button>
        </div>
        <div v-if="mode === 'mixed' && phase !== 'choose'" class="compact-result">
          <span class="compact-em">{{ current.word.e }}</span>
          <span :class="choiceCorrect ? 'ok' : 'bad'">{{ choiceCorrect ? '选对了 ✓' : '选错了 ✗' }}</span>
        </div>
      </div>

      <SpellCard
        v-if="mode !== 'choice' && (phase === 'spell' || phase === 'reveal')"
        :key="current.word.w + '-spell'"
        :word="current.word"
        @done="onSpellDone"
      />

      <div v-if="phase === 'reveal'" class="detail">
        <div class="detail-head">
          <span class="w">{{ current.word.w }}</span>
          <span class="pos">{{ current.word.pos }}</span>
          <span class="m">{{ current.word.m }}</span>
        </div>
        <div class="ex">
          <span class="en">{{ current.word.ex }}</span>
          <span class="cn">{{ current.word.cn }}</span>
        </div>
        <div class="tip">💡 助记：{{ current.word.tip }}</div>
        <div class="actions">
          <button class="btn btn-no" :class="{ focus: !choiceCorrect || (mode !== 'choice' && !spellCorrect) }" @click="grade(false)">不认识</button>
          <button class="btn btn-yes" @click="grade(true)">认识 ✓</button>
        </div>
      </div>
    </template>

    <div v-else class="done-box">
      <div class="big">{{ queue.length ? '🎉' : '📭' }}</div>
      <h3>{{ queue.length ? '本组完成！' : '暂无学习任务' }}</h3>
      <p v-if="queue.length">
        共学习 {{ answeredCount }} 词 · 认词正确率 {{ accuracy }}%<br />
        <template v-if="mode !== 'choice'">拼写正确率 {{ spellAccuracy }}%<br /></template>
        明天记得回来复习哦
      </p>
      <p v-else>今日任务已完成，可在「词书」页调整每日词量或范围</p>
      <button class="btn btn-primary" @click="emit('quit')">返回首页</button>
    </div>
  </section>
</template>

<style scoped>
.phonetic-pos { opacity: .6 }
.mode-line { font-size: 12px; color: var(--brand-dark); font-weight: 700; margin: -6px 0 12px 46px }
.word-card.compact { padding: 14px 18px; text-align: left; display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap }
.word-card.compact .word { font-size: 23px }
.word-card.compact .phonetic { margin: 0; font-size: 13px }
.word-card.compact .speak, .word-card.compact .hint, .word-card.compact .options { display: none }
.compact-result { width: 100%; display: flex; align-items: center; gap: 8px; margin-top: 6px; font-size: 13px; font-weight: 700 }
.compact-em { font-size: 22px }
.compact-result .ok { color: var(--green) }
.compact-result .bad { color: var(--red) }
</style>
