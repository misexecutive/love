import { useEffect, useState } from 'react'
import { useAppStore } from '../store/useAppStore'
import { useVoices } from '../lib/useVoices'
import { Card } from '../components/ui/Card'
import { SwitchRoot } from '../components/ui/Switch'

export const SettingsPage = () => {
  const settings = useAppStore((state) => state.settings)
  const setSettings = useAppStore((state) => state.setSettings)
  const voices = useVoices()
  const [selected, setSelected] = useState(settings.voiceName ?? '')

  useEffect(() => {
    if (!selected && voices.length > 0) {
      setSelected(voices[0].name)
      setSettings({ voiceName: voices[0].name })
    }
  }, [voices, selected, setSettings])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl text-love-700">Settings</h1>
        <p className="text-sm text-ink/70">Personalize your learning voice.</p>
      </div>
      <Card className="space-y-4">
        <div>
          <label className="text-sm font-semibold text-ink">Voice</label>
          <select
            className="mt-2 w-full rounded-xl border border-blush-200 p-3 text-sm"
            value={selected}
            onChange={(event) => {
              setSelected(event.target.value)
              setSettings({ voiceName: event.target.value })
            }}
          >
            {voices.map((voice) => (
              <option key={voice.name} value={voice.name}>
                {voice.name}
              </option>
            ))}
          </select>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <label className="text-sm font-semibold text-ink">Speech rate</label>
            <input
              type="range"
              min="0.6"
              max="1.4"
              step="0.1"
              value={settings.rate}
              onChange={(event) => setSettings({ rate: Number(event.target.value) })}
              className="mt-2 w-full"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-ink">Pitch</label>
            <input
              type="range"
              min="0.6"
              max="1.4"
              step="0.1"
              value={settings.pitch}
              onChange={(event) => setSettings({ pitch: Number(event.target.value) })}
              className="mt-2 w-full"
            />
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-ink">Slow mode by default</p>
            <p className="text-xs text-ink/60">Great for pronunciation practice.</p>
          </div>
          <SwitchRoot
            checked={settings.slowMode}
            onCheckedChange={(value) => setSettings({ slowMode: value })}
          />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-ink">Bright theme</p>
            <p className="text-xs text-ink/60">Stronger pink accents.</p>
          </div>
          <SwitchRoot
            checked={settings.theme === 'bright'}
            onCheckedChange={(value) => setSettings({ theme: value ? 'bright' : 'soft' })}
          />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-ink">Large text</p>
            <p className="text-xs text-ink/60">Improves readability.</p>
          </div>
          <SwitchRoot
            checked={settings.largeText}
            onCheckedChange={(value) => setSettings({ largeText: value })}
          />
        </div>
        <div>
          <p className="text-xs text-ink/60">
            Notifications: Local reminders only, no push notifications.
          </p>
        </div>
      </Card>
    </div>
  )
}
