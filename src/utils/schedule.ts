import type { Word, WordRecord } from '../types/word'

/** 间隔重复序列（天）：答错重置到第 1 天，连续答对逐步拉长 */
export const INTERVALS = [1, 2, 4, 7, 15, 30, 60] as const

export const todayStr = (): string => new Date().toLocaleDateString('sv-SE')

export const dayOffset = (days: number): string => {
  const d = new Date()
  d.setDate(d.getDate() + days)
  return d.toLocaleDateString('sv-SE')
}

export function createRecord(): WordRecord {
  return { stage: 0, interval: 0, due: todayStr(), right: 0, wrong: 0, learned: false }
}

export function gradeRecord(prev: WordRecord, known: boolean): WordRecord {
  const stage = known
    ? Math.min(prev.stage + 1, INTERVALS.length - 1)
    : 0
  const interval = known ? INTERVALS[stage] : 1
  return {
    stage,
    interval,
    due: dayOffset(interval),
    right: prev.right + (known ? 1 : 0),
    wrong: prev.wrong + (known ? 0 : 1),
    learned: true
  }
}

/** 从同一易混词族中抽取 3 个干扰项，确保四选一需要真正辨析近义词 */
export function getDistractors(word: Word, pool: Word[]): Word[] {
  const sameGroup = pool.filter((w) => w.c === word.c && w.w !== word.w && w.m !== word.m)
  const candidates = sameGroup.length >= 3
    ? sameGroup
    : pool.filter((w) => w.pos.split('/')[0] === word.pos.split('/')[0] && w.w !== word.w && w.m !== word.m)
  for (let i = candidates.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[candidates[i], candidates[j]] = [candidates[j], candidates[i]]
  }
  return candidates.slice(0, 3)
}

export function shuffle<T>(list: T[]): T[] {
  const arr = [...list]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}
