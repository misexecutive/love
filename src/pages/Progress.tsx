import { ProgressSummary } from '../components/ProgressSummary'
import { ProgressCharts } from '../components/charts/ProgressCharts'
import { Card } from '../components/ui/Card'
import { useAppStore } from '../store/useAppStore'

export const ProgressPage = () => {
  const badges = useAppStore((state) => state.progress.badges)
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl text-love-700">Progress Dashboard</h1>
        <p className="text-sm text-ink/70">Watch your learning curve.</p>
      </div>
      <ProgressSummary />
      <ProgressCharts />
      <Card>
        <h3 className="text-sm font-semibold text-ink">Badges</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {badges.length === 0 ? (
            <span className="text-xs text-ink/60">No badges yet. Keep going!</span>
          ) : (
            badges.map((badge) => (
              <span key={badge} className="rounded-full bg-love-100 px-3 py-1 text-xs text-love-700">
                {badge}
              </span>
            ))
          )}
        </div>
      </Card>
    </div>
  )
}
