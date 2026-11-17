import { createContext, useContext, useState, type ReactNode } from 'react'

export type Lang = 'it' | 'en' | 'ru'

const DICT = {
  it: {
    tabToday: 'Oggi',
    tabAdd: 'Aggiungi',
    tabStats: 'Statistiche',
    tabProfile: 'Profilo',
    hToday: '🍽️ Oggi',
    hAdd: '➕ Aggiungi',
    hStats: '📊 Statistiche',
    hProfile: '⚙️ Profilo',
    loading: 'Caricamento...',

    breakfast: '🌅 Colazione',
    lunch: '☀️ Pranzo',
    dinner: '🌙 Cena',
    snack: '🍎 Spuntino',

    kcal: 'kcal',
    g: 'g',
    ml: 'ml',
    cm: 'cm',
    kg: 'kg',
    pShort: 'P',
    fShort: 'G',
    cShort: 'C',

    remaining: 'Restano',
    protein: 'Proteine',
    fat: 'Grassi',
    carbs: 'Carboidrati',
    calories: 'Calorie',

    emptyDay: 'Ancora niente. Aggiungi il primo piatto!',
    water: '💧 Acqua',

    searchPlaceholder: 'Cerca un alimento...',
    searching: 'Ricerca...',
    nothingFound: 'Nessun risultato',
    portion: 'Porzione',
    meal: 'Pasto',
    logBtn: 'Registra',
    added: 'Aggiunto!',

    weekKcal: 'Calorie · ultimi 7 giorni',
    legendToday: 'Oggi',
    legendOver: 'Oltre l\'obiettivo',
    weekAvg: 'Media settimanale',

    goals: 'Obiettivi nutrizionali',
    save: 'Salva',
    saved: 'Salvato',

    demoBadge: 'DEMO',
  },
  ru: {
    tabToday: 'Сегодня',
    tabAdd: 'Добавить',
    tabStats: 'Статистика',
    tabProfile: 'Профиль',
    hToday: '🍽️ Сегодня',
    hAdd: '➕ Добавить',
    hStats: '📊 Статистика',
    hProfile: '⚙️ Профиль',
    loading: 'Загрузка...',

    breakfast: '🌅 Завтрак',
    lunch: '☀️ Обед',
    dinner: '🌙 Ужин',
    snack: '🍎 Перекус',

    kcal: 'ккал',
    g: 'г',
    ml: 'мл',
    cm: 'см',
    kg: 'кг',
    pShort: 'Б',
    fShort: 'Ж',
    cShort: 'У',

    remaining: 'Осталось',
    protein: 'Белки',
    fat: 'Жиры',
    carbs: 'Углеводы',
    calories: 'Калории',

    emptyDay: 'Записей нет. Добавь первое блюдо!',
    water: '💧 Вода',

    searchPlaceholder: 'Поиск еды...',
    searching: 'Поиск...',
    nothingFound: 'Ничего не найдено',
    portion: 'Порция',
    meal: 'Приём пищи',
    logBtn: 'Записать',
    added: 'Добавлено!',

    weekKcal: 'Калории за 7 дней',
    legendToday: 'Сегодня',
    legendOver: 'Превышение',
    weekAvg: 'Среднее за неделю',

    goals: 'Цели питания',
    save: 'Сохранить',
    saved: 'Сохранено',

    demoBadge: 'DEMO',
  },
  en: {
    tabToday: 'Today',
    tabAdd: 'Add',
    tabStats: 'Stats',
    tabProfile: 'Profile',
    hToday: '🍽️ Today',
    hAdd: '➕ Add food',
    hStats: '📊 Stats',
    hProfile: '⚙️ Profile',
    loading: 'Loading...',

    breakfast: '🌅 Breakfast',
    lunch: '☀️ Lunch',
    dinner: '🌙 Dinner',
    snack: '🍎 Snack',

    kcal: 'kcal',
    g: 'g',
    ml: 'ml',
    cm: 'cm',
    kg: 'kg',
    pShort: 'P',
    fShort: 'F',
    cShort: 'C',

    remaining: 'Remaining',
    protein: 'Protein',
    fat: 'Fat',
    carbs: 'Carbs',
    calories: 'Calories',

    emptyDay: 'No entries yet. Add your first meal!',
    water: '💧 Water',

    searchPlaceholder: 'Search food...',
    searching: 'Searching...',
    nothingFound: 'Nothing found',
    portion: 'Portion',
    meal: 'Meal',
    logBtn: 'Log',
    added: 'Added!',

    weekKcal: 'Calories · last 7 days',
    legendToday: 'Today',
    legendOver: 'Over target',
    weekAvg: 'Weekly average',

    goals: 'Nutrition goals',
    save: 'Save',
    saved: 'Saved',

    demoBadge: 'DEMO',
  },
}

export type Dict = typeof DICT['ru']

const WEEKDAYS = {
  it: { Mon: 'Lun', Tue: 'Mar', Wed: 'Mer', Thu: 'Gio', Fri: 'Ven', Sat: 'Sab', Sun: 'Dom' },
  ru: { Mon: 'Пн', Tue: 'Вт', Wed: 'Ср', Thu: 'Чт', Fri: 'Пт', Sat: 'Сб', Sun: 'Вс' },
  en: { Mon: 'Mon', Tue: 'Tue', Wed: 'Wed', Thu: 'Thu', Fri: 'Fri', Sat: 'Sat', Sun: 'Sun' },
}

interface Ctx {
  lang: Lang
  setLang: (l: Lang) => void
  t: Dict
  weekday: (k: string) => string
}

const I18nContext = createContext<Ctx | null>(null)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('it')
  const value: Ctx = {
    lang,
    setLang,
    t: DICT[lang],
    weekday: (k) => (WEEKDAYS[lang] as Record<string, string>)[k] ?? k,
  }
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider')
  return ctx
}
