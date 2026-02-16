import { useEffect } from 'react'
import { HashRouter, Route, Routes } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AppShell } from '../components/AppShell'
import { HomePage } from '../pages/Home'
import { MapPage } from '../pages/Map'
import { LevelPage } from '../pages/Level'
import { PracticePage } from '../pages/Practice'
import { VocabPage } from '../pages/Vocab'
import { ProgressPage } from '../pages/Progress'
import { SettingsPage } from '../pages/Settings'
import { BackupPage } from '../pages/Backup'
import { useAppStore } from '../store/useAppStore'

export const App = () => {
  const settings = useAppStore((state) => state.settings)

  useEffect(() => {
    document.body.classList.toggle('theme-bright', settings.theme === 'bright')
    document.body.classList.toggle('large-text', settings.largeText)
  }, [settings.theme, settings.largeText])

  return (
    <HashRouter>
      <Toaster position="top-center" />
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/level/:stageId/:levelId" element={<LevelPage />} />
          <Route path="/practice" element={<PracticePage />} />
          <Route path="/vocab" element={<VocabPage />} />
          <Route path="/progress" element={<ProgressPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/backup" element={<BackupPage />} />
          <Route path="*" element={<HomePage />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
