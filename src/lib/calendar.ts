export const CLUB_TIMEZONE = 'Europe/Madrid'

// Fecha civil local, incluso entre medianoche en Barcelona y medianoche UTC.
const calendar = new Intl.DateTimeFormat('sv-SE', {
  timeZone: CLUB_TIMEZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

export function madridDate(now = new Date()) {
  return calendar.format(now)
}
