import { useMemo } from 'react'
import { useAppStore } from '../store/useAppStore'
import { Card } from './ui/Card'
import { stages } from '../data/stages'

export const ProgressSummary = () => {
  const { xp, hearts, streak, levels } = useAppStore((state) => state.progress)
  const totalLevels = useMemo(() => stages.reduce((sum, stage) => sum + stage.levels.length, 0), [])
  const completed = Object.values(levels).filter((level) => level.completed).length

  return (
    <Card className="grid gap-4 md:grid-cols-4">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-love-500">XP</p>
        <p className="text-2xl font-semibold text-ink">{xp}</p>
      </div>
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-love-500">Hearts</p>
        <p className="text-2xl font-semibold text-ink">{hearts}</p>
      </div>
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-love-500">Streak</p>
        <p className="text-2xl font-semibold text-ink">{streak} days</p>
      </div>
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-love-500">Levels</p>
        <p className="text-2xl font-semibold text-ink">
          {completed}/{totalLevels}
        </p>
      </div>
    </Card>
  )
}
