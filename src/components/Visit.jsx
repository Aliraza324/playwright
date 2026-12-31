import { useState } from 'react'
import { addDays, clock, DAYS, dayOf, EMAIL, HOURS, londonNow, MAP, PHONE, slotsFor, TEL } from '../data/cafe.js'
import { Button, Photo, RiseLines } from './ui.jsx'

const WEEK = [1, 2, 3, 4, 5, 6, 0]

function firstDate(now) {
  let iso = now.iso
  while (!slotsFor(iso, now).length) iso = addDays(iso, 1)
  return iso
}

const longDate = (iso) =>
  new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(
    new Date(`${iso}T12:00:00Z`),
  )

function Booking({ now }) {
  const [date, setDate] = useState(() => firstDate(now))
  const [time, setTime] = useState('')
  const [guests, setGuests] = useState(2)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [sent, setSent] = useState(false)

  const slots = slotsFor(date, now)
  const slot = slots.includes(Number(time)) ? time : ''
  const problem = !date
    ? ''
    : date < now.iso
      ? 'That date has passed. Please pick another.'
      : !HOURS[dayOf(date)]
        ? 'We’re closed on Mondays. For a bank holiday Monday, please ring us.'
        : !slots.length
          ? 'No more tables to request today. Try another day, or ring us.'
          : ''

  function submit(e) {
    e.preventDefault()
    if (problem || !slot) return
    const body = `Hello,\n\nPlease could I book a table?\n\nDate: ${longDate(date)}\nTime: ${clock(Number(slot))}\nPeople: ${guests}\nName: ${name}\nPhone: ${phone}\n\nThank you`
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Table for ${guests}, ${longDate(date)} at ${clock(Number(slot))}`)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const label = 'mb-1.5 block font-semibold'
  return (
    <form id="book" onSubmit={submit} className="scroll-mt-28">
      <h3 className="text-3xl leading-tight font-bold tracking-tight">Book a table</h3>
      <p className="mt-2 max-w-[46ch]">
        Walk-ins are welcome, but booking is a good idea. This writes the email for you; your table is booked once we reply.
      </p>
      <div className="mt-6 grid gap-x-4 gap-y-5 min-[440px]:grid-cols-2">
        <div className="min-w-0">
          <label htmlFor="b-date" className={label}>Date</label>
          <input
            id="b-date"
            type="date"
            required
            min={now.iso}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            aria-describedby="b-problem"
            aria-invalid={Boolean(problem)}
            className="field"
          />
        </div>
        <div className="min-w-0">
          <label htmlFor="b-time" className={label}>Time</label>
          <select
            id="b-time"
            required
            disabled={!slots.length}
            value={slot}
            onChange={(e) => setTime(e.target.value)}
            className="field disabled:opacity-50"
          >
            <option value="">Choose a time</option>
            {slots.map((t) => (
              <option key={t} value={t}>{clock(t)}</option>
            ))}
          </select>
        </div>
        <p id="b-problem" role="status" className="font-semibold empty:hidden min-[440px]:col-span-2">{problem}</p>
        <div className="min-[440px]:col-span-2">
          <span id="b-guests" className={label}>People</span>
          <div role="group" aria-labelledby="b-guests" className="flex h-12.5 w-full max-w-60 items-center justify-between border-[1.5px] border-ink bg-paper">
            <button type="button" aria-label="One fewer" disabled={guests <= 1} onClick={() => setGuests(guests - 1)} className="h-full w-13 text-2xl disabled:opacity-30">−</button>
            <output aria-live="polite" className="font-semibold tabular-nums">{guests}</output>
            <button type="button" aria-label="One more" disabled={guests >= 20} onClick={() => setGuests(guests + 1)} className="h-full w-13 text-2xl disabled:opacity-30">+</button>
          </div>
        </div>
        <div className="min-w-0">
          <label htmlFor="b-name" className={label}>Name</label>
          <input id="b-name" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className="field" />
        </div>
        <div className="min-w-0">
          <label htmlFor="b-phone" className={label}>Phone</label>
          <input id="b-phone" type="tel" required autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="field" />
        </div>
      </div>
      <Button as="button" type="submit" className="mt-7 w-full min-[440px]:w-auto">Write my booking email</Button>
      <p role="status" className="mt-4 max-w-[46ch] font-semibold empty:hidden">
        {sent && (
          <>
            Your email app should now be open, ready to send. Nothing there? Ring{' '}
            <a href={TEL} className="link whitespace-nowrap">{PHONE}</a>.
          </>
        )}
      </p>
    </form>
  )
}

export default function Visit() {
  const [now] = useState(() => londonNow())
  return (
    <section id="visit" className="bg-teal">
      <div className="wrap grid gap-x-20 gap-y-16 py-20 sm:py-28 lg:grid-cols-2">
        <div>
          <RiseLines lines={['Find us at', 'Unit 12']} className="title" />
          <p className="mt-6 text-lg">
            St. Nicholas Street, Coventry Canal Basin, CV1 4LY
            <br />
            <a href={MAP} target="_blank" rel="noreferrer" className="link mt-1 inline-block py-1 font-semibold">
              Get directions
            </a>
          </p>
          <dl className="mt-9 max-w-xl border-b border-ink/30">
            {WEEK.map((d) => (
              <div
                key={d}
                className={`flex justify-between gap-4 border-t border-ink/30 py-2.5 tabular-nums ${d === now.day ? 'font-bold' : ''}`}
              >
                <dt className="flex items-center gap-2.5">
                  {DAYS[d]}
                  {d === now.day && <span className="bg-yolk px-2 text-sm leading-6">Today</span>}
                </dt>
                <dd>{HOURS[d] ? `${clock(HOURS[d][0])} to ${clock(HOURS[d][1])}` : 'Closed'}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4">Bank holidays can differ, so please ring first.</p>
        </div>
        <Booking now={now} />
      </div>
      <Photo
        name="basin"
        widths={[640, 1080, 1600]}
        sizes="100vw"
        alt="A blue narrowboat moored beside the café’s outdoor tables, with the old brick canal bridge behind"
        className="h-[56svh] min-h-72 w-full object-cover object-[60%_38%] lg:h-[80svh]"
      />
    </section>
  )
}
