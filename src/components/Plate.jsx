import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { londonNow, openStatus, PHONE, TEL } from '../data/cafe.js'
import { PLATE } from '../data/menu.js'
import { ease } from '../ease.js'
import { Button, Photo, RiseLines } from './ui.jsx'

const ZOOM = 2.1

// Slide the photo so the chosen ingredient is centred, without showing an edge.
function focus(item, [w, h]) {
  if (!item) return { scale: 1, x: 0, y: 0 }
  const photoW = Math.max(w, h * 0.75)
  const shift = (percent, photo, frame) => {
    const limit = (photo * ZOOM - frame) / 2
    return Math.max(-limit, Math.min(limit, (0.5 - percent / 100) * photo * ZOOM))
  }
  return { scale: ZOOM, x: shift(item.x, photoW, w), y: shift(item.y, photoW / 0.75, h) }
}

function Status() {
  const [status, setStatus] = useState(() => openStatus(londonNow()))
  useEffect(() => {
    const id = setInterval(() => setStatus(openStatus(londonNow())), 30_000)
    return () => clearInterval(id)
  }, [])
  return (
    <p className="flex items-center gap-2.5 font-semibold">
      <span className={`size-3 shrink-0 rounded-full border-2 border-ink ${status.open ? 'bg-yolk' : ''}`} />
      {status.text}
    </p>
  )
}

// One photo, two scenes: the welcome, then a look at what's on the plate.
export default function Plate() {
  const [picked, setPicked] = useState(null)
  const [hovered, setHovered] = useState(null)
  const [size, setSize] = useState([0, 0])
  const frame = useRef(null)
  const item = PLATE[hovered ?? picked]

  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setSize([e.contentRect.width, e.contentRect.height]))
    ro.observe(frame.current)
    return () => ro.disconnect()
  }, [])

  return (
    <div id="top" className="bg-teal lg:grid lg:grid-cols-2">
      <section className="flex flex-col justify-center px-[clamp(1rem,4.5vw,4rem)] pt-8 pb-10 sm:pt-14 sm:pb-14 lg:min-h-[calc(100svh-var(--header))] lg:py-12 2xl:pl-[max(4rem,calc(50vw-41rem))]">
        <RiseLines
          as="h1"
          onLoad
          delay={0.1}
          lines={['Breakfast,', 'lunch & coffee', 'by the canal']}
          className="text-[clamp(2.375rem,11.6vw,5.5rem)] leading-[0.98] font-extrabold tracking-[-0.045em] lg:text-[clamp(3.25rem,5.3vw,4.9rem)]"
        />
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease }}
        >
          <p className="mt-6 max-w-[34ch] text-lg leading-normal sm:text-xl">
            An independent café in Coventry’s historic Canal Basin since 2020. Walk in, or ring ahead for a table.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button href="#menu">See the menu</Button>
            <a href={TEL} className="link py-2 font-semibold tabular-nums">
              Call {PHONE}
            </a>
          </div>
          <div className="mt-8">
            <Status />
          </div>
        </motion.div>
      </section>

      <div className="contents lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:block">
        <div
          ref={frame}
          className="sticky top-(--header) z-10 h-[min(80vw,44svh)] overflow-hidden bg-[#d9b77f] [container-type:size] lg:h-[calc(100svh-var(--header))]"
        >
          <motion.div
            className="pan-photo"
            initial={{ scale: 1.18 }}
            animate={focus(item, size)}
            transition={{ duration: 1, ease }}
          >
            <Photo
              name="plate"
              widths={[640, 1080, 1600, 2118]}
              sizes="(min-width: 1024px) 50vw, 100vw"
              eager
              alt="The Traditional breakfast: toast, grilled tomato, mushrooms, hash brown, fried egg, sausage, bacon and a cup of baked beans on a white plate"
              className="size-full"
            />
          </motion.div>
        </div>
      </div>

      <section className="flex flex-col justify-center px-[clamp(1rem,4.5vw,4rem)] pt-10 pb-16 lg:min-h-[calc(100svh-var(--header))] lg:py-16 2xl:pl-[max(4rem,calc(50vw-41rem))]">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <RiseLines lines={['The Traditional']} className="title" />
          <p className="font-display text-3xl font-bold tracking-tight">£8.75</p>
        </div>
        <p className="mt-4 max-w-[46ch]">
          Served all day, with your egg fried, poached or scrambled. Gluten free and dairy free on request. Fancy more of
          something? Pick it to see what an extra one costs.
        </p>
        <ul
          className="mt-7 grid gap-x-8 border-b border-ink/30 min-[420px]:grid-cols-2 lg:grid-cols-1"
          onMouseLeave={() => setHovered(null)}
        >
          {PLATE.map((p, n) => {
            const on = p === item
            return (
              <li key={p.name} className="border-t border-ink/30">
                <button
                  type="button"
                  aria-pressed={picked === n}
                  onClick={() => {
                    setPicked(picked === n ? null : n)
                    setHovered(null)
                  }}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(n)}
                  className="group flex min-h-12 w-full items-center justify-between gap-3 py-2 text-left font-display text-lg leading-tight font-semibold tracking-tight lg:text-xl"
                >
                  <span className="flex items-center">
                    <motion.span
                      className="block h-3 shrink-0 rounded-full bg-yolk"
                      initial={false}
                      animate={{ width: on ? 12 : 0, marginRight: on ? 12 : 0 }}
                      transition={{ duration: 0.35, ease }}
                    />
                    {p.name}
                  </span>
                  <span className="font-sans text-base font-medium whitespace-nowrap tabular-nums">+ {p.price}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </section>
    </div>
  )
}
