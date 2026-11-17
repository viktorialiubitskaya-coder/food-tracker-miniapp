// In-memory demo backend. No network, no Telegram — fully interactive in the browser.
import type { Lang } from './i18n'
import type { Entry, Profile } from './api'

let currentLang: Lang = 'it'
export function setMockLang(l: Lang) { currentLang = l }

export interface Food {
  id: number
  ru: string
  en: string
  it: string
  kcal: number
  protein: number
  fat: number
  carbs: number
  serving_g: number
}

// ~per 100g
export const FOODS: Food[] = [
  { id: 1, ru: 'Куриная грудка', en: 'Chicken breast', it: "Petto di pollo", kcal: 165, protein: 31, fat: 3.6, carbs: 0, serving_g: 150 },
  { id: 2, ru: 'Рис отварной', en: 'Boiled rice', it: "Riso bollito", kcal: 130, protein: 2.7, fat: 0.3, carbs: 28, serving_g: 200 },
  { id: 3, ru: 'Овсянка на воде', en: 'Oatmeal', it: "Fiocchi d'avena", kcal: 88, protein: 3, fat: 1.7, carbs: 15, serving_g: 250 },
  { id: 4, ru: 'Яйцо куриное', en: 'Egg', it: "Uovo", kcal: 155, protein: 13, fat: 11, carbs: 1.1, serving_g: 60 },
  { id: 5, ru: 'Творог 5%', en: 'Cottage cheese 5%', it: "Ricotta", kcal: 121, protein: 17, fat: 5, carbs: 1.8, serving_g: 150 },
  { id: 6, ru: 'Банан', en: 'Banana', it: "Banana", kcal: 96, protein: 1.5, fat: 0.2, carbs: 21, serving_g: 120 },
  { id: 7, ru: 'Яблоко', en: 'Apple', it: "Mela", kcal: 52, protein: 0.3, fat: 0.2, carbs: 14, serving_g: 150 },
  { id: 8, ru: 'Лосось запечённый', en: 'Baked salmon', it: "Salmone al forno", kcal: 208, protein: 20, fat: 13, carbs: 0, serving_g: 150 },
  { id: 9, ru: 'Греческий йогурт', en: 'Greek yogurt', it: "Yogurt greco", kcal: 59, protein: 10, fat: 0.4, carbs: 3.6, serving_g: 150 },
  { id: 10, ru: 'Гречка отварная', en: 'Buckwheat', it: "Grano saraceno", kcal: 110, protein: 4, fat: 1.1, carbs: 21, serving_g: 200 },
  { id: 11, ru: 'Авокадо', en: 'Avocado', it: "Avocado", kcal: 160, protein: 2, fat: 15, carbs: 9, serving_g: 100 },
  { id: 12, ru: 'Хлеб цельнозерновой', en: 'Whole grain bread', it: "Pane integrale", kcal: 247, protein: 13, fat: 3.4, carbs: 41, serving_g: 40 },
  { id: 13, ru: 'Говядина постная', en: 'Lean beef', it: "Manzo magro", kcal: 187, protein: 26, fat: 9, carbs: 0, serving_g: 150 },
  { id: 14, ru: 'Картофель отварной', en: 'Boiled potato', it: "Patate lesse", kcal: 87, protein: 2, fat: 0.1, carbs: 20, serving_g: 200 },
  { id: 15, ru: 'Брокколи', en: 'Broccoli', it: "Broccoli", kcal: 34, protein: 2.8, fat: 0.4, carbs: 7, serving_g: 150 },
  { id: 16, ru: 'Миндаль', en: 'Almonds', it: "Mandorle", kcal: 579, protein: 21, fat: 50, carbs: 22, serving_g: 30 },
  { id: 17, ru: 'Паста отварная', en: 'Pasta', it: "Pasta", kcal: 158, protein: 5.8, fat: 0.9, carbs: 31, serving_g: 200 },
  { id: 18, ru: 'Сыр чеддер', en: 'Cheddar cheese', it: "Parmigiano", kcal: 402, protein: 25, fat: 33, carbs: 1.3, serving_g: 40 },
  { id: 19, ru: 'Тунец консерв.', en: 'Canned tuna', it: "Tonno in scatola", kcal: 116, protein: 26, fat: 1, carbs: 0, serving_g: 100 },
  { id: 20, ru: 'Протеиновый коктейль', en: 'Protein shake', it: "Frullato proteico", kcal: 103, protein: 20, fat: 1.5, carbs: 3, serving_g: 300 },
  { id: 21, ru: 'Эспрессо', en: 'Espresso', it: "Espresso", kcal: 2, protein: 0.1, fat: 0, carbs: 0, serving_g: 30 },
  { id: 22, ru: 'Тёмный шоколад 70%', en: 'Dark chocolate 70%', it: "Cioccolato fondente 70%", kcal: 546, protein: 7.8, fat: 31, carbs: 46, serving_g: 25 },
  { id: 23, ru: 'Помидор', en: 'Tomato', it: "Pomodoro", kcal: 18, protein: 0.9, fat: 0.2, carbs: 3.9, serving_g: 100 },
  { id: 24, ru: 'Оливковое масло', en: 'Olive oil', it: "Olio d'oliva", kcal: 884, protein: 0, fat: 100, carbs: 0, serving_g: 10 },
]

