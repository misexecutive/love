import { useParams } from 'react-router-dom'
import { LevelRunner } from '../components/LevelRunner'
import { stages } from '../data/stages'
import { useAppStore } from '../store/useAppStore'
import { isLevelUnlocked } from '../lib/progress'
import { Card } from '../components/ui/Card'

export const LevelPage = () => {
  const { stageId, levelId } = useParams()
  const levels = useAppStore((state) => state.progress.levels)
  if (!stageId || !levelId) return null

  const unlocked = isLevelUnlocked(stages, levels, stageId, levelId)
  if (!unlocked) {
    return (
      <Card>
        <p className="text-sm text-ink/70">This level is locked. Clear the previous level first.</p>
      </Card>
    )
  }
  return <LevelRunner stageId={stageId} levelId={levelId} />
}
