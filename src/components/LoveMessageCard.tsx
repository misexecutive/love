import { useMemo } from 'react'
import { loveMessages } from '../data/loveMessages'
import { speakText } from '../lib/audio'
import { Button } from './ui/Button'
import { Card } from './ui/Card'
import { useAppStore } from '../store/useAppStore'

export const LoveMessageCard = () => {
  const settings = useAppStore((state) => state.settings)
  const message = useMemo(() => {
    const index = Math.floor(Math.random() * loveMessages.length)
    return loveMessages[index]
  }, [])

  return (
    <Card className="space-y-3 border-love-200 bg-white">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-love-500">Love Message</p>
          <h2 className="font-display text-lg text-love-700">From Kuldeep Sharma</h2>
        </div>
        <span className="rounded-full bg-love-100 px-3 py-1 text-xs font-semibold text-love-700">
          Fresh today
        </span>
      </div>
      <div className="space-y-2">
        <p className="text-base font-semibold text-ink">{message.english}</p>
        <p className="text-sm text-ink/70">{message.hindi}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          variant="secondary"
          onClick={() =>
            speakText(message.english, {
              rate: settings.rate,
              pitch: settings.pitch,
              voiceName: settings.voiceName ?? undefined,
              slow: settings.slowMode,
            })
          }
        >
          Speak it
        </Button>
        <Button size="sm" variant="ghost" onClick={() => navigator.clipboard.writeText(message.english)}>
          Copy
        </Button>
      </div>
    </Card>
  )
}
