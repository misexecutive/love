import { useMemo, useState } from 'react'
import type { Exercise, Vocab } from '../../store/types'
import { Button } from '../ui/Button'
import { cn } from '../../lib/utils'

type Props = {
  exercise: Exercise
  vocabList: Vocab[]
  onAnswer: (correct: boolean, answer: string) => void
}

export const VocabMatch = ({ exercise, vocabList, onAnswer }: Props) => {
  const pairs = useMemo(() => {
    const items = vocabList.filter((item) => exercise.vocabIds?.includes(item.id))
    return items
  }, [exercise.vocabIds, vocabList])

  const meanings = useMemo(() => pairs.map((item) => item.meaningHi).sort(() => Math.random() - 0.5), [pairs])
  const [selected, setSelected] = useState<string | null>(null)
  const [matches, setMatches] = useState<Record<string, string>>({})

  const handleSelectMeaning = (meaning: string) => {
    if (!selected) return
    setMatches((prev) => ({ ...prev, [selected]: meaning }))
    setSelected(null)
  }

  const handleCheck = () => {
    const correct = pairs.every((item) => matches[item.id] === item.meaningHi)
    onAnswer(correct, JSON.stringify(matches))
  }

  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold text-ink">{exercise.prompt}</p>
      <div className="grid gap-3 md:grid-cols-2">
        <div className="space-y-2">
          {pairs.map((item) => (
            <button
              key={item.id}
              className={cn(
                'w-full rounded-xl border border-blush-200 bg-white/80 px-3 py-2 text-left text-sm',
                selected === item.id && 'border-love-400 bg-love-100',
              )}
              onClick={() => setSelected(item.id)}
            >
              {item.word}
              <span className="block text-xs text-ink/50">{matches[item.id] ?? 'Choose meaning'}</span>
            </button>
          ))}
        </div>
        <div className="space-y-2">
          {meanings.map((meaning) => (
            <button
              key={meaning}
              className="w-full rounded-xl border border-blush-200 bg-white px-3 py-2 text-left text-sm"
              onClick={() => handleSelectMeaning(meaning)}
            >
              {meaning}
            </button>
          ))}
        </div>
      </div>
      <Button size="sm" onClick={handleCheck}>
        Check matches
      </Button>
    </div>
  )
}
