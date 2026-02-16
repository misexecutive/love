import { Link } from 'react-router-dom'
import type { Level, Stage } from '../store/types'
import { useAppStore } from '../store/useAppStore'
import { isLevelUnlocked } from '../lib/progress'
import { cn } from '../lib/utils'

type LevelTileProps = {
  stage: Stage
  level: Level
}

export const LevelTile = ({ stage, level }: LevelTileProps) => {
  const progress = useAppStore((state) => state.progress.levels[level.id])
  const levels = useAppStore((state) => state.progress.levels)
  const unlocked = isLevelUnlocked([stage], levels, stage.id, level.id)
  const stars = progress?.stars ?? 0

  return (
    <div
      className={cn(
        'rounded-2xl border p-4 shadow-card transition',
        unlocked ? 'border-love-200 bg-white' : 'border-blush-100 bg-white/70 opacity-60',
      )}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-ink">{level.title}</p>
          <p className="text-xs text-ink/60">Accuracy: {(progress?.bestAccuracy ?? 0) * 100}%</p>
        </div>
        <div className="text-xs text-love-600">{unlocked ? 'Unlocked' : 'Locked'}</div>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <div className="flex gap-1">
          {[1, 2, 3].map((star) => (
            <span
              key={star}
              className={cn(
                'h-2.5 w-2.5 rounded-full',
                stars >= star ? 'bg-love-500' : 'bg-blush-200',
              )}
            />
          ))}
        </div>
        {unlocked ? (
          <Link
            to={`/level/${stage.id}/${level.id}`}
            className="text-xs font-semibold text-love-700"
          >
            Start
          </Link>
        ) : (
          <span className="text-xs text-ink/50">Finish previous</span>
        )}
      </div>
    </div>
  )
}
