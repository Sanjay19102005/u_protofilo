import { motion } from 'framer-motion'

const items = [
  'Python', 'React', 'Cybersecurity', 'AI/ML', 'IoT', 'Flask',
  'JavaScript', 'Figma', 'GenAI', 'Full Stack', 'Patent Innovation',
  'Technical Training', 'OSINT', 'Computer Vision', 'Socket.io',
]

export default function MarqueeStrip() {
  const doubled = [...items, ...items]

  return (
    <div className="relative overflow-hidden border-y border-white/5 py-4">
      <div className="absolute left-0 top-0 z-10 h-full w-20 bg-gradient-to-r from-obsidian to-transparent" />
      <div className="absolute right-0 top-0 z-10 h-full w-20 bg-gradient-to-l from-obsidian to-transparent" />
      <motion.div
        className="flex w-max gap-6"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      >
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex shrink-0 items-center gap-6 text-sm font-semibold uppercase tracking-widest"
          >
            <span
              className="bg-gradient-to-r from-cyan-electric via-purple-500 to-pink-500 bg-clip-text text-transparent"
            >
              {item}
            </span>
            <span className="text-zinc-700">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}
