<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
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

const stepLabel = computed(() => {
  if (props.mode === 'choice') return '🖼️ 认词辨析 · 看单词选释义'
  if (props.mode === 'spell') return '✍️ 拼写专项 · 仅看释义'
  if (phase.value === 'choose') return '🖼️✍️ 认词 + 拼写 · ① 认词（单词 + 释义辨析）'
  if (phase.value === 'spell') return '🖼️✍️ 认词 + 拼写 · ② 拼写（仅释义）'
  return '🖼️✍️ 认词 + 拼写 · ③ 核对答案'
})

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

function confirm() {
  if (!current.value) return
  // 掌握程度完全由实际答题结果判定，不再依赖主观自评
  const passed = props.mode === 'spell'
    ? spellCorrect.value
    : props.mode === 'mixed'
      ? choiceCorrect.value && spellCorrect.value
      : choiceCorrect.value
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

watch([phase, idx], () => window.scrollTo(0, 0))

onMounted(() => {
  queue.value = store.buildQueue(props.extra)
  loadCard()
})
</script>

<template>
  <section class="page" :data-phase="phase">
    <div class="study-top">
      <button class="icon-btn" @click="emit('quit')">✕</button>
      <div class="progress"><i :style="{ width: progress + '%' }"></i></div>
      <span class="study-count">{{ idx }} / {{ queue.length }}</span>
    </div>
    <div class="mode-line">{{ stepLabel }}</div>

    <template v-if="current">
      <div v-if="mode === 'mixed' && phase !== 'choose'" class="choice-feedback">
        🖼️ 释义辨析：{{ choiceCorrect ? '选对了 ✓' : '选错了 ✗' }}
      </div>

      <div v-if="mode === 'choice' || (mode === 'mixed' && phase === 'choose')" class="word-card">
        <h2 class="word">{{ current.word.w }}</h2>
        <div class="phonetic">{{ current.word.p }} <span class="phonetic-pos">· {{ current.word.pos }}</span></div>
        <button class="speak" @click="speak(current.word.w)">🔊 听发音</button>
        <div class="hint">从 4 个近义释义中选出正确项</div>
        <div class="options">
          <button
            v-for="(opt, i) in options"
            :key="opt.w"
            class="opt meaning-opt"
            :class="[`c${i + 1}`, optionClass(opt)]"
            :disabled="phase !== 'choose'"
            @click="choose(opt)"
          >
            <span class="idx">{{ i + 1 }}</span><span>{{ opt.m }}</span>
          </button>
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
          <span class="em">{{ current.word.e }}</span>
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
          <button class="btn btn-primary" @click="confirm">确定 →</button>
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
.word-card .phonetic { margin-bottom: 12px }
.meaning-opt { aspect-ratio: auto; min-height: 62px; padding: 14px 14px 14px 34px;
  font-size: 14px; font-weight: 700; text-align: left; line-height: 1.35; color: var(--ink) }
.meaning-opt .idx { left: 12px; top: 15px; font-size: 12px }
.detail-head .em { font-size: 22px }
.mode-line { font-size: 12px; color: var(--brand-dark); font-weight: 700; margin: -6px 0 12px 46px }
.choice-feedback { font-size: 12px; font-weight: 700; color: var(--brand-dark);
  background: var(--brand-soft); border-radius: 99px; padding: 7px 13px; margin: -4px 0 10px; display: inline-block }
</style>
