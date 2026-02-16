import { NavLink, Outlet } from 'react-router-dom'
import { cn } from '../lib/utils'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/map', label: 'Stages' },
  { to: '/practice', label: 'Practice' },
  { to: '/vocab', label: 'Vocab' },
  { to: '/progress', label: 'Progress' },
  { to: '/settings', label: 'Settings' },
  { to: '/backup', label: 'Backup' },
]

export const AppShell = () => {
  return (
    <div className="min-h-screen bg-romance">
      <div className="mx-auto flex min-h-screen max-w-6xl">
        <aside className="hidden w-64 flex-col border-r border-blush-200 bg-white/80 px-6 py-8 md:flex">
          <div className="mb-8">
            <h1 className="font-display text-2xl text-love-700">LoveLearn English</h1>
            <p className="text-sm text-ink/70">Offline speaking game</p>
          </div>
          <nav className="flex flex-1 flex-col gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'rounded-xl px-4 py-2 text-sm font-medium transition',
                    isActive
                      ? 'bg-love-100 text-love-700 shadow-card'
                      : 'text-ink/70 hover:bg-blush-100',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="rounded-2xl bg-love-50 p-4 text-sm text-love-700">
            <p className="font-semibold">Tip</p>
            <p>Practice 10 minutes daily for a happy streak.</p>
          </div>
        </aside>
        <main className="flex-1 px-4 pb-24 pt-6 md:px-10 md:pb-10">
          <Outlet />
        </main>
      </div>
      <nav className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around border-t border-blush-200 bg-white/95 px-3 py-2 backdrop-blur md:hidden">
        {navItems.slice(0, 5).map((item) => (
          <NavLink key={item.to} to={item.to} end={item.to === '/'}>
            {({ isActive }) => (
              <div
                className={cn(
                  'flex flex-col items-center gap-1 rounded-xl px-2 py-1 text-[11px] font-semibold',
                  isActive ? 'text-love-700' : 'text-ink/60',
                )}
              >
                <span className={cn('h-2 w-2 rounded-full', isActive ? 'bg-love-500' : 'bg-blush-200')} />
                {item.label}
              </div>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
