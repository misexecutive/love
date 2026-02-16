import { useState } from 'react'
import type { Exercise } from '../../store/types'
import { Button } from '../ui/Button'

export const FillBlank = ({
  exercise,
  onAnswer,
}: {
  exercise: Exercise
  onAnswer: (correct: boolean, answer: string) => void
}) => {
  const [value, setValue] = useState('')
  const [checked, setChecked] = useState(false)

  const handleCheck = () => {
    if (checked) return
    const answer = value.trim()
    const correct = answer.toLowerCase() === exercise.answer?.toLowerCase()
    setChecked(true)
    onAnswer(correct, answer)
  }

  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold text-ink">Fill the blank</p>
      <p className="rounded-xl bg-white/80 p-3 text-sm text-ink">{exercise.prompt}</p>
      <input
        className="w-full rounded-xl border border-blush-200 p-3 text-sm"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Type the missing word"
      />
      <Button size="sm" onClick={handleCheck}>
        Check
      </Button>
    </div>
  )
}
