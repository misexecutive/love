import type { Exercise, Sentence } from '../../store/types'
import { getFallbackAudioSrc, playLocalAudio, speakText } from '../../lib/audio'
import { useAppStore } from '../../store/useAppStore'
import { Button } from '../ui/Button'

export const ListenRepeat = ({
  exercise,
  sentence,
  onAnswer,
}: {
  exercise: Exercise
  sentence: Sentence
  onAnswer: (correct: boolean, answer: string) => void
}) => {
  const settings = useAppStore((state) => state.settings)

  const handlePlay = async () => {
    const spoken = speakText(sentence.text, {
      rate: settings.rate,
      pitch: settings.pitch,
      voiceName: settings.voiceName ?? undefined,
      slow: settings.slowMode,
    })
    if (!spoken) {
      await playLocalAudio(getFallbackAudioSrc(sentence.id))
    }
  }

  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold text-ink">{exercise.prompt}</p>
      <div className="rounded-xl bg-white/80 p-3 text-sm text-ink">{sentence.text}</div>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant="secondary" onClick={handlePlay}>
          Play
        </Button>
        <Button size="sm" onClick={() => onAnswer(true, sentence.text)}>
          I said it
        </Button>
        <Button size="sm" variant="ghost" onClick={() => onAnswer(false, sentence.text)}>
          Need practice
        </Button>
      </div>
      <p className="text-xs text-ink/60">Self-check: focus on clarity and rhythm.</p>
    </div>
  )
}
