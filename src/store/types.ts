export type TranslationQuality = 'Exact' | 'Approx'

export type Sentence = {
  id: string
  text: string
  hindiMeaning: string
  category: string
  difficulty: 1 | 2 | 3
  keywords: string[]
}

export type Vocab = {
  id: string
  word: string
  meaningHi: string
  example: string
  phonetic: string
}

export type ExerciseType =
  | 'listen-repeat'
  | 'mcq'
  | 'arrange'
  | 'fill-blank'
  | 'match'
  | 'trivia'
  | 'real-life'

export type Exercise = {
  id: string
  type: ExerciseType
  prompt: string
  sentenceId?: string
  choices?: string[]
  answer?: string
  words?: string[]
  blankWord?: string
  vocabIds?: string[]
  trivia?: {
    fact: string
    question: string
    choices: string[]
    answer: string
  }
  tips?: string[]
}

export type Level = {
  id: string
  title: string
  exercises: Exercise[]
  requiredAccuracy: number
}

export type Stage = {
  id: string
  title: string
  description: string
  levels: Level[]
}

export type LevelProgress = {
  completed: boolean
  attempts: number
  bestAccuracy: number
  stars: number
  lastPlayed: number | null
  mistakes: string[]
}

export type SessionRecord = {
  id: string
  date: string
  minutes: number
  accuracy: number
  levelId?: string
}

export type Settings = {
  voiceName: string | null
  rate: number
  pitch: number
  slowMode: boolean
  theme: 'soft' | 'bright'
  largeText: boolean
}

export type ProgressState = {
  xp: number
  hearts: number
  streak: number
  badges: string[]
  levels: Record<string, LevelProgress>
  sessions: SessionRecord[]
  dailyCompletion: Record<string, boolean>
  translationOverrides: Record<string, string>
  lastDailyDate: string | null
}

export type AppState = {
  version: number
  settings: Settings
  progress: ProgressState
}
