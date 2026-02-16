import type { AppState, LevelProgress, ProgressState, Settings } from '../store/types'

export const STORAGE_VERSION = 1
export const STORAGE_KEY = 'lovelearn_state_v1'

export const defaultSettings: Settings = {
  voiceName: null,
  rate: 1,
  pitch: 1,
  slowMode: false,
  theme: 'soft',
  largeText: false,
}

export const defaultProgress: ProgressState = {
  xp: 0,
  hearts: 5,
  streak: 0,
  badges: [],
  levels: {},
  sessions: [],
  dailyCompletion: {},
  translationOverrides: {},
  lastDailyDate: null,
}

export const defaultState: AppState = {
  version: STORAGE_VERSION,
  settings: defaultSettings,
  progress: defaultProgress,
}

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null

const isStringArray = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((item) => typeof item === 'string')

const isLevelProgress = (value: unknown): value is LevelProgress => {
  if (!isObject(value)) return false
  return (
    typeof value.completed === 'boolean' &&
    typeof value.attempts === 'number' &&
    typeof value.bestAccuracy === 'number' &&
    typeof value.stars === 'number' &&
    (typeof value.lastPlayed === 'number' || value.lastPlayed === null) &&
    isStringArray(value.mistakes)
  )
}

const isSettings = (value: unknown): value is Settings => {
  if (!isObject(value)) return false
  return (
    (typeof value.voiceName === 'string' || value.voiceName === null) &&
    typeof value.rate === 'number' &&
    typeof value.pitch === 'number' &&
    typeof value.slowMode === 'boolean' &&
    (value.theme === 'soft' || value.theme === 'bright') &&
    typeof value.largeText === 'boolean'
  )
}

const isProgress = (value: unknown): value is ProgressState => {
  if (!isObject(value)) return false
  const levels = value.levels
  const sessions = value.sessions
  const daily = value.dailyCompletion
  const overrides = value.translationOverrides

  const levelsOk =
    isObject(levels) && Object.values(levels).every((entry) => isLevelProgress(entry))
  const sessionsOk =
    Array.isArray(sessions) &&
    sessions.every(
      (entry) =>
        isObject(entry) &&
        typeof entry.id === 'string' &&
        typeof entry.date === 'string' &&
        typeof entry.minutes === 'number' &&
        typeof entry.accuracy === 'number' &&
        (typeof entry.levelId === 'string' || typeof entry.levelId === 'undefined'),
    )
  const dailyOk = isObject(daily) && Object.values(daily).every((entry) => typeof entry === 'boolean')
  const overridesOk =
    isObject(overrides) && Object.values(overrides).every((entry) => typeof entry === 'string')

  return (
    typeof value.xp === 'number' &&
    typeof value.hearts === 'number' &&
    typeof value.streak === 'number' &&
    isStringArray(value.badges) &&
    levelsOk &&
    sessionsOk &&
    dailyOk &&
    overridesOk &&
    (typeof value.lastDailyDate === 'string' || value.lastDailyDate === null)
  )
}

export const validateState = (value: unknown): value is AppState => {
  if (!isObject(value)) return false
  return (
    typeof value.version === 'number' &&
    isSettings(value.settings) &&
    isProgress(value.progress)
  )
}

export const migrateState = (state: AppState): AppState => {
  if (state.version === STORAGE_VERSION) return state
  return {
    ...defaultState,
    ...state,
    version: STORAGE_VERSION,
    settings: { ...defaultSettings, ...state.settings },
    progress: { ...defaultProgress, ...state.progress },
  }
}

export const loadState = (): AppState => {
  if (typeof window === 'undefined') return defaultState
  const raw = window.localStorage.getItem(STORAGE_KEY)
  if (!raw) return defaultState
  try {
    const parsed = JSON.parse(raw)
    if (!validateState(parsed)) return defaultState
    return migrateState(parsed)
  } catch {
    return defaultState
  }
}

export const saveState = (state: AppState) => {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

export const resetStorage = () => {
  if (typeof window === 'undefined') return
  window.localStorage.removeItem(STORAGE_KEY)
}
