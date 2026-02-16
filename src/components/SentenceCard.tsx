import { useEffect, useMemo, useState } from 'react'
import type { Sentence } from '../store/types'
import { getFallbackAudioSrc, playLocalAudio, speakText } from '../lib/audio'
import { translateToHindi } from '../lib/translator'
import { useAppStore } from '../store/useAppStore'
import { Button } from './ui/Button'
import { Card } from './ui/Card'
import { DialogContent, DialogRoot, DialogTitle, DialogTrigger } from './ui/Dialog'

export const SentenceCard = ({ sentence }: { sentence: Sentence }) => {
  const settings = useAppStore((state) => state.settings)
  const overrides = useAppStore((state) => state.progress.translationOverrides)
  const setOverride = useAppStore((state) => state.setTranslationOverride)
  const [custom, setCustom] = useState('')

  const translation = useMemo(() => {
    const override = overrides[sentence.text.trim().toLowerCase()]
    if (override) return { text: override, quality: 'Exact' as const }
    if (sentence.hindiMeaning) return { text: sentence.hindiMeaning, quality: 'Exact' as const }
    return translateToHindi(sentence.text, overrides)
  }, [sentence, overrides])

  useEffect(() => {
    setCustom(translation.text)
  }, [translation.text])

  const handleSpeak = async (slow?: boolean) => {
    const spoken = speakText(sentence.text, {
      rate: settings.rate,
      pitch: settings.pitch,
      voiceName: settings.voiceName ?? undefined,
      slow: slow ?? settings.slowMode,
    })
    if (!spoken) {
      await playLocalAudio(getFallbackAudioSrc(sentence.id))
    }
  }

  return (
    <Card className="space-y-3">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-love-500">Sentence</p>
        <h3 className="text-lg font-semibold text-ink">{sentence.text}</h3>
        <p className="text-sm text-ink/70">{translation.text}</p>
        <p className="text-xs text-ink/50">Translation quality: {translation.quality}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant="secondary" onClick={() => handleSpeak(false)}>
          Speak
        </Button>
        <Button size="sm" variant="ghost" onClick={() => handleSpeak(true)}>
          Slow mode
        </Button>
        <DialogRoot>
          <DialogTrigger asChild>
            <Button size="sm" variant="ghost">
              Edit translation
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogTitle className="text-lg font-semibold text-love-700">
              Improve translation
            </DialogTitle>
            <p className="text-sm text-ink/70">English: {sentence.text}</p>
            <textarea
              className="mt-3 w-full rounded-xl border border-blush-200 p-3 text-sm"
              rows={3}
              placeholder="अपना हिंदी अनुवाद लिखें"
              value={custom}
              onChange={(event) => setCustom(event.target.value)}
            />
            <div className="mt-4 flex justify-end gap-2">
              <Button
                size="sm"
                variant="secondary"
                onClick={() => {
                  setOverride(sentence.text, custom)
                }}
              >
                Save
              </Button>
            </div>
          </DialogContent>
        </DialogRoot>
      </div>
      <div className="flex flex-wrap gap-2">
        {sentence.keywords.map((keyword) => (
          <span key={keyword} className="rounded-full bg-love-100 px-3 py-1 text-xs text-love-700">
            {keyword}
          </span>
        ))}
      </div>
    </Card>
  )
}
