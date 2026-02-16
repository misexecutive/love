import { useRef, useState } from 'react'
import toast from 'react-hot-toast'
import { Button } from './ui/Button'
import { Card } from './ui/Card'
import { useAppStore } from '../store/useAppStore'
import { validateState, migrateState } from '../lib/storage'
import { DialogContent, DialogRoot, DialogTitle, DialogTrigger } from './ui/Dialog'

export const ExportImportPanel = () => {
  const inputRef = useRef<HTMLInputElement | null>(null)
  const state = useAppStore((app) => app)
  const importState = useAppStore((app) => app.importState)
  const reset = useAppStore((app) => app.resetProgress)
  const [loading, setLoading] = useState(false)

  const handleExport = () => {
    const { setSettings, completeLevel, addSession, markDailyComplete, setTranslationOverride, resetProgress, importState, ...payload } =
      state
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `lovelearn-backup-${new Date().toISOString().slice(0, 10)}.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  const handleImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return
    setLoading(true)
    try {
      const text = await file.text()
      const parsed = JSON.parse(text)
      if (!validateState(parsed)) {
        toast.error('Invalid backup file')
        return
      }
      importState(migrateState(parsed))
      toast.success('Progress restored')
    } catch {
      toast.error('Could not read backup file')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="space-y-4">
      <h2 className="text-lg font-semibold text-love-700">Backup & Restore</h2>
      <p className="text-sm text-ink/70">
        Export your progress to a JSON file and import it later on any device.
      </p>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={handleExport}>
          Export JSON
        </Button>
        <Button size="sm" variant="secondary" onClick={() => inputRef.current?.click()}>
          Import JSON
        </Button>
        <input
          ref={inputRef}
          type="file"
          accept="application/json"
          className="hidden"
          onChange={handleImport}
        />
      </div>
      {loading && <p className="text-xs text-ink/60">Importing...</p>}
      <DialogRoot>
        <DialogTrigger asChild>
          <Button size="sm" variant="ghost" className="text-crimson">
            Reset Progress
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogTitle className="text-lg font-semibold text-love-700">Reset all progress?</DialogTitle>
          <p className="text-sm text-ink/70">This will clear levels, streaks, and sessions.</p>
          <div className="mt-4 flex justify-end gap-2">
            <Button size="sm" variant="secondary" onClick={() => reset()}>
              Yes, reset
            </Button>
          </div>
        </DialogContent>
      </DialogRoot>
    </Card>
  )
}
