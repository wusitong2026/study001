export type Stage = 'primary' | 'junior' | 'senior'
export type WordSource = 'textbook' | 'extra'

export interface Word {
  w: string
  p: string
  pos: string
  m: string
  ex: string
  cn: string
  e: string
  c: string
  u: number
  tip: string
  source: WordSource
  stage: Stage
  grade: number
}

export interface Unit {
  id: number
  name: string
  stage: Stage
  grade: number
}

export type StudyMode = 'choice' | 'spell' | 'mixed'

export interface WordRecord {
  stage: number
  interval: number
  due: string
  right: number
  wrong: number
  learned: boolean
  spellRight?: number
  spellWrong?: number
}

export interface Checkin {
  n: number
  r: number
  right: number
  total: number
}

export interface Settings {
  daily: number
  unit: number
  mode: StudyMode
  source: WordSource
  stage: Stage
}

export interface StudyState {
  settings: Settings
  records: Record<string, WordRecord>
  checkins: Record<string, Checkin>
}

export interface QueueItem {
  word: Word
  isNew: boolean
}
