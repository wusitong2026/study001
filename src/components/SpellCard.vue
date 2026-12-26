<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import type { Word } from '../types/word'
import { useSpeech } from '../composables/useSpeech'

const props = defineProps<{ word: Word }>()
const emit = defineEmits<{ done: [correct: boolean] }>()

const { speak } = useSpeech()
const inputRef = ref<HTMLInputElement>()
const typed = ref('')
const revealed = ref(1)
const submitted = ref(false)
const correct = ref(false)

const target = computed(() => props.word.w.toLowerCase())
const mask = computed(() =>
  [...target.value].map((ch, i) => (i < revealed.value ? ch : '_')).join(' ')
)
const letters = computed(() => {
  const input = typed.value.trim().toLowerCase()
  const max = Math.max(target.value.length, input.length)
  return Array.from({ length: max }, (_, i) => ({
    char: input[i] ?? '·',
    state: i >= target.value.length ? 'extra' : input[i] === target.value[i] ? 'ok' : 'bad'
  }))
})

function hint() {
  if (submitted.value) return
  revealed.value = Math.min(revealed.value + 1, target.value.length)
  inputRef.value?.focus()
}

function submit(revealAnswer = false) {
  if (submitted.value) return
  submitted.value = true
  correct.value = !revealAnswer && typed.value.trim().toLowerCase() === target.value
  emit('done', correct.value)
}

onMounted(() => {
  speak(props.word.w)
  setTimeout(() => inputRef.value?.focus(), 60)
})
</script>

<template>
  <div class="spell-card">
    <div class="spell-head">
      <span class="spell-tag">✍️ 拼写练习</span>
      <span class="spell-meta">{{ word.w.length }} 个字母</span>
    </div>

    <div class="spell-prompt">
      <span class="spell-emoji">{{ word.e }}</span>
      <div class="spell-meaning">
        <b>{{ word.m }}</b>
        <span>{{ word.pos }} · {{ word.p }}</span>
      </div>
      <button class="speak" @click="speak(word.w)">🔊 听发音</button>
    </div>

    <div class="spell-mask">提示：{{ mask }}</div>

    <template v-if="!submitted">
      <input
        ref="inputRef"
        v-model="typed"
        class="spell-input"
        :class="{ bad: typed.length > word.w.length + 2 }"
        type="text"
        autocomplete="off"
        autocapitalize="off"
        autocorrect="off"
        spellcheck="false"
        placeholder="输入英文单词，回车提交"
        @keyup.enter="submit()"
      />
      <div class="spell-actions">
        <button class="btn btn-outline small" @click="hint">💡 提示一个字母</button>
        <button class="btn btn-outline small" @click="submit(true)">看答案</button>
        <button class="btn btn-primary small" @click="submit()">提交 ✓</button>
      </div>
    </template>

    <div v-else class="spell-result" :class="correct ? 'ok' : 'bad'">
      <div class="result-title">{{ correct ? '拼写正确 🎉' : '拼写有误' }}</div>
      <div class="letter-row">
        <span v-for="(l, i) in letters" :key="i" class="letter" :class="l.state">{{ l.char }}</span>
      </div>
      <div class="answer">正确拼写：<b>{{ word.w }}</b></div>
    </div>
  </div>
</template>

<style scoped>
.spell-card { background: var(--card); border-radius: 24px; padding: 22px 18px; box-shadow: var(--shadow); animation: pop .25s ease }
.spell-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px }
.spell-tag { font-size: 12px; font-weight: 800; color: var(--brand-dark); background: var(--brand-soft); padding: 5px 11px; border-radius: 99px }
.spell-meta { font-size: 12px; color: var(--muted) }
.spell-prompt { display: flex; align-items: center; gap: 12px; background: #f7faf9; border-radius: 16px; padding: 13px }
.spell-emoji { font-size: 36px; flex: none }
.spell-meaning { flex: 1; min-width: 0 }
.spell-meaning b { display: block; font-size: 19px }
.spell-meaning span { font-size: 12px; color: var(--muted) }
.spell-mask { font-size: 13px; color: var(--muted); letter-spacing: 2px; margin: 14px 2px 10px; font-weight: 600 }
.spell-input { width: 100%; border: 2px solid var(--line); border-radius: 14px; padding: 14px 16px;
  font-size: 20px; font-weight: 700; letter-spacing: 2px; text-align: center; font-family: inherit;
  color: var(--ink); outline: none; transition: border-color .2s }
.spell-input:focus { border-color: var(--brand) }
.spell-input.bad { border-color: var(--red) }
.spell-actions { display: grid; grid-template-columns: 1.2fr .8fr 1fr; gap: 8px; margin-top: 12px }
.small { padding: 11px 8px; font-size: 12px }
.spell-result { margin-top: 14px; border-radius: 14px; padding: 13px; text-align: center }
.spell-result.ok { background: #eaf8f0 }
.spell-result.bad { background: #fff2f2 }
.result-title { font-size: 14px; font-weight: 800; margin-bottom: 10px }
.spell-result.ok .result-title { color: var(--green) }
.spell-result.bad .result-title { color: var(--red) }
.letter-row { display: flex; justify-content: center; gap: 5px; flex-wrap: wrap }
.letter { display: inline-grid; place-items: center; min-width: 25px; height: 30px; border-radius: 7px;
  font-size: 16px; font-weight: 800; font-family: ui-monospace, Consolas, monospace }
.letter.ok { background: #d5f2e2; color: #16824f }
.letter.bad, .letter.extra { background: #ffdada; color: #c93b3d }
.answer { margin-top: 10px; font-size: 13px; color: var(--ink) }
</style>
