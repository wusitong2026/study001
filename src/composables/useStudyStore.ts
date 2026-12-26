import { computed, reactive, watch } from 'vue'
import { WORDS } from '../data/words'
import type { Checkin, QueueItem, StudyState, Word, WordRecord } from '../types/word'
import { createRecord, dayOffset, gradeRecord, todayStr } from '../utils/schedule'

const STORAGE_KEY = 'wordcard_all_v3'
const DEFAULT_SETTINGS = {
  daily: 10,
  unit: 0,
  mode: 'mixed' as const,
  source: 'textbook' as const,
  stage: 'junior' as const
}

function loadState(): StudyState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StudyState>
      return {
        settings: { ...DEFAULT_SETTINGS, ...parsed.settings },
        records: parsed.records ?? {},
        checkins: parsed.checkins ?? {}
      }
    }
  } catch {
    // 忽略损坏的本地缓存，回退到初始状态
  }
  return { settings: { ...DEFAULT_SETTINGS }, records: {}, checkins: {} }
}

// 全局单例：保证首页、学习页、词书页、统计页共享同一份学习状态
const state = reactive<StudyState>(loadState())

watch(state, (value) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
}, { deep: true })

export function useStudyStore() {
  const poolWords = computed<Word[]>(() =>
    WORDS.filter(
      (w) =>
        w.stage === state.settings.stage &&
        w.source === state.settings.source &&
        (!state.settings.unit || w.u === state.settings.unit)
    )
  )

  /** 当前学段+范围内所有词（含课本内与课外），用于同词族干扰项 */
  const distractorPool = computed<Word[]>(() =>
    WORDS.filter((w) => w.stage === state.settings.stage && w.source === state.settings.source)
  )

  const dueWords = computed<Word[]>(() => {
    const today = todayStr()
    return poolWords.value.filter((w) => {
      const rec = state.records[w.w]
      return rec?.learned && rec.due <= today
    })
  })

  const newWordsLeft = computed<Word[]>(() =>
    poolWords.value.filter((w) => !state.records[w.w]?.learned)
  )

  const todayCheckin = computed<Checkin>(() =>
    state.checkins[todayStr()] ?? { n: 0, r: 0, right: 0, total: 0 }
  )

  const totalToday = computed(() => todayCheckin.value.n + todayCheckin.value.r)

  const learnedCount = computed(() =>
    Object.values(state.records).filter((r) => r.learned).length
  )

  const masteredCount = computed(() =>
    Object.values(state.records).filter((r) => r.learned && r.stage >= 4).length
  )

  const accuracy = computed(() => {
    const recs = Object.values(state.records)
    const right = recs.reduce((sum, r) => sum + r.right, 0)
    const wrong = recs.reduce((sum, r) => sum + r.wrong, 0)
    return right + wrong ? Math.round((right / (right + wrong)) * 100) : 0
  })

  const spellAccuracy = computed(() => {
    const recs = Object.values(state.records)
    const right = recs.reduce((sum, r) => sum + (r.spellRight ?? 0), 0)
    const wrong = recs.reduce((sum, r) => sum + (r.spellWrong ?? 0), 0)
    return { right, wrong, percent: right + wrong ? Math.round((right / (right + wrong)) * 100) : 0 }
  })

  const streakDays = computed(() => {
    let days = 0
    for (let i = 0; i < 400; i++) {
      const c = state.checkins[dayOffset(-i)]
      if (c && c.n + c.r > 0) days++
      else if (i > 0) break
    }
    return days
  })

  const wrongWords = computed<Word[]>(() =>
    WORDS.filter((w) => {
      const r = state.records[w.w]
      return r && r.wrong > 0 && r.stage < 4
    })
  )

  const recentDays = computed(() => {
    const result: { label: string; val: number }[] = []
    for (let i = 6; i >= 0; i--) {
      const day = dayOffset(-i)
      const c = state.checkins[day] ?? { n: 0, r: 0 }
      result.push({ label: day.slice(5).replace('-', '/'), val: c.n + c.r })
    }
    return result
  })

  function buildQueue(extra = false): QueueItem[] {
    if (extra) {
      return newWordsLeft.value.slice(0, 5).map((word) => ({ word, isNew: true }))
    }
    const due = dueWords.value
    const freshCount = Math.max(0, state.settings.daily - due.length)
    const fresh = newWordsLeft.value.slice(0, freshCount)
    return [
      ...due.map((word) => ({ word, isNew: false })),
      ...fresh.map((word) => ({ word, isNew: true }))
    ]
  }

  function grade(word: Word, known: boolean, spellCorrect?: boolean): void {
    const prev: WordRecord = state.records[word.w] ?? createRecord()
    const wasLearned = prev.learned
    const next = gradeRecord(prev, known)
    if (spellCorrect !== undefined) {
      next.spellRight = (prev.spellRight ?? 0) + (spellCorrect ? 1 : 0)
      next.spellWrong = (prev.spellWrong ?? 0) + (spellCorrect ? 0 : 1)
    }
    state.records[word.w] = next

    const c = state.checkins[todayStr()] ?? { n: 0, r: 0, right: 0, total: 0 }
    if (!wasLearned) c.n++
    else c.r++
    c.total++
    if (known) c.right++
    state.checkins[todayStr()] = c
  }

  function exportData(): void {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `斩词备份_${todayStr()}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  function reset(): void {
    state.settings = { ...DEFAULT_SETTINGS }
    state.records = {}
    state.checkins = {}
  }

  return {
    state,
    poolWords,
    distractorPool,
    dueWords,
    newWordsLeft,
    todayCheckin,
    totalToday,
    learnedCount,
    masteredCount,
    accuracy,
    spellAccuracy,
    streakDays,
    wrongWords,
    recentDays,
    buildQueue,
    grade,
    exportData,
    reset
  }
}
