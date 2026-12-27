export const MARATHON_KM = 42.195
export const DISTANCES = { '5K': 5, '10K': 10, '21K': MARATHON_KM / 2 }
export type Distance = keyof typeof DISTANCES
export const CHECKPOINTS = [
  5,
  10,
  15,
  20,
  DISTANCES['21K'],
  25,
  30,
  35,
  40,
  MARATHON_KM,
]

export function readTime(hours: string, minutes: string, seconds: string) {
  if (![hours, minutes, seconds].every((part) => /^\d{1,2}$/.test(part)))
    return null
  if (+minutes >= 60 || +seconds >= 60) return null
  return +hours * 3600 + +minutes * 60 + +seconds || null
}

const pad = (n: number) => String(n).padStart(2, '0')

export function clock(seconds: number, pace = false) {
  const total = Math.round(seconds)
  const minutes = Math.floor(total / 60)
  const prefix = pace
    ? minutes
    : `${Math.floor(minutes / 60)}:${pad(minutes % 60)}`
  return `${prefix}:${pad(total % 60)}`
}

// Riegel: calculamos los parciales antes de redondear para no acumular error.
export function predict(distance: Distance, seconds: number, extraMinutes = 0) {
  const equivalent = seconds * (MARATHON_KM / DISTANCES[distance]) ** 1.06
  const finish = equivalent + extraMinutes * 60
  const pace = finish / MARATHON_KM
  return {
    finishSeconds: Math.round(finish),
    pace: clock(pace, true),
    finish: clock(finish),
    splits: CHECKPOINTS.map((km) => clock(km * pace)),
  }
}
