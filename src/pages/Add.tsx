import { useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { searchFood, addEntry } from '../api'
import type { FoodResult } from '../api'
import { useI18n } from '../i18n'
import { Search, Plus, Check } from 'lucide-react'

const PORTIONS = [100, 150, 200, 300]

export default function Add() {
  const { t } = useI18n()
  const qc = useQueryClient()
  const [q, setQ] = useState('')
  const [selected, setSelected] = useState<FoodResult | null>(null)
  const [portion, setPortion] = useState(100)
  const [meal, setMeal] = useState('snack')
  const [added, setAdded] = useState(false)

  const MEALS = [
    { key: 'breakfast', label: t.breakfast },
    { key: 'lunch', label: t.lunch },
    { key: 'dinner', label: t.dinner },
    { key: 'snack', label: t.snack },
  ]

  const { data: results, isFetching } = useQuery({
    queryKey: ['search', q],
    queryFn: () => searchFood(q),
    enabled: q.length > 1,
    staleTime: 30_000,
  })

  const submit = async () => {
    if (!selected) return
    await addEntry({
      food_id: selected.id,
      food_name: selected.name,
      meal_type: meal,
      portion_g: portion,
      kcal_per_100g: selected.kcal,
      protein_per_100g: selected.protein,
      fat_per_100g: selected.fat,
      carbs_per_100g: selected.carbs,
    })
    qc.invalidateQueries({ queryKey: ['today'] })
    qc.invalidateQueries({ queryKey: ['week'] })
    setAdded(true)
    setTimeout(() => {
      setSelected(null)
      setQ('')
      setAdded(false)
    }, 1200)
  }

  const kcal = selected ? (selected.kcal * portion / 100).toFixed(0) : 0

  return (
    <div className="flex-1 overflow-y-auto pb-24 px-4 pt-4 space-y-4">
      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-3 top-3.5 text-gray-400" />
        <input
          value={q}
          onChange={e => { setQ(e.target.value); setSelected(null); setAdded(false) }}
          placeholder={t.searchPlaceholder}
          className="w-full pl-9 pr-4 py-3 rounded-2xl bg-white shadow-sm border-0 outline-none text-sm"
        />
      </div>

      {/* Results */}
      {q.length > 1 && !selected && (
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          {isFetching && (
            <div className="px-4 py-3 text-sm text-gray-400">{t.searching}</div>
          )}
          {results?.map((r, i) => (
            <button
              key={i}
              onClick={() => { setSelected(r); setPortion(r.serving_g || 100) }}
              className="w-full flex items-center px-4 py-3 border-b last:border-0 text-left active:bg-gray-50"
            >
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{r.name}</p>
                <p className="text-xs text-gray-400">
                  🔥{Math.round(r.kcal)} {t.pShort}{Math.round(r.protein)} {t.fShort}{Math.round(r.fat)} {t.cShort}{Math.round(r.carbs)} / 100{t.g}
                </p>
              </div>
              <Plus size={16} className="text-gray-300 ml-2 flex-shrink-0" />
            </button>
          ))}
          {!isFetching && results?.length === 0 && (
            <div className="px-4 py-3 text-sm text-gray-400">{t.nothingFound}</div>
          )}
        </div>
      )}

      {/* Selected food */}
      {selected && (
        <div className="bg-white rounded-2xl shadow-sm p-4 space-y-4">
          <div>
            <p className="font-semibold">{selected.name}</p>
            <p className="text-sm text-gray-400">
              🔥{kcal} {t.kcal} · {t.pShort}{(selected.protein * portion / 100).toFixed(1)}{t.g} · {t.fShort}{(selected.fat * portion / 100).toFixed(1)}{t.g} · {t.cShort}{(selected.carbs * portion / 100).toFixed(1)}{t.g}
            </p>
          </div>

          {/* Portion */}
          <div>
            <p className="text-xs text-gray-500 mb-2 font-medium">{t.portion}</p>
            <div className="flex gap-2 flex-wrap">
              {PORTIONS.map(p => (
                <button
                  key={p}
                  onClick={() => setPortion(p)}
                  className={`px-3 py-1.5 rounded-lg text-sm ${portion === p ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700'}`}
                >
                  {p}{t.g}
                </button>
              ))}
              <input
                type="number"
                value={portion}
                onChange={e => setPortion(Number(e.target.value))}
                className="w-16 px-2 py-1.5 rounded-lg bg-gray-100 text-sm text-center outline-none"
              />
            </div>
          </div>

          {/* Meal */}
          <div>
            <p className="text-xs text-gray-500 mb-2 font-medium">{t.meal}</p>
            <div className="grid grid-cols-2 gap-2">
              {MEALS.map(m => (
                <button
                  key={m.key}
                  onClick={() => setMeal(m.key)}
                  className={`py-2 rounded-xl text-sm ${meal === m.key ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700'}`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={submit}
            className={`w-full py-3 rounded-2xl font-semibold text-white flex items-center justify-center gap-2 transition-colors ${added ? 'bg-green-500' : 'bg-blue-500 active:bg-blue-600'}`}
          >
            {added ? <><Check size={18} /> {t.added}</> : <>{t.logBtn} {kcal} {t.kcal}</>}
          </button>
        </div>
      )}
    </div>
  )
}
