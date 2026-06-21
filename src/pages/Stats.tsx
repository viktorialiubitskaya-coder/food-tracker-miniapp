import { useQuery } from '@tanstack/react-query'
import { getWeekStats } from '../api'
import { useI18n } from '../i18n'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'

export default function Stats({ profile }: { profile: any }) {
  const { t, weekday } = useI18n()
  const { data, isLoading } = useQuery({ queryKey: ['week'], queryFn: getWeekStats })
  const targetKcal = profile?.target_kcal ?? 2000

  if (isLoading) return (
    <div className="flex-1 flex items-center justify-center text-gray-400">{t.loading}</div>
  )

  const days = data?.days ?? []
  const today = new Date().toISOString().slice(0, 10)

  return (
    <div className="flex-1 overflow-y-auto pb-24 px-4 pt-4 space-y-4">
      <div className="bg-white rounded-2xl shadow-sm p-4">
        <p className="font-semibold text-sm mb-3">{t.weekKcal}</p>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={days} barSize={28}>
            <XAxis
              dataKey="weekday"
              tickFormatter={d => weekday(d)}
              tick={{ fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis hide domain={[0, Math.max(targetKcal * 1.2, 100)]} />
            <Tooltip
              formatter={(v: any) => [`${Math.round(Number(v))} ${t.kcal}`, '']}
              labelFormatter={(_: any, p: any) => p?.[0]?.payload?.date ?? ''}
            />
            <Bar dataKey="kcal" radius={[6, 6, 0, 0]}>
              {days.map((d: any) => (
                <Cell
                  key={d.date}
                  fill={d.date === today ? '#3b82f6' : d.kcal > targetKcal ? '#ef4444' : '#93c5fd'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        <div className="mt-2 flex items-center gap-3 text-xs text-gray-400">
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-blue-400 inline-block"/> {t.legendToday}</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-red-400 inline-block"/> {t.legendOver}</span>
        </div>
      </div>

      {/* Avg */}
      <div className="bg-white rounded-2xl shadow-sm p-4">
        <p className="font-semibold text-sm mb-3">{t.weekAvg}</p>
        {(['kcal', 'protein', 'fat', 'carbs'] as const).map(key => {
          const vals = days.filter((d: any) => d[key] > 0).map((d: any) => d[key])
          const avg = vals.length ? vals.reduce((a: number, b: number) => a + b, 0) / vals.length : 0
          const labels = { kcal: t.calories, protein: t.protein, fat: t.fat, carbs: t.carbs }
          const units = { kcal: t.kcal, protein: t.g, fat: t.g, carbs: t.g }
          return (
            <div key={key} className="flex justify-between py-2 border-b last:border-0">
              <span className="text-sm text-gray-600">{labels[key]}</span>
              <span className="text-sm font-medium">{Math.round(avg)} {units[key]}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
