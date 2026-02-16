import type { LevelProgress, Stage } from '../store/types'

export const getLevelProgress = (
  levels: Record<string, LevelProgress>,
  levelId: string,
): LevelProgress | undefined => levels[levelId]

export const isLevelUnlocked = (
  stages: Stage[],
  levels: Record<string, LevelProgress>,
  stageId: string,
  levelId: string,
) => {
  const stage = stages.find((item) => item.id === stageId)
  if (!stage) return false
  const index = stage.levels.findIndex((level) => level.id === levelId)
  if (index === -1) return false
  if (index === 0) return true
  const previous = stage.levels[index - 1]
  const progress = levels[previous.id]
  return progress?.completed ?? false
}
