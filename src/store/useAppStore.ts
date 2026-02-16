import { create } from 'zustand'
import type { AppState, LevelProgress, Settings } from './types'
import { defaultState, loadState, saveState } from '../lib/storage'

export type AppStore = AppState & {
  setSettings: (settings: Partial<Settings>) => void
  completeLevel: (payload: {
    levelId: string
    accuracy: number
    minutes: number
    mistakes: string[]
    passed: boolean
  }) => void
  addSession: (payload: { levelId?: string; accuracy: number; minutes: number }) => void
  markDailyComplete: (date: string) => void
  setTranslationOverride: (english: string, hindi: string) => void
  resetProgress: () => void
  importState: (state: AppState) => void
}

const getStars = (accuracy: number) => {
  if (accuracy >= 0.9) return 3
  if (accuracy >= 0.8) return 2
  if (accuracy >= 0.7) return 1
  return 0
}

const defaultLevelProgress: LevelProgress = {
  completed: false,
  attempts: 0,
  bestAccuracy: 0,
  stars: 0,
  lastPlayed: null,
  mistakes: [],
}

const isYesterday = (lastDate: string, currentDate: string) => {
  const last = new Date(lastDate)
  const current = new Date(currentDate)
  const diff = current.getTime() - last.getTime()
  return diff > 0 && diff <= 1000 * 60 * 60 * 24 * 1.5
}

const createId = () => Math.random().toString(36).slice(2, 10)

const stored = loadState()

export const useAppStore = create<AppStore>((set) => ({
  ...defaultState,
  ...stored,
  settings: { ...defaultState.settings, ...stored.settings },
  progress: { ...defaultState.progress, ...stored.progress },
  setSettings: (settings) =>
    set((state) => ({ settings: { ...state.settings, ...settings } })),
  completeLevel: ({ levelId, accuracy, minutes, mistakes, passed }) =>
    set((state) => {
      const prev = state.progress.levels[levelId] ?? defaultLevelProgress
      const updated: LevelProgress = {
        completed: prev.completed || passed,
        attempts: prev.attempts + 1,
        bestAccuracy: Math.max(prev.bestAccuracy, accuracy),
        stars: Math.max(prev.stars, getStars(accuracy)),
        lastPlayed: Date.now(),
        mistakes: Array.from(new Set([...prev.mistakes, ...mistakes])).slice(0, 20),
      }
      const session = {
        id: createId(),
        date: new Date().toISOString().slice(0, 10),
        minutes,
        accuracy,
        levelId,
      }
      return {
        progress: {
          ...state.progress,
          levels: { ...state.progress.levels, [levelId]: updated },
          sessions: [session, ...state.progress.sessions].slice(0, 200),
          xp: state.progress.xp + Math.round(accuracy * 100),
          hearts: Math.min(10, state.progress.hearts + (passed ? 1 : 0)),
        },
      }
    }),
  addSession: ({ levelId, accuracy, minutes }) =>
    set((state) => ({
      progress: {
        ...state.progress,
        sessions: [
          {
            id: createId(),
            date: new Date().toISOString().slice(0, 10),
            minutes,
            accuracy,
            levelId,
          },
          ...state.progress.sessions,
        ].slice(0, 200),
      },
    })),
  markDailyComplete: (date) =>
    set((state) => {
      if (state.progress.dailyCompletion[date]) return state
      const last = state.progress.lastDailyDate
      let streak = state.progress.streak
      if (last && isYesterday(last, date)) {
        streak += 1
      } else if (!last || last !== date) {
        streak = 1
      }
      const badges = [...state.progress.badges]
      if (streak === 3 && !badges.includes('3-day streak')) badges.push('3-day streak')
      if (streak === 7 && !badges.includes('7-day streak')) badges.push('7-day streak')

      return {
        progress: {
          ...state.progress,
          dailyCompletion: { ...state.progress.dailyCompletion, [date]: true },
          streak,
          lastDailyDate: date,
          badges,
        },
      }
    }),
  setTranslationOverride: (english, hindi) =>
    set((state) => {
      const key = english.trim().toLowerCase()
      return {
        progress: {
          ...state.progress,
          translationOverrides: {
            ...state.progress.translationOverrides,
            [key]: hindi,
          },
        },
      }
    }),
  resetProgress: () => set(() => ({ ...defaultState })),
  importState: (state) =>
    set(() => ({
      version: state.version,
      settings: state.settings,
      progress: state.progress,
    })),
}))

if (typeof window !== 'undefined') {
  useAppStore.subscribe((state) => {
    const { setSettings, completeLevel, addSession, markDailyComplete, setTranslationOverride, resetProgress, importState, ...persisted } =
      state
    saveState(persisted)
  })
}
