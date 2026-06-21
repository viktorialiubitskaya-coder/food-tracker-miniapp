import { logWater } from '../api'
import { useQueryClient } from '@tanstack/react-query'
import { useI18n } from '../i18n'

const QUICK = [150, 200, 250, 330, 500]

export default function WaterBar({ ml, goal = 2000 }: { ml: number; goal?: number }) {
  const { t } = useI18n()
  const pct = Math.min(ml / goal * 100, 100)
  const qc = useQueryClient()

  const add = async (amount: number) => {
    await logWater(amount)
    qc.invalidateQueries({ queryKey: ['today'] })
  }

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm">
      <div className="flex items-center justify-between mb-2">
        <span className="font-semibold text-sm">{t.water}</span>
        <span className="text-sm text-gray-500">{Math.round(ml)} / {goal} {t.ml}</span>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-3 mb-3">
        <div
          className="h-3 rounded-full transition-all"
          style={{ width: `${pct}%`, background: '#3b82f6' }}
        />
      </div>
      <div className="flex gap-2 flex-wrap">
        {QUICK.map(v => (
          <button
            key={v}
            onClick={() => add(v)}
            className="text-xs px-2 py-1 rounded-lg bg-blue-50 text-blue-600 active:bg-blue-100"
          >
            +{v}{t.ml}
          </button>
        ))}
      </div>
    </div>
  )
}
