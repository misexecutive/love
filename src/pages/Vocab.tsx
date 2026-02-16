import { useMemo, useState } from 'react'
import { vocab } from '../data/vocab'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { speakText } from '../lib/audio'
import { useAppStore } from '../store/useAppStore'

export const VocabPage = () => {
  const [query, setQuery] = useState('')
  const settings = useAppStore((state) => state.settings)
  const items = useMemo(() => {
    const lower = query.trim().toLowerCase()
    if (!lower) return vocab.slice(0, 80)
    return vocab.filter((item) => item.word.toLowerCase().includes(lower)).slice(0, 80)
  }, [query])

  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-display text-2xl text-love-700">Vocabulary</h1>
        <p className="text-sm text-ink/70">Learn 500+ daily-use words.</p>
      </div>
      <input
        className="w-full rounded-xl border border-blush-200 p-3 text-sm"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search a word..."
      />
      <div className="grid gap-3 md:grid-cols-2">
        {items.map((item) => (
          <Card key={item.id} className="space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-ink">{item.word}</p>
              <Button
                size="sm"
                variant="ghost"
                onClick={() =>
                  speakText(item.word, {
                    rate: settings.rate,
                    pitch: settings.pitch,
                    voiceName: settings.voiceName ?? undefined,
                  })
                }
              >
                Speak
              </Button>
            </div>
            <p className="text-sm text-ink/70">{item.meaningHi}</p>
            <p className="text-xs text-ink/50">{item.example}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}
