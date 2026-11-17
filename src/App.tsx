import { useState, useEffect } from 'react'
import { QueryClient, QueryClientProvider, useQuery, useQueryClient } from '@tanstack/react-query'
import WebApp from '@twa-dev/sdk'
import { getProfile } from './api'
import { setMockLang } from './mockData'
import { I18nProvider, useI18n } from './i18n'
import Today from './pages/Today'
import Add from './pages/Add'
import Stats from './pages/Stats'
import Profile from './pages/Profile'
import { UtensilsCrossed, Plus, BarChart2, User } from 'lucide-react'

try { WebApp.ready(); WebApp.expand() } catch { /* not inside Telegram — demo mode */ }

const qc = new QueryClient()

function LangToggle() {
  const { lang, setLang } = useI18n()
  const qcl = useQueryClient()
  // keep mock backend + cached entry names in sync with UI language
  useEffect(() => {
    setMockLang(lang)
    qcl.invalidateQueries({ queryKey: ['today'] })
    qcl.invalidateQueries({ queryKey: ['week'] })
    qcl.invalidateQueries({ queryKey: ['search'] })
  }, [lang, qcl])

  return (
    <div className="flex rounded-full bg-gray-100 p-0.5 text-xs font-semibold">
      {(['it', 'en', 'ru'] as const).map(l => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`px-2.5 py-1 rounded-full transition-colors ${lang === l ? 'bg-white text-blue-500 shadow-sm' : 'text-gray-400'}`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  )
}

function Inner() {
  const { t } = useI18n()
  const [tab, setTab] = useState('today')
  const { data: profile } = useQuery({ queryKey: ['profile'], queryFn: getProfile })

  const TABS = [
    { key: 'today', label: t.tabToday, Icon: UtensilsCrossed },
    { key: 'add', label: t.tabAdd, Icon: Plus },
    { key: 'stats', label: t.tabStats, Icon: BarChart2 },
    { key: 'profile', label: t.tabProfile, Icon: User },
  ]
  const HEAD: Record<string, string> = {
    today: t.hToday, add: t.hAdd, stats: t.hStats, profile: t.hProfile,
  }

  return (
    <div className="flex flex-col h-svh" style={{ background: 'var(--tg-theme-bg-color, #f5f5f5)' }}>
      <div className="px-4 pt-4 pb-2 flex items-center justify-between gap-2">
        <h1 className="text-lg font-bold m-0 flex items-center gap-2">
          {HEAD[tab]}
          <span className="text-[9px] font-bold tracking-wider text-blue-500 bg-blue-50 px-1.5 py-0.5 rounded">
            {t.demoBadge}
          </span>
        </h1>
        <LangToggle />
      </div>

      <div className="flex-1 overflow-hidden flex flex-col min-h-0">
        {tab === 'today' && <Today profile={profile} />}
        {tab === 'add' && <Add />}
        {tab === 'stats' && <Stats profile={profile} />}
        {tab === 'profile' && <Profile profile={profile} />}
      </div>

      <nav className="flex border-t bg-white" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
        {TABS.map(({ key, label, Icon }) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`flex-1 flex flex-col items-center py-2 gap-0.5 border-0 bg-transparent cursor-pointer transition-colors ${tab === key ? 'text-blue-500' : 'text-gray-400'}`}
          >
            <Icon size={22} />
            <span className="text-[10px]">{label}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}

export default function App() {
  return (
    <I18nProvider>
      <QueryClientProvider client={qc}>
        <Inner />
      </QueryClientProvider>
    </I18nProvider>
  )
}
