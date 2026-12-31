import { motion } from 'motion/react'
import { ease } from '../ease.js'

export function Logo({ className = '' }) {
  return <span role="img" aria-label="Playwrights" className={`logo-mark ${className}`} />
}

const tones = {
  ink: 'text-paper [--plaque:var(--color-ink)] hover:[--plaque:var(--color-teal-deep)]',
  paper: 'text-ink [--plaque:var(--color-paper)] hover:[--plaque:var(--color-yolk)]',
  teal: 'text-ink [--plaque:var(--color-teal)] hover:[--plaque:var(--color-yolk)]',
}

export function Button({ as: Tag = 'a', tone = 'ink', className = '', ...props }) {
  return (
    <Tag
      className={`plaque inline-flex min-h-13 items-center justify-center px-6 py-3 text-center font-semibold transition-transform active:scale-[0.98] ${tones[tone]} ${className}`}
      {...props}
    />
  )
}

// Headline that rises line by line from behind its own baseline.
export function RiseLines({ as = 'h2', lines, className = '', onLoad = false, delay = 0 }) {
  const Tag = motion[as]
  const play = onLoad
    ? { animate: 'show' }
    : { whileInView: 'show', viewport: { once: true, margin: '0px 0px -12% 0px' } }
  return (
    <Tag className={className} initial="hide" {...play} transition={{ staggerChildren: 0.09, delayChildren: delay }}>
      {lines.map((line, n) => (
        <span key={line} className="-mb-[0.24em] block overflow-hidden pb-[0.24em]">
          <motion.span
            className="block"
            variants={{ hide: { y: '125%' }, show: { y: 0, transition: { duration: 0.9, ease } } }}
          >
            {line}
            {n < lines.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

export function Photo({ name, widths, sizes, alt, className = '', style, eager = false }) {
  return (
    <img
      src={`/images/${name}-${widths[1]}.webp`}
      srcSet={widths.map((w) => `/images/${name}-${w}.webp ${w}w`).join(', ')}
      sizes={sizes}
      alt={alt}
      className={className}
      style={style}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
    />
  )
}
