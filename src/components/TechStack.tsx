import { motion } from 'framer-motion'
import { techCategories } from '../data/techStack'
import MarqueeStrip from './MarqueeStrip'
import TechLogo from './TechLogo'

const categoryColors = [
  { label: 'text-cyan-electric', border: 'hover:border-cyan-electric/50 hover:shadow-cyan-electric/20', glow: 'from-cyan-electric/15' },
  { label: 'text-purple-400', border: 'hover:border-purple-500/50 hover:shadow-purple-500/20', glow: 'from-purple-500/15' },
]

export default function TechStack() {
  return (
    <section id="skills" className="scroll-mt-24 py-8">
      <MarqueeStrip />

      <div className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <motion.span
              animate={{ boxShadow: ['0 0 0px rgba(236,72,153,0)', '0 0 20px rgba(236,72,153,0.3)', '0 0 0px rgba(236,72,153,0)'] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mb-3 inline-block rounded-full border border-pink-500/30 bg-pink-500/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-pink-400"
            >
              Arsenal
            </motion.span>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Tech Stack <span className="text-gradient-rainbow">Cloud</span>
            </h2>
          </motion.div>

          <div className="space-y-12">
            {techCategories.map((category, ci) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, x: ci % 2 === 0 ? -60 : 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ type: 'spring', stiffness: 80, damping: 15 }}
              >
                <h3 className={`mb-5 text-sm font-bold uppercase tracking-widest ${categoryColors[ci]?.label}`}>
                  {category.label}
                </h3>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                  {category.items.map((item, ii) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, y: 40, scale: 0.8 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: ii * 0.08, type: 'spring', stiffness: 200 }}
                      whileHover={{ y: -10, scale: 1.05, rotateZ: ii % 2 === 0 ? 2 : -2 }}
                      className={`group relative flex cursor-default flex-col items-center gap-3 overflow-hidden rounded-2xl border border-white/8 bg-white/[0.03] p-5 transition-all duration-300 hover:shadow-2xl ${categoryColors[ci]?.border}`}
                    >
                      <motion.div
                        className={`absolute inset-0 bg-gradient-to-t ${categoryColors[ci]?.glow} to-transparent opacity-0 transition-opacity group-hover:opacity-100`}
                      />
                      <TechLogo name={item.name} logo={item.logo} color={item.color} size={36} />
                      <span className="relative text-center text-sm font-semibold text-zinc-300 group-hover:text-white">
                        {item.name}
                      </span>
                      <motion.div
                        className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-cyan-electric to-pink-500 group-hover:w-full"
                        transition={{ duration: 0.4 }}
                      />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
