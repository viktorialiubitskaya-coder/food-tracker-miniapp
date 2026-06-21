import { useQuery, useQueryClient } from '@tanstack/react-query'
import { getToday, deleteEntry } from '../api'
import type { Entry } from '../api'
import { useI18n } from '../i18n'
import MacroRing from '../components/MacroRing'
import WaterBar from '../components/WaterBar'
import { Trash2 } from 'lucide-react'

export default function Today({ profile }: { profile: any }) {
  const { t } = useI18n()
  const qc = useQueryClient()
  const { data, isLoading } = useQuery({ queryKey: ['today'], queryFn: getToday })

  const MEAL_LABEL: Record<string, string> = {
    breakfast: t.breakfast, lunch: t.lunch, dinner: t.dinner, snack: t.snack,
  }

  if (isLoading) return (
    <div className="flex-1 flex items-center justify-center text-gray-400">{t.loading}</div>
  )

  const { totals, entries, water_ml } = data!
  const pr = profile ?? {}
  const targetKcal = pr.target_kcal ?? 2000

  const byMeal: Record<string, Entry[]> = {}
  entries.forEach(e => {
    if (!byMeal[e.meal_type]) byMeal[e.meal_type] = []
    byMeal[e.meal_type].push(e)
  })

  const remaining = Math.max(0, targetKcal - totals.kcal)

  const del = async (id: number) => {
    await deleteEntry(id)
    qc.invalidateQueries({ queryKey: ['today'] })
    qc.invalidateQueries({ queryKey: ['week'] })
  }

  return (
    <div className="flex-1 overflow-y-auto pb-24 px-4 pt-4 space-y-4">
      {/* Kcal card */}
      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <div className="flex items-baseline justify-between mb-1">
          <span className="text-2xl font-bold">{Math.round(totals.kcal)}</span>
          <span className="text-gray-400 text-sm">/ {targetKcal} {t.kcal}</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-2 mb-3">
          <div
            className="h-2 rounded-full transition-all"
            style={{
              width: `${Math.min(totals.kcal / targetKcal * 100, 100)}%`,
              background: totals.kcal > targetKcal ? '#ef4444' : '#22c55e'
            }}
          />
        </div>
        <p className="text-xs text-gray-400">{t.remaining}: {Math.round(remaining)} {t.kcal}</p>
      </div>

      {/* Macro rings */}
      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <div className="flex justify-around">
          <MacroRing label={t.protein} value={totals.protein} target={pr.target_protein ?? 120} color="#3b82f6" unit={t.g} />
          <MacroRing label={t.fat} value={totals.fat} target={pr.target_fat ?? 65} color="#f59e0b" unit={t.g} />
          <MacroRing label={t.carbs} value={totals.carbs} target={pr.target_carbs ?? 250} color="#ec4899" unit={t.g} />
        </div>
      </div>

      {/* Water */}
      <WaterBar ml={water_ml} />

      {/* Meals */}
      {entries.length === 0 ? (
        <div className="text-center text-gray-400 py-8">
          <p className="text-4xl mb-2">🍽️</p>
          <p>{t.emptyDay}</p>
        </div>
      ) : (
        Object.entries(MEAL_LABEL).map(([key, label]) => {
          const meal = byMeal[key]
          if (!meal?.length) return null
          return (
            <div key={key} className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="px-4 py-2 bg-gray-50 border-b">
                <span className="font-semibold text-sm">{label}</span>
                <span className="text-xs text-gray-400 ml-2">
                  {Math.round(meal.reduce((s, e) => s + e.kcal, 0))} {t.kcal}
                </span>
              </div>
              {meal.map(entry => (
                <div key={entry.id} className="flex items-center px-4 py-3 border-b last:border-0">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{entry.food_name}</p>
                    <p className="text-xs text-gray-400">
                      {Math.round(entry.portion_g)}{t.g} · {Math.round(entry.kcal)} {t.kcal} ·
                      {' '}{t.pShort}{entry.protein.toFixed(0)} {t.fShort}{entry.fat.toFixed(0)} {t.cShort}{entry.carbs.toFixed(0)}
                    </p>
                  </div>
                  <button
                    onClick={() => del(entry.id)}
                    className="ml-2 p-2 text-gray-300 active:text-red-400"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          )
        })
      )}
    </div>
  )
}
