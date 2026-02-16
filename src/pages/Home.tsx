import { Link } from 'react-router-dom'
import { LoveMessageCard } from '../components/LoveMessageCard'
import { DailyTasksCard } from '../components/DailyTasksCard'
import { ProgressSummary } from '../components/ProgressSummary'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { MotionFade } from '../components/MotionFade'

export const HomePage = () => (
  <div className="space-y-6">
    <div>
      <h1 className="font-display text-2xl text-love-700">LoveLearn English</h1>
      <p className="text-sm text-ink/70">Your offline speaking game for daily English.</p>
    </div>
    <MotionFade>
      <ProgressSummary />
    </MotionFade>
    <MotionFade>
      <LoveMessageCard />
    </MotionFade>
    <MotionFade>
      <DailyTasksCard />
    </MotionFade>
    <Card className="space-y-3">
      <h2 className="text-lg font-semibold text-ink">Continue learning</h2>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" asChild>
          <Link to="/map">Continue Learning</Link>
        </Button>
        <Button size="sm" variant="secondary" asChild>
          <Link to="/practice">Daily Challenge</Link>
        </Button>
        <Button size="sm" variant="ghost" asChild>
          <Link to="/vocab">Vocabulary</Link>
        </Button>
      </div>
    </Card>
  </div>
)
