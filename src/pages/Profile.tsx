import { useState } from 'react'
import { updateProfile } from '../api'
import { useQueryClient } from '@tanstack/react-query'
import { useI18n } from '../i18n'
import { Check } from 'lucide-react'

export default function Profile({ profile }: { profile: any }) {
  const { t } = useI18n()
  const qc = useQueryClient()
  const [kcal, setKcal] = useState(profile?.target_kcal ?? 2000)
  const [protein, setProtein] = useState(profile?.target_protein ?? 120)
  const [fat, setFat] = useState(profile?.target_fat ?? 65)
  const [carbs, setCarbs] = useState(profile?.target_carbs ?? 250)
  const [saved, setSaved] = useState(false)

  const save = async () => {
    await updateProfile({ target_kcal: kcal, target_protein: protein, target_fat: fat, target_carbs: carbs })
    qc.invalidateQueries({ queryKey: ['profile'] })
    qc.invalidateQueries({ queryKey: ['today'] })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  if (!profile) return null

  return (
    <div className="flex-1 overflow-y-auto pb-24 px-4 pt-4 space-y-4">
      <div className="bg-white rounded-2xl shadow-sm p-4">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-xl">
            {profile.name?.[0] ?? '?'}
          </div>
          <div>
            <p className="font-semibold">{profile.name}</p>
            <p className="text-sm text-gray-400">
              {profile.weight_kg ? `${profile.weight_kg} ${t.kg}` : ''}
              {profile.height_cm ? ` · ${profile.height_cm} ${t.cm}` : ''}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-4 space-y-4">
        <p className="font-semibold text-sm">{t.goals}</p>

        {[
          { label: t.calories, value: kcal, set: setKcal, unit: t.kcal, min: 1000, max: 5000 },
          { label: t.protein, value: protein, set: setProtein, unit: t.g, min: 30, max: 300 },
          { label: t.fat, value: fat, set: setFat, unit: t.g, min: 20, max: 200 },
          { label: t.carbs, value: carbs, set: setCarbs, unit: t.g, min: 50, max: 600 },
        ].map(({ label, value, set, unit, min, max }) => (
          <div key={label}>
            <div className="flex justify-between mb-1">
              <span className="text-sm text-gray-600">{label}</span>
              <span className="text-sm font-medium">{value} {unit}</span>
            </div>
            <input
              type="range" min={min} max={max} value={value}
              onChange={e => set(Number(e.target.value))}
              className="w-full accent-blue-500"
            />
          </div>
        ))}

        <button
          onClick={save}
          className={`w-full py-3 rounded-2xl font-semibold text-white flex items-center justify-center gap-2 transition-colors ${saved ? 'bg-green-500' : 'bg-blue-500 active:bg-blue-600'}`}
        >
          {saved ? <><Check size={18} /> {t.saved}</> : t.save}
        </button>
      </div>
    </div>
  )
}
