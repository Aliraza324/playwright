import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { EMAIL, FACEBOOK, INSTAGRAM, MAP, PHONE, TEL } from '../data/cafe.js'
import { Button, Logo, Photo, RiseLines } from './ui.jsx'

export function Terrace() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-9%', '9%'])
  return (
    <section className="bg-sage">
      <div ref={ref} className="relative h-[68svh] min-h-80 overflow-hidden lg:h-[88svh]">
        <motion.div style={{ y }} className="absolute inset-x-0 -inset-y-[10%]">
          <Photo
            name="terrace"
            widths={[800, 1440, 2200, 3200]}
            sizes="(max-aspect-ratio: 16/10) 160vh, 100vw"
            alt="Wooden tables and chairs outside Playwrights Café on a sunny morning, with the canal running alongside"
            className="size-full object-cover object-[42%_50%]"
          />
        </motion.div>
      </div>
      <div className="wrap grid gap-x-16 gap-y-6 py-16 sm:py-24 lg:grid-cols-2">
        <RiseLines lines={['Take a table', 'by the water']} className="title" />
        <div className="max-w-[46ch] space-y-4 text-lg lg:pt-2">
          <p>
            We’re at the edge of Coventry Canal Basin, with tables out on the brick quayside and more indoors when the
            weather turns.
          </p>
          <p>Breakfast, lunch, coffee and cakes, six days a week. Pick a spot and order at the till.</p>
        </div>
      </div>
    </section>
  )
}

export function Reviews() {
  return (
    <section className="bg-yolk py-20 sm:py-28">
      <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-[3fr_1fr]">
        <figure>
          <blockquote className="font-display text-[clamp(1.625rem,1rem+2.7vw,3.25rem)] leading-[1.14] font-bold tracking-[-0.03em] text-pretty">
            <p>
              “Playwrights doesn’t do anything particularly fancy, but what they do, they do exceptionally well. Good,
              honest food, generous portions and consistently excellent service.”
            </p>
          </blockquote>
          <figcaption className="mt-6 font-semibold">Warwick B, Google review, September 2026</figcaption>
        </figure>
        <div className="lg:text-right">
          <p className="font-display text-[clamp(4.5rem,9vw,8rem)] leading-[0.85] font-extrabold tracking-[-0.06em]">4.8</p>
          <p className="mt-4 font-semibold">out of 5, from 458 Google reviews</p>
        </div>
      </div>
    </section>
  )
}

const CATERING = ['Corporate lunches', 'Cold buffets', 'Hot food']

export function Catering() {
  return (
    <section id="catering" className="bg-ink py-20 text-paper sm:py-28">
      <div className="wrap grid gap-x-16 gap-y-14 lg:grid-cols-[3fr_2fr]">
        <div>
          <RiseLines lines={['We’ll bring', 'the food to you']} className="title text-teal" />
          <p className="mt-6 max-w-[48ch] text-lg">
            Catering across Coventry and the surrounding areas, for meetings, funerals, celebrations and private events.
          </p>
          <ul className="mt-10 max-w-2xl border-b border-paper/25">
            {CATERING.map((c) => (
              <li key={c} className="border-t border-paper/25 py-4 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                {c}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button
              tone="teal"
              href={`mailto:${EMAIL}?subject=${encodeURIComponent('Catering enquiry')}&body=${encodeURIComponent('Date:\nNumber of people:\nOccasion:\nLocation:\nDietary needs:\n')}`}
            >
              Email about catering
            </Button>
            <a href={TEL} className="link py-2 font-semibold tabular-nums">
              Call {PHONE}
            </a>
          </div>
        </div>

        <div
          id="afternoon-tea"
          className="plaque flex scroll-mt-28 flex-col justify-center self-center px-7 py-12 text-ink [--plaque:var(--color-sage)] [--r:26px] sm:px-12 sm:py-16"
        >
          <h2 className="text-[clamp(2rem,1.4rem+2vw,3.25rem)] leading-none font-bold tracking-[-0.035em]">Afternoon tea</h2>
          <p className="mt-5 font-display text-2xl font-semibold tracking-tight">from £18 per person</p>
          <p className="mt-4 max-w-[34ch]">
            Pre-booked only. Ring us or ask a member of staff for the details.
          </p>
          <a href={TEL} className="link mt-6 self-start py-1 font-semibold">
            Call to book tea
          </a>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="bg-ink pt-16 pb-10 text-paper sm:pt-24">
      <div className="wrap">
        <div className="grid gap-12 md:grid-cols-[2fr_1fr_1fr] md:items-end">
          <Logo className="w-full max-w-120 text-teal" />
          <address className="not-italic">
            Unit 12, St. Nicholas Street
            <br />
            Coventry Canal Basin
            <br />
            CV1 4LY
            <br />
            <a href={MAP} target="_blank" rel="noreferrer" className="link mt-3 inline-block py-1 font-semibold">
              Get directions
            </a>
          </address>
          <ul className="font-semibold">
            {[
              [PHONE, TEL],
              [EMAIL, `mailto:${EMAIL}`],
              ['Instagram', INSTAGRAM],
              ['Facebook', FACEBOOK],
            ].map(([label, href]) => (
              <li key={label}>
                <a href={href} className="inline-block py-1.5 decoration-2 underline-offset-4 hover:underline">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-16 border-t border-paper/20 pt-6 text-sm text-paper/75">
          Design concept, not the official website. Logo, photos and menu belong to Playwrights Café & Catering.
        </p>
      </div>
    </footer>
  )
}
