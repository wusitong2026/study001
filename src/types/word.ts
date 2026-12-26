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
}

export interface Unit {
  id: number
  name: string
}

export interface WordRecord {
  stage: number
  interval: number
  due: string
  right: number
  wrong: number
  learned: boolean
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
