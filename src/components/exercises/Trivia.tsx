import { useState } from 'react'
import type { Exercise } from '../../store/types'
import { Button } from '../ui/Button'
import { cn } from '../../lib/utils'

type Props = {
  exercise: Exercise
  onAnswer: (correct: boolean, answer: string) => void
}

export const Trivia = ({ exercise, onAnswer }: Props) => {
  const [selected, setSelected] = useState<string | null>(null)
  const trivia = exercise.trivia
  if (!trivia) return null

  const handleSelect = (choice: string) => {
    if (selected) return
    setSelected(choice)
    onAnswer(choice === trivia.answer, choice)
  }

  return (
    <div className="space-y-3">
      <div className="rounded-xl bg-love-50 p-3 text-sm text-ink">{trivia.fact}</div>
      <p className="text-sm font-semibold text-ink">{trivia.question}</p>
      <div className="grid gap-2">
        {trivia.choices.map((choice) => {
          const isCorrect = selected && choice === trivia.answer
          const isWrong = selected === choice && selected !== trivia.answer
          return (
            <Button
              key={choice}
              size="sm"
              variant={isCorrect ? 'primary' : 'secondary'}
              className={cn(isWrong && 'border border-crimson text-crimson')}
              onClick={() => handleSelect(choice)}
            >
              {choice}
            </Button>
          )
        })}
      </div>
    </div>
  )
}
