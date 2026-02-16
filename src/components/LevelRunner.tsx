import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { stages } from '../data/stages'
import { sentences } from '../data/sentences'
import { vocab } from '../data/vocab'
import type { Exercise } from '../store/types'
import { useAppStore } from '../store/useAppStore'
import { ListenRepeat } from './exercises/ListenRepeat'
import { MCQ } from './exercises/MCQ'
import { ArrangeWords } from './exercises/ArrangeWords'
import { FillBlank } from './exercises/FillBlank'
import { VocabMatch } from './exercises/VocabMatch'
import { Trivia } from './exercises/Trivia'
import { RealLifePrompt } from './exercises/RealLifePrompt'
import { SentenceCard } from './SentenceCard'
import { Button } from './ui/Button'
import { Card } from './ui/Card'
import { ConfettiBurst } from './ConfettiBurst'

export const LevelRunner = ({ stageId, levelId }: { stageId: string; levelId: string }) => {
  const navigate = useNavigate()
  const completeLevel = useAppStore((state) => state.completeLevel)
  const [index, setIndex] = useState(0)
  const [results, setResults] = useState<boolean[]>([])
  const [mistakes, setMistakes] = useState<string[]>([])
  const [finished, setFinished] = useState(false)
  const [startedAt] = useState(Date.now())

  const level = useMemo(() => {
    const stage = stages.find((item) => item.id === stageId)
    return stage?.levels.find((item) => item.id === levelId)
  }, [stageId, levelId])

  const exercise = level?.exercises[index]
  const sentence = useMemo(() => {
    if (!exercise?.sentenceId) return null
    return sentences.find((item) => item.id === exercise.sentenceId) ?? null
  }, [exercise])

  if (!level || !exercise) {
    return (
      <Card>
        <p>Level not found.</p>
        <Button size="sm" onClick={() => navigate('/map')}>
          Back to map
        </Button>
      </Card>
    )
  }

  const handleAnswer = (correct: boolean, answer: string) => {
    if (results.length > index) return
    setResults((prev) => [...prev, correct])
    if (!correct) setMistakes((prev) => [...prev, answer])
    if (correct) toast.success('Nice!')
    else toast.error('Try again tomorrow!')
  }

  const handleNext = () => {
    if (results.length <= index) return
    if (index < level.exercises.length - 1) {
      setIndex((prev) => prev + 1)
      return
    }
    const accuracy = results.filter(Boolean).length / level.exercises.length
    const minutes = Math.max(1, Math.round((Date.now() - startedAt) / 60000))
    const passed = accuracy >= level.requiredAccuracy
    completeLevel({ levelId: level.id, accuracy, minutes, mistakes, passed })
    setFinished(true)
  }

  const renderExercise = (item: Exercise) => {
    switch (item.type) {
      case 'listen-repeat':
        return sentence ? (
          <ListenRepeat exercise={item} sentence={sentence} onAnswer={handleAnswer} />
        ) : null
      case 'mcq':
        return <MCQ exercise={item} onAnswer={handleAnswer} />
      case 'arrange':
        return <ArrangeWords exercise={item} onAnswer={handleAnswer} />
      case 'fill-blank':
        return <FillBlank exercise={item} onAnswer={handleAnswer} />
      case 'match':
        return <VocabMatch exercise={item} vocabList={vocab} onAnswer={handleAnswer} />
      case 'trivia':
        return <Trivia exercise={item} onAnswer={handleAnswer} />
      case 'real-life':
        return sentence ? (
          <RealLifePrompt exercise={item} sentence={sentence} onAnswer={handleAnswer} />
        ) : null
      default:
        return null
    }
  }

  if (finished) {
    const accuracy = results.filter(Boolean).length / level.exercises.length
    const passed = accuracy >= level.requiredAccuracy
    return (
      <div className="space-y-6">
        <ConfettiBurst active={passed} />
        <Card className="space-y-4 text-center">
          <h2 className="text-2xl font-semibold text-love-700">
            {passed ? 'Level cleared!' : 'Good try, keep practicing'}
          </h2>
          <p className="text-sm text-ink/70">Accuracy: {(accuracy * 100).toFixed(0)}%</p>
          <div className="flex justify-center gap-2">
            <Button size="sm" onClick={() => navigate('/map')}>
              Back to map
            </Button>
            <Button size="sm" variant="secondary" onClick={() => window.location.reload()}>
              Retry level
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-love-700">{level.title}</h2>
          <p className="text-xs text-ink/60">
            Exercise {index + 1} of {level.exercises.length}
          </p>
        </div>
        <div className="h-2 w-32 rounded-full bg-blush-200">
          <div
            className="h-2 rounded-full bg-love-500"
            style={{ width: `${((index + 1) / level.exercises.length) * 100}%` }}
          />
        </div>
      </div>
      {sentence && <SentenceCard sentence={sentence} />}
      <Card>{renderExercise(exercise)}</Card>
      <div className="flex justify-end">
        <Button size="sm" onClick={handleNext} disabled={results.length <= index}>
          Next
        </Button>
      </div>
    </div>
  )
}
