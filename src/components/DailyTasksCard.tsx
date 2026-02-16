import { getDailyTasks } from '../lib/dailyTasks'
import { useAppStore } from '../store/useAppStore'
import { Button } from './ui/Button'
import { Card } from './ui/Card'
import { speakText } from '../lib/audio'

export const DailyTasksCard = () => {
  const settings = useAppStore((state) => state.settings)
  const dailyCompletion = useAppStore((state) => state.progress.dailyCompletion)
  const markDailyComplete = useAppStore((state) => state.markDailyComplete)
  const daily = getDailyTasks()
  const done = dailyCompletion[daily.dateKey]

  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-love-500">Daily Tasks</p>
          <h3 className="text-lg font-semibold text-ink">{daily.dateKey}</h3>
        </div>
        <span className="rounded-full bg-love-100 px-3 py-1 text-xs font-semibold text-love-700">
          {done ? 'Completed' : 'Ready'}
        </span>
      </div>
      <div className="space-y-2">
        <p className="text-sm font-semibold text-ink">3 sentences</p>
        {daily.sentences.map((sentence) => (
          <div key={sentence.id} className="flex items-center justify-between rounded-xl bg-white/80 p-3">
            <span className="text-sm text-ink">{sentence.text}</span>
            <Button
              size="sm"
              variant="ghost"
              onClick={() =>
                speakText(sentence.text, {
                  rate: settings.rate,
                  pitch: settings.pitch,
                  voiceName: settings.voiceName ?? undefined,
                })
              }
            >
              Speak
            </Button>
          </div>
        ))}
      </div>
      <div className="space-y-2">
        <p className="text-sm font-semibold text-ink">5 vocab flashcards</p>
        <div className="flex flex-wrap gap-2">
          {daily.vocab.map((item) => (
            <span key={item.id} className="rounded-full bg-blush-100 px-3 py-1 text-xs text-love-700">
              {item.word}
            </span>
          ))}
        </div>
      </div>
      <div className="space-y-2">
        <p className="text-sm font-semibold text-ink">Mini quiz</p>
        <div className="rounded-xl bg-white/80 p-3 text-sm text-ink">{daily.quiz.question}</div>
      </div>
      <Button size="sm" onClick={() => markDailyComplete(daily.dateKey)} disabled={done}>
        {done ? 'Done' : 'Mark as done'}
      </Button>
    </Card>
  )
}
