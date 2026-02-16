import { ExportImportPanel } from '../components/ExportImportPanel'

export const BackupPage = () => (
  <div className="space-y-4">
    <div>
      <h1 className="font-display text-2xl text-love-700">Backup</h1>
      <p className="text-sm text-ink/70">Export or import your learning data.</p>
    </div>
    <ExportImportPanel />
  </div>
)
