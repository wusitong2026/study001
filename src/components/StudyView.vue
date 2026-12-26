<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { WORDS } from '../data/words'
import { useStudyStore } from '../composables/useStudyStore'
import { useSpeech } from '../composables/useSpeech'
import { getDistractors, shuffle } from '../utils/schedule'
import type { QueueItem, Word } from '../types/word'

const props = defineProps<{ extra: boolean }>()
const emit = defineEmits<{ quit: [] }>()

const store = useStudyStore()
const { speak } = useSpeech()

const queue = ref<QueueItem[]>([])
const idx = ref(0)
const options = ref<Word[]>([])
const picked = ref<string | null>(null)
const rightCount = ref(0)
const answeredCount = ref(0)

const current = computed<QueueItem | undefined>(() => queue.value[idx.value])
const accuracy = computed(() =>
  answeredCount.value ? Math.round((rightCount.value / answeredCount.value) * 100) : 0
)
const progress = computed(() =>
  queue.value.length ? Math.round((idx.value / queue.value.length) * 100) : 100
)

function loadCard() {
  const item = current.value
  if (!item) return
  picked.value = null
  options.value = shuffle([item.word, ...getDistractors(item.word, WORDS)])
  speak(item.word.w)
}

function choose(word: Word) {
  if (picked.value || !current.value) return
  picked.value = word.w
  answeredCount.value++
  if (word.w === current.value.word.w) rightCount.value++
}

function grade(known: boolean) {
  if (!current.value) return
  store.grade(current.value.word, known)
  idx.value++
  loadCard()
}

function optionClass(word: Word): Record<string, boolean> {
  if (!picked.value || !current.value) return {}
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

    <template v-if="current">
      <div class="word-card">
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
            :disabled="!!picked"
            @click="choose(opt)"
          >
            <span class="idx">{{ i + 1 }}</span>{{ opt.e }}
          </button>
        </div>
      </div>

      <div v-if="picked" class="detail">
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
          <button class="btn btn-no" :class="{ focus: picked !== current.word.w }" @click="grade(false)">不认识</button>
          <button class="btn btn-yes" @click="grade(true)">认识 ✓</button>
        </div>
      </div>
    </template>

    <div v-else class="done-box">
      <div class="big">{{ queue.length ? '🎉' : '📭' }}</div>
      <h3>{{ queue.length ? '本组完成！' : '暂无学习任务' }}</h3>
      <p v-if="queue.length">
        共学习 {{ answeredCount }} 词 · 正确率 {{ accuracy }}%<br />
        明天记得回来复习哦
      </p>
      <p v-else>今日任务已完成，可在「词书」页调整每日词量或范围</p>
      <button class="btn btn-primary" @click="emit('quit')">返回首页</button>
    </div>
  </section>
</template>

<style scoped>
.phonetic-pos { opacity: .6 }
</style>
