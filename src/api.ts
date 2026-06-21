// DEMO API — in-memory, no backend. Mirrors the real bot's /api surface.
import {
  FOODS, foodName, todayEntries, entryToApi, addStoredEntry, removeEntry,
  waterMl, addWater, weekStats, profile as profileState, updateProfileState,
} from './mockData'

export interface TodayData {
  entries: Entry[]
  totals: { kcal: number; protein: number; fat: number; carbs: number }
  water_ml: number
}

export interface Entry {
  id: number
  food_name: string
  meal_type: string
  portion_g: number
  kcal: number
  protein: number
  fat: number
  carbs: number
  logged_at: string
}

export interface Profile {
  tg_id: number
  name: string
  target_kcal: number
  target_protein: number
  target_fat: number
  target_carbs: number
  weight_kg: number | null
  height_cm: number | null
  goal: string | null
  timezone: string
}

export interface FoodResult {
  id: number | null
  name: string
  kcal: number
  protein: number
  fat: number
  carbs: number
  serving_g: number
  source: string
}

const delay = <T>(value: T, ms = 220): Promise<T> =>
  new Promise(res => setTimeout(() => res(value), ms))

export const getToday = (): Promise<TodayData> => {
  const entries = todayEntries.map(entryToApi)
  const totals = entries.reduce(
    (a, e) => ({ kcal: a.kcal + e.kcal, protein: a.protein + e.protein, fat: a.fat + e.fat, carbs: a.carbs + e.carbs }),
    { kcal: 0, protein: 0, fat: 0, carbs: 0 },
  )
  return delay({ entries, totals, water_ml: waterMl })
}

export const deleteEntry = (id: number) => { removeEntry(id); return delay({ ok: true }, 120) }

export const addEntry = (body: object) => { addStoredEntry(body); return delay({ ok: true }, 150) }

export const searchFood = (q: string): Promise<FoodResult[]> => {
  const query = q.trim().toLowerCase()
  const hits = FOODS
    .filter(f => f.ru.toLowerCase().includes(query) || f.en.toLowerCase().includes(query))
    .slice(0, 12)
    .map<FoodResult>(f => ({
      id: f.id, name: foodName(f), kcal: f.kcal, protein: f.protein, fat: f.fat, carbs: f.carbs,
      serving_g: f.serving_g, source: 'demo',
    }))
  return delay(hits, 300)
}

export const getWater = () => delay({ water_ml: waterMl })
export const logWater = (ml: number) => { addWater(ml); return delay({ ok: true }, 120) }
export const getWeekStats = () => delay(weekStats())
export const getProfile = (): Promise<Profile> => delay(profileState)
export const updateProfile = (body: object) => { updateProfileState(body); return delay({ ok: true }, 150) }
