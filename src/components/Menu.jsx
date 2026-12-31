import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { DIETS, match, MENU } from '../data/menu.js'
import { ease } from '../ease.js'
import { RiseLines } from './ui.jsx'

const count = (section, diet) =>
  section.groups.reduce((n, g) => n + g.items.filter((it) => match(it, diet)).length, 0)

function Dish({ item, diet }) {
  const ask = diet && match(item, diet) === 'can'
  return (
    <li className="break-inside-avoid border-t border-ink/15 py-3.5">
      <div className="flex items-baseline justify-between gap-4">
        <h4 className="font-display text-[1.0625rem] leading-snug font-semibold tracking-tight">{item.name}</h4>
        <p className="shrink-0 font-semibold whitespace-nowrap tabular-nums">{item.price}</p>
      </div>
      {item.desc && <p className="mt-1 max-w-[52ch] text-[0.9375rem] leading-normal text-soft">{item.desc}</p>}
      {ask ? (
        <p className="mt-1 text-[0.9375rem] font-semibold text-teal-deep">
          Ask for the {diet.label.toLowerCase()} version
        </p>
      ) : (
        item.diet.length > 0 && !diet && <p className="mt-1 text-sm text-soft">{item.diet.join(', ')}</p>
      )}
    </li>
  )
}

export default function Menu() {
  const [tab, setTab] = useState(MENU[0].id)
  const [dietId, setDietId] = useState(null)
  const tabs = useRef({})
  const panelTop = useRef(null)
  const diet = DIETS.find((d) => d.id === dietId)
  const section = MENU.find((s) => s.id === tab)
  const activeDiet = section.noDiet ? undefined : diet
  const groups = section.groups
    .map((g) => ({ ...g, items: activeDiet ? g.items.filter((it) => match(it, activeDiet)) : g.items }))
    .filter((g) => g.items.length)

  function choose(id) {
    setTab(id)
    tabs.current[id]?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
    // Coming from halfway down a long list, start the new one at its top.
    const top = panelTop.current?.getBoundingClientRect().top ?? 0
    if (top < 0) panelTop.current.scrollIntoView({ block: 'start' })
  }

  function onKeyDown(e) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const at = MENU.findIndex((s) => s.id === tab)
    const next = MENU[(at + step + MENU.length) % MENU.length].id
    tabs.current[next]?.focus({ preventScroll: true })
    choose(next)
  }

  return (
    <section id="menu" className="pt-20 pb-24 sm:pt-28 sm:pb-32">
      <div className="wrap grid items-end gap-x-16 gap-y-8 lg:grid-cols-[1fr_auto]">
        <div>
          <RiseLines lines={['The whole menu,', 'prices and all']} className="title" />
          <p className="mt-5 max-w-[48ch] text-soft">
            Eating gluten free, vegan, vegetarian or dairy free? Choose one to see just the dishes marked for it.
          </p>
        </div>
        <div role="group" aria-label="Show dishes that are" className="flex flex-wrap gap-2">
          {DIETS.map((d) => {
            const on = d.id === dietId
            return (
              <button
                key={d.id}
                type="button"
                aria-pressed={on}
                onClick={() => setDietId(on ? null : d.id)}
                className={`plaque min-h-11 px-4 text-base font-semibold ${on ? 'text-paper [--plaque:var(--color-teal-deep)]' : '[--plaque:var(--color-sage)] hover:[--plaque:var(--color-teal)]'}`}
              >
                {d.label}
              </button>
            )
          })}
        </div>
      </div>

      <div ref={panelTop} className="mt-10 scroll-mt-(--header)" />
      <div className="sticky top-(--header) z-20 border-b border-ink/20 bg-paper">
        <div
          role="tablist"
          aria-label="Menu sections"
          onKeyDown={onKeyDown}
          className="wrap flex gap-7 overflow-x-auto [scrollbar-width:none]"
        >
          {MENU.map((s) => {
            const on = s.id === tab
            return (
              <button
                key={s.id}
                ref={(el) => {
                  tabs.current[s.id] = el
                }}
                type="button"
                role="tab"
                id={`tab-${s.id}`}
                aria-selected={on}
                aria-controls="menu-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => choose(s.id)}
                className={`relative flex min-h-14 shrink-0 items-center gap-2 font-semibold whitespace-nowrap -outline-offset-4 ${on ? 'text-ink' : 'text-soft hover:text-ink'}`}
              >
                {s.label}
                {diet && !s.noDiet && <span className="text-sm tabular-nums">{count(s, diet)}</span>}
                {on && (
                  <motion.span
                    layoutId="tab-line"
                    className="absolute inset-x-0 bottom-0 h-1 bg-teal"
                    transition={{ duration: 0.45, ease }}
                  />
                )}
              </button>
            )
          })}
        </div>
      </div>

      <div id="menu-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="wrap min-h-[60vh] pt-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${tab}-${activeDiet?.id}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
            transition={{ duration: 0.45, ease }}
          >
            {section.note && <p className="mb-8 font-semibold text-teal-deep">{section.note}</p>}
            {diet && section.noDiet && (
              <p className="mb-8 max-w-[60ch] text-soft">
                The printed menu doesn’t mark drinks for diet, so all of them are shown. Please ask at the counter.
              </p>
            )}
            <div className="space-y-14">
              {groups.map((g) => (
                <div key={g.title} className="grid gap-x-12 gap-y-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
                  <div>
                    <h3 className="text-2xl leading-tight font-bold tracking-tight">{g.title}</h3>
                    {g.note && <p className="mt-2 max-w-[34ch] text-[0.9375rem] text-soft">{g.note}</p>}
                  </div>
                  <ul className={g.items.length > 2 ? 'gap-x-12 md:columns-2' : 'max-w-2xl'}>
                    {g.items.map((it) => (
                      <Dish key={it.name} item={it} diet={activeDiet} />
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="wrap mt-14 flex flex-wrap items-start justify-between gap-x-12 gap-y-5 text-[0.9375rem] text-soft">
        <p className="max-w-[68ch]">
          v vegetarian, vg vegan, gf gluten free, df dairy free. An “o” on the end means there’s an option, so say when you
          order. For allergies and any dietary information, please speak to a member of staff. Prices correct as of May
          2026.
        </p>
        <a href="/playwrights-menu.pdf" target="_blank" rel="noreferrer" className="link py-1 font-semibold text-ink">
          Printed menu (PDF)
        </a>
      </div>
    </section>
  )
}
