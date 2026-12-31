import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { PHONE, TEL } from '../data/cafe.js'
import { ease } from '../ease.js'
import { Button, Logo } from './ui.jsx'

const LINKS = [
  ['Menu', '#menu'],
  ['Catering', '#catering'],
  ['Afternoon tea', '#afternoon-tea'],
  ['Find us', '#visit'],
]

export default function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 bg-teal">
      <div className="wrap flex h-(--header) items-center justify-between gap-4">
        <a href="#top" aria-label="Playwrights Café, back to top" onClick={() => setOpen(false)}>
          <Logo className="h-14" />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {LINKS.map(([label, href]) => (
            <a key={href} href={href} className="py-2 font-semibold decoration-2 underline-offset-8 hover:underline">
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <a href={TEL} className="hidden py-2 font-semibold tabular-nums hover:underline sm:block">
            {PHONE}
          </a>
          <Button href="#book" className="min-h-11! px-4! py-2! text-base" onClick={() => setOpen(false)}>
            Book a table
          </Button>
          <button
            type="button"
            className="grid size-11 place-items-center lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            onClick={() => setOpen(!open)}
          >
            <span className="relative block h-3.5 w-6">
              <span className={`absolute inset-x-0 h-0.5 bg-ink transition-all ${open ? 'top-1.5 rotate-45' : 'top-0.5'}`} />
              <span className={`absolute inset-x-0 h-0.5 bg-ink transition-all ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Main"
            className="absolute inset-x-0 top-full overflow-hidden bg-teal lg:hidden"
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            transition={{ duration: 0.4, ease }}
          >
            <div className="wrap flex flex-col pt-2 pb-6">
              {LINKS.map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="border-t border-ink/25 py-3 font-display text-2xl font-bold tracking-tight"
                >
                  {label}
                </a>
              ))}
              <a href={TEL} className="border-t border-ink/25 pt-4 font-semibold tabular-nums">
                Call {PHONE}
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
