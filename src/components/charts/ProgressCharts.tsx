import { useMemo } from 'react'
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Bar, BarChart } from 'recharts'
import { useAppStore } from '../../store/useAppStore'
import { Card } from '../ui/Card'

const buildDays = (days: number) => {
  const result: string[] = []
  const today = new Date()
  for (let i = days - 1; i >= 0; i -= 1) {
    const date = new Date(today)
    date.setDate(today.getDate() - i)
    result.push(date.toISOString().slice(0, 10))
  }
  return result
}

export const ProgressCharts = () => {
  const sessions = useAppStore((state) => state.progress.sessions)

  const data = useMemo(() => {
    const days = buildDays(14)
    return days.map((date) => {
      const daySessions = sessions.filter((session) => session.date === date)
      const accuracy =
        daySessions.reduce((sum, session) => sum + session.accuracy, 0) /
        (daySessions.length || 1)
      const minutes = daySessions.reduce((sum, session) => sum + session.minutes, 0)
      return {
        date: date.slice(5),
        accuracy: Math.round(accuracy * 100),
        minutes,
      }
    })
  }, [sessions])

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <h3 className="text-sm font-semibold text-ink">Accuracy (last 14 days)</h3>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <XAxis dataKey="date" stroke="#c1121f" fontSize={10} />
              <YAxis fontSize={10} />
              <Tooltip />
              <Line type="monotone" dataKey="accuracy" stroke="#ff3f82" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>
      <Card>
        <h3 className="text-sm font-semibold text-ink">Minutes practiced</h3>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <XAxis dataKey="date" stroke="#c1121f" fontSize={10} />
              <YAxis fontSize={10} />
              <Tooltip />
              <Bar dataKey="minutes" fill="#ff6b9c" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  )
}
