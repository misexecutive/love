import { useMemo } from 'react'
import { TabsContent, TabsList, TabsRoot, TabsTrigger } from '../components/ui/Tabs'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { SentenceCard } from '../components/SentenceCard'
import { sentences } from '../data/sentences'
import { useAppStore } from '../store/useAppStore'

export const PracticePage = () => {
  const levels = useAppStore((state) => state.progress.levels)
  const mistakes = useMemo(
    () => Array.from(new Set(Object.values(levels).flatMap((level) => level.mistakes))),
    [levels],
  )
  const randomSentences = useMemo(() => sentences.slice(0, 3), [])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl text-love-700">Practice Hub</h1>
        <p className="text-sm text-ink/70">Focus on what you need most.</p>
      </div>
      <TabsRoot defaultValue="daily">
        <TabsList>
          <TabsTrigger value="daily">Daily Challenge</TabsTrigger>
          <TabsTrigger value="mistakes">Practice Mistakes</TabsTrigger>
        </TabsList>
        <TabsContent value="daily" className="mt-4 space-y-4">
          {randomSentences.map((sentence) => (
            <SentenceCard key={sentence.id} sentence={sentence} />
          ))}
          <Card className="text-center">
            <p className="text-sm text-ink/70">Say each sentence 3 times.</p>
            <Button size="sm" className="mt-3">
              Mark practice done
            </Button>
          </Card>
        </TabsContent>
        <TabsContent value="mistakes" className="mt-4 space-y-4">
          {mistakes.length === 0 ? (
            <Card>
              <p className="text-sm text-ink/70">No mistakes yet. Great work!</p>
            </Card>
          ) : (
            <Card>
              <p className="text-sm font-semibold text-ink">Your tricky spots</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {mistakes.map((mistake) => (
                  <span key={mistake} className="rounded-full bg-love-100 px-3 py-1 text-xs text-love-700">
                    {mistake}
                  </span>
                ))}
              </div>
            </Card>
          )}
        </TabsContent>
      </TabsRoot>
    </div>
  )
}
