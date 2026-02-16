import { useState } from 'react'
import type { Exercise } from '../../store/types'
import { Button } from '../ui/Button'
import { cn } from '../../lib/utils'

type Props = {
  exercise: Exercise
  onAnswer: (correct: boolean, answer: string) => void
}

export const MCQ = ({ exercise, onAnswer }: Props) => {
  const [selected, setSelected] = useState<string | null>(null)

  const handleSelect = (choice: string) => {
    if (selected) return
    setSelected(choice)
    onAnswer(choice === exercise.answer, choice)
  }

  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold text-ink">{exercise.prompt}</p>
      <div className="grid gap-2">
        {exercise.choices?.map((choice) => {
          const isCorrect = selected && choice === exercise.answer
          const isWrong = selected === choice && selected !== exercise.answer
          return (
            <Button
              key={choice}
              variant={isCorrect ? 'primary' : 'secondary'}
              size="sm"
              className={cn(
                'justify-start text-left',
                isWrong && 'border border-crimson text-crimson',
              )}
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