export function foodName(f: Food) { return f[currentLang] }

// ---- mutable in-memory state ----
let entryId = 100
export interface StoredEntry {
  id: number
  foodId: number | null
  name_ru: string
  name_en: string
  name_it: string
  meal_type: string
  portion_g: number
  // per-100g macros
  kcal100: number
  protein100: number
  fat100: number
  carbs100: number
  logged_at: string
}

function mk(foodId: number, meal: string, portion: number): StoredEntry {
  const f = FOODS.find(x => x.id === foodId)!
  return {
    id: ++entryId, foodId, name_ru: f.ru, name_en: f.en, name_it: f.it, meal_type: meal, portion_g: portion,
    kcal100: f.kcal, protein100: f.protein, fat100: f.fat, carbs100: f.carbs,
    logged_at: new Date().toISOString(),
  }
}

export const todayEntries: StoredEntry[] = [
  mk(3, 'breakfast', 250),  // oatmeal
  mk(4, 'breakfast', 120),  // 2 eggs
  mk(6, 'breakfast', 120),  // banana
  mk(1, 'lunch', 150),      // chicken
  mk(2, 'lunch', 200),      // rice
  mk(15, 'lunch', 150),     // broccoli
  mk(9, 'snack', 150),      // greek yogurt
]

export let waterMl = 1250

export function entryToApi(e: StoredEntry): Entry {
  const k = e.portion_g / 100
  return {
    id: e.id,
    food_name: currentLang === 'en' ? e.name_en : currentLang === 'it' ? e.name_it : e.name_ru,
    meal_type: e.meal_type,
    portion_g: e.portion_g,
    kcal: e.kcal100 * k,
    protein: e.protein100 * k,
    fat: e.fat100 * k,
    carbs: e.carbs100 * k,
    logged_at: e.logged_at,
  }
}

export function addStoredEntry(body: any) {
  const portion = body.portion_g ?? 100
  todayEntries.push({
    id: ++entryId,
    foodId: body.food_id ?? null,
    name_ru: body.food_name,
    name_en: body.food_name,
    name_it: body.food_name,
    meal_type: body.meal_type ?? 'snack',
    portion_g: portion,
    kcal100: body.kcal_per_100g ?? 0,
    protein100: body.protein_per_100g ?? 0,
    fat100: body.fat_per_100g ?? 0,
    carbs100: body.carbs_per_100g ?? 0,
    logged_at: new Date().toISOString(),
  })
}

export function removeEntry(id: number) {
  const i = todayEntries.findIndex(e => e.id === id)
  if (i >= 0) todayEntries.splice(i, 1)
}

export function addWater(ml: number) { waterMl += ml }

export const profile: Profile = {
  tg_id: 0,
  name: 'Demo User',
  target_kcal: 2200,
  target_protein: 140,
  target_fat: 70,
  target_carbs: 240,
  weight_kg: 72,
  height_cm: 178,
  goal: 'maintain',
  timezone: 'Europe/Rome',
}

export function updateProfileState(body: any) {
  Object.assign(profile, body)
}

// Synthetic 7-day history (today computed live, past days seeded).
const PAST_KCAL = [1980, 2350, 2120, 1870, 2410, 2050]
const WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export function weekStats() {
  const days: any[] = []
  const now = new Date()
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now)
    d.setDate(now.getDate() - i)
    const date = d.toISOString().slice(0, 10)
    const weekday = WD[d.getDay()]
    if (i === 0) {
      // today = live totals from entries
      let kcal = 0, protein = 0, fat = 0, carbs = 0
      for (const e of todayEntries) {
        const k = e.portion_g / 100
        kcal += e.kcal100 * k; protein += e.protein100 * k; fat += e.fat100 * k; carbs += e.carbs100 * k
      }
      days.push({ date, weekday, kcal, protein, fat, carbs })
    } else {
      const kcal = PAST_KCAL[6 - i]
      days.push({
        date, weekday, kcal,
        protein: Math.round(kcal * 0.27 / 4),
        fat: Math.round(kcal * 0.28 / 9),
        carbs: Math.round(kcal * 0.45 / 4),
      })
    }
  }
  return { days }
}
