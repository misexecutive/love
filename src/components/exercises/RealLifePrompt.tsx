import type { Exercise, Sentence } from '../../store/types'
import { Button } from '../ui/Button'

export const RealLifePrompt = ({
  exercise,
  sentence,
  onAnswer,
}: {
  exercise: Exercise
  sentence: Sentence
  onAnswer: (correct: boolean, answer: string) => void
}) => (
  <div className="space-y-3">
    <p className="text-sm font-semibold text-ink">{exercise.prompt}</p>
    <div className="rounded-xl bg-white/80 p-4 text-sm text-ink">{sentence.text}</div>
    <p className="text-xs text-ink/60">Try saying this today at home or in the market.</p>
    <Button size="sm" onClick={() => onAnswer(true, sentence.text)}>
      I will say it today
    </Button>
  </div>
)
