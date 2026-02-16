import { stages } from '../data/stages'
import { LevelTile } from './LevelTile'

export const StageMap = () => {
  return (
    <div className="space-y-8">
      {stages.map((stage) => (
        <section key={stage.id} className="space-y-4">
          <div>
            <h2 className="font-display text-xl text-love-700">{stage.title}</h2>
            <p className="text-sm text-ink/70">{stage.description}</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {stage.levels.map((level) => (
              <LevelTile key={level.id} stage={stage} level={level} />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
