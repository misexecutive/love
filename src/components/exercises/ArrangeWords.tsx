import { useMemo, useState } from 'react'
import type { Exercise } from '../../store/types'
import { Button } from '../ui/Button'

const shuffle = (words: string[]) => [...words].sort(() => Math.random() - 0.5)

type Props = {
  exercise: Exercise
  onAnswer: (correct: boolean, answer: string) => void
}

export const ArrangeWords = ({ exercise, onAnswer }: Props) => {
  const initial = useMemo(() => shuffle(exercise.words ?? []), [exercise.words])
  const [pool, setPool] = useState(initial)
  const [built, setBuilt] = useState<string[]>([])
  const [checked, setChecked] = useState(false)

  const handleAdd = (index: number) => {
    if (checked) return
    const word = pool[index]
    setPool((prev) => prev.filter((_, idx) => idx !== index))
    setBuilt((prev) => [...prev, word])
  }

  const handleReset = () => {
    setPool(initial)
    setBuilt([])
    setChecked(false)
  }

  const handleCheck = () => {
    if (checked) return
    const answer = built.join(' ')
    const correct = answer === exercise.answer
    setChecked(true)
    onAnswer(correct, answer)
  }

  return (
    <div className="space-y-4">
      <p className="text-sm font-semibold text-ink">{exercise.prompt}</p>
      <div className="min-h-[48px] rounded-xl border border-blush-200 bg-white/70 p-3">
        {built.length === 0 ? (
          <span className="text-xs text-ink/50">Tap words to build the sentence.</span>
        ) : (
          <div className="flex flex-wrap gap-2">
            {built.map((word, index) => (
              <span key={`${word}-${index}`} className="rounded-full bg-love-100 px-3 py-1 text-xs">
                {word}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {pool.map((word, index) => (
          <Button key={`${word}-${index}`} size="sm" variant="secondary" onClick={() => handleAdd(index)}>
            {word}
          </Button>
        ))}
      </div>
      <div className="flex gap-2">
        <Button size="sm" variant="ghost" onClick={handleReset}>
          Reset
        </Button>
        <Button size="sm" onClick={handleCheck}>
          Check
        </Button>
      </div>
    </div>
  )
}
