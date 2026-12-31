export const PHONE = '07983 588334'
export const TEL = 'tel:+447983588334'
export const EMAIL = 'info@playwrights.uk'
export const MAP =
  'https://www.google.com/maps/search/?api=1&query=Playwrights+Cafe+Coventry+Canal+Basin+CV1+4LY'
export const FACEBOOK = 'https://www.facebook.com/playwrightscafe'
export const INSTAGRAM = 'https://instagram.com/playwrightscafe'

export const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

// Minutes from midnight, indexed by day (0 = Sunday). null = closed.
const day = [510, 900]
export const HOURS = [day, null, day, day, day, day, [510, 960]]

export function clock(mins) {
  const h = Math.floor(mins / 60)
  const m = mins % 60
  return `${h % 12 || 12}${m ? `:${String(m).padStart(2, '0')}` : ''}${h < 12 ? 'am' : 'pm'}`
}

// Always Coventry's time, wherever the visitor is.
export function londonNow(date = new Date()) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/London',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
      .formatToParts(date)
      .map(({ type, value }) => [type, value]),
  )
  const iso = `${p.year}-${p.month}-${p.day}`
  return { iso, day: dayOf(iso), mins: Number(p.hour) * 60 + Number(p.minute) }
}

export const dayOf = (iso) => new Date(`${iso}T12:00:00Z`).getUTCDay()

export function addDays(iso, n) {
  const d = new Date(`${iso}T12:00:00Z`)
  d.setUTCDate(d.getUTCDate() + n)
  return d.toISOString().slice(0, 10)
}

export function openStatus({ day: today, mins }) {
  const hours = HOURS[today]
  if (hours && mins >= hours[0] && mins < hours[1]) {
    return { open: true, text: `Open now, until ${clock(hours[1])}` }
  }
  if (hours && mins < hours[0]) return { open: false, text: `Opens today at ${clock(hours[0])}` }
  let n = 1
  while (!HOURS[(today + n) % 7]) n++
  const next = (today + n) % 7
  return {
    open: false,
    text: `Closed now. Opens ${n === 1 ? 'tomorrow' : DAYS[next]} at ${clock(HOURS[next][0])}`,
  }
}

// Half-hour slots, the last one an hour before closing.
export function slotsFor(iso, now) {
  const hours = iso && HOURS[dayOf(iso)]
  if (!hours) return []
  const out = []
  for (let t = hours[0]; t <= hours[1] - 60; t += 30) {
    if (iso !== now.iso || t > now.mins + 30) out.push(t)
  }
  return out
}
