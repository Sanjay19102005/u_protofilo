import { motion } from 'framer-motion'
import { stats } from '../data/techStack'
import { useCountUp } from '../hooks/useCountUp'

const accentStyles = [
  { border: 'border-cyan-electric/20', hover: 'hover:border-cyan-electric/60 hover:shadow-cyan-electric/30', text: 'text-cyan-electric', bg: 'from-cyan-electric/20', icon: '⚡' },
  { border: 'border-emerald-neon/20', hover: 'hover:border-emerald-neon/60 hover:shadow-emerald-neon/30', text: 'text-emerald-neon', bg: 'from-emerald-neon/20', icon: '🏆' },
  { border: 'border-purple-500/20', hover: 'hover:border-purple-500/60 hover:shadow-purple-500/30', text: 'text-purple-400', bg: 'from-purple-500/20', icon: '👨‍🏫' },
  { border: 'border-pink-500/20', hover: 'hover:border-pink-500/60 hover:shadow-pink-500/30', text: 'text-pink-400', bg: 'from-pink-500/20', icon: '🔧' },
]

function StatCard({ stat, index }: { stat: typeof stats[0]; index: number }) {
  const numericValue = parseInt(stat.value) || 0
  const suffix = stat.value.replace(/[0-9]/g, '')
  const { count, ref } = useCountUp(numericValue, 1800)
  const style = accentStyles[index % accentStyles.length]

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, rotateX: 20 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, type: 'spring', stiffness: 100 }}
      whileHover={{ y: -12, scale: 1.06, rotateZ: index % 2 === 0 ? 1 : -1 }}
      className={`group relative overflow-hidden rounded-2xl border bg-white/[0.03] p-6 transition-all duration-300 hover:shadow-2xl ${style.border} ${style.hover}`}
    >
      <motion.div
        className={`absolute inset-0 bg-gradient-to-br ${style.bg} to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
      />
      <motion.span
        className="absolute right-4 top-4 text-2xl opacity-20"
        animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
      >
        {style.icon}
      </motion.span>
      <div className="relative">
        <motion.p
          className={`text-4xl font-extrabold sm:text-5xl ${style.text}`}
          key={count}
          initial={{ scale: 1.2, opacity: 0.5 }}
          animate={{ scale: 1, opacity: 1 }}
        >
          {count}{suffix}
        </motion.p>
        <p className="mt-2 text-sm font-semibold text-zinc-400">{stat.label}</p>
      </div>
      <motion.div
        className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-cyan-electric via-purple-500 to-pink-500"
        initial={{ width: '0%' }}
        whileInView={{ width: '100%' }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.15 + 0.5, duration: 0.8 }}
      />
    </motion.div>
  )
}

export default function StatsGrid() {
  return (
    <section className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
