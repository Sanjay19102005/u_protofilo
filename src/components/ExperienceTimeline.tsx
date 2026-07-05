import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Briefcase, GraduationCap, Users, ChevronDown, Sparkles } from 'lucide-react'
import { experiences } from '../data/experience'

const typeIcons = { freelance: Users, internship: Briefcase, mentorship: GraduationCap }

const typeStyles = [
  {
    icon: 'text-cyan-electric border-cyan-electric/40 bg-cyan-electric/15 shadow-cyan-electric/20',
    card: 'border-cyan-electric/20 hover:border-cyan-electric/50 hover:shadow-cyan-electric/20',
    gradient: 'from-cyan-electric/20 via-transparent to-purple-500/10',
    dot: '#06b6d4',
  },
  {
    icon: 'text-purple-400 border-purple-500/40 bg-purple-500/15 shadow-purple-500/20',
    card: 'border-purple-500/20 hover:border-purple-500/50 hover:shadow-purple-500/20',
    gradient: 'from-purple-500/20 via-transparent to-pink-500/10',
    dot: '#a855f7',
  },
  {
    icon: 'text-pink-400 border-pink-500/40 bg-pink-500/15 shadow-pink-500/20',
    card: 'border-pink-500/20 hover:border-pink-500/50 hover:shadow-pink-500/20',
    gradient: 'from-pink-500/20 via-transparent to-orange-500/10',
    dot: '#ec4899',
  },
]

export default function ExperienceTimeline() {
  const [expanded, setExpanded] = useState<string | null>(experiences[0]?.id ?? null)
  const [hovered, setHovered] = useState<string | null>(null)

  return (
    <div className="relative mx-auto max-w-4xl">
      {/* Animated spine */}
      <div className="absolute left-6 top-0 bottom-0 w-1 overflow-hidden rounded-full sm:left-8">
        <motion.div
          className="h-full w-full"
          style={{ background: 'linear-gradient(180deg, #06b6d4, #a855f7, #ec4899, #f97316, transparent)' }}
          initial={{ scaleY: 0, originY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, ease: 'easeOut' }}
        />
        <motion.div
          className="absolute left-0 h-8 w-full rounded-full bg-white/60 blur-sm"
          animate={{ top: ['0%', '100%'] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
        />
      </div>

      <div className="space-y-10">
        {experiences.map((exp, i) => {
          const Icon = typeIcons[exp.type]
          const style = typeStyles[i % typeStyles.length]
          const isExpanded = expanded === exp.id
          const isHovered = hovered === exp.id

          return (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: i % 2 === 0 ? -80 : 80, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.15, duration: 0.7, type: 'spring', stiffness: 70 }}
              className="relative pl-16 sm:pl-20"
              onHoverStart={() => setHovered(exp.id)}
              onHoverEnd={() => setHovered(null)}
            >
              {/* Node */}
              <motion.div
                animate={isHovered ? { scale: 1.3, rotate: 360 } : { scale: 1, rotate: 0 }}
                transition={{ duration: 0.6 }}
                className={`absolute left-2.5 z-10 flex h-12 w-12 items-center justify-center rounded-2xl border-2 shadow-lg sm:left-4 ${style.icon}`}
              >
                <Icon className="h-5 w-5" />
                <motion.span
                  className="absolute inset-0 rounded-2xl border-2"
                  style={{ borderColor: style.dot }}
                  animate={{ scale: [1, 1.5], opacity: [0.6, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>

              {/* Card */}
              <motion.div
                layout
                whileHover={{ x: 8, scale: 1.01 }}
                onClick={() => setExpanded(isExpanded ? null : exp.id)}
                className={`relative cursor-pointer overflow-hidden rounded-3xl border bg-white/[0.03] p-6 transition-all duration-500 hover:shadow-2xl sm:p-8 ${style.card}`}
              >
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${style.gradient} opacity-0 transition-opacity duration-500`}
                  animate={{ opacity: isHovered || isExpanded ? 1 : 0 }}
                />

                {/* Step number - HIDDEN */}
                <motion.span
                  className="absolute -right-2 -top-2 hidden flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-cyan-electric to-purple-500 text-sm font-black text-white shadow-lg"
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 + 0.3, type: 'spring' }}
                >
                  {i + 1}
                </motion.span>

                <div className="relative">
                  <div className="mb-4 flex flex-wrap items-center gap-3">
                    <motion.span
                      whileHover={{ scale: 1.05 }}
                      className="rounded-full bg-gradient-to-r from-cyan-electric/30 to-purple-500/30 px-4 py-1.5 text-xs font-bold text-white backdrop-blur-sm"
                    >
                      {exp.period}
                    </motion.span>
                    <span className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-zinc-500">
                      <Sparkles className="h-3 w-3 text-yellow-400" />
                      {exp.organization}
                    </span>
                  </div>

                  <h3 className="text-xl font-extrabold text-white sm:text-2xl">{exp.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">{exp.description}</p>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.ul
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.4 }}
                        className="mt-5 space-y-3 overflow-hidden border-t border-white/8 pt-5"
                      >
                        {exp.highlights.map((highlight, hi) => (
                          <motion.li
                            key={highlight}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: hi * 0.1 }}
                            className="flex items-start gap-3 text-sm text-zinc-300"
                          >
                            <motion.span
                              animate={{ scale: [1, 1.4, 1] }}
                              transition={{ duration: 2, repeat: Infinity, delay: hi * 0.3 }}
                              className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full"
                              style={{ background: style.dot, boxShadow: `0 0 8px ${style.dot}` }}
                            />
                            {highlight}
                          </motion.li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>

                  <motion.div
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    className="mt-4 flex items-center gap-1 text-xs font-semibold text-zinc-500"
                  >
                    <ChevronDown className="h-4 w-4" />
                    {isExpanded ? 'Click to collapse' : 'Click to expand highlights'}
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
