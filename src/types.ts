export interface Choice {
  text: string
  consequence: string
  stats?: Partial<DayStats>
}

export interface HourEntry {
  hour: number // 5-23
  title: string
  description: string
  choices?: [Choice, Choice]
  reflectivePrompt?: string
}

export interface DayStats {
  workHours: number
  caregivingHours: number
  selfCareMinutes: number
  commutingMinutes: number
  sleepHours: number
}

export interface Persona {
  id: string
  role: string
  name: string
  age: number
  location: string
  tagline: string
  intro: string
  baseStats: DayStats
  hours: HourEntry[]
  endOfDayReflection: string
}
