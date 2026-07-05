import { motion } from 'framer-motion'

interface SectionHeadingProps {
  tag: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
}

const tagColors = [
  'border-cyan-electric/30 bg-cyan-electric/10 text-cyan-electric',
  'border-purple-500/30 bg-purple-500/10 text-purple-400',
  'border-pink-500/30 bg-pink-500/10 text-pink-400',
  'border-emerald-neon/30 bg-emerald-neon/10 text-emerald-neon',
]

export default function SectionHeading({ tag, title, subtitle, align = 'left' }: SectionHeadingProps) {
  const colorClass = tagColors[tag.length % tagColors.length]

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, type: 'spring' }}
      className={`mb-12 ${align === 'center' ? 'text-center' : ''}`}
    >
      <motion.span
        initial={{ scale: 0.9 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        className={`mb-3 inline-block rounded-full border px-4 py-1 text-xs font-bold uppercase tracking-widest ${colorClass}`}
      >
        {tag}
      </motion.span>
      <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
        {title.split(' ').map((word, i) =>
          i === title.split(' ').length - 1 ? (
            <span key={i} className="text-gradient-rainbow"> {word}</span>
          ) : (
            <span key={i}>{i > 0 ? ' ' : ''}{word}</span>
          ),
        )}
      </h2>
      {subtitle && (
        <p className={`mt-4 max-w-2xl text-zinc-400 ${align === 'center' ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
