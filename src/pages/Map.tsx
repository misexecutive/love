import { StageMap } from '../components/StageMap'

export const MapPage = () => (
  <div className="space-y-4">
    <div>
      <h1 className="font-display text-2xl text-love-700">Stages Map</h1>
      <p className="text-sm text-ink/70">Unlock levels step by step.</p>
    </div>
    <StageMap />
  </div>
)
