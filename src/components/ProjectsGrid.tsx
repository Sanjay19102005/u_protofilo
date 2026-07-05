import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Award } from 'lucide-react'
import { projects, projectCategories, type ProjectCategory } from '../data/projects'

const cardAccents = [
  'from-cyan-electric/20 via-transparent to-purple-500/10 border-cyan-electric/20 hover:border-cyan-electric/40',
  'from-purple-500/20 via-transparent to-pink-500/10 border-purple-500/20 hover:border-purple-500/40',
  'from-pink-500/20 via-transparent to-orange-500/10 border-pink-500/20 hover:border-pink-500/40',
  'from-emerald-neon/20 via-transparent to-cyan-electric/10 border-emerald-neon/20 hover:border-emerald-neon/40',
  'from-yellow-500/20 via-transparent to-orange-500/10 border-yellow-500/20 hover:border-yellow-500/40',
  'from-blue-500/20 via-transparent to-cyan-electric/10 border-blue-500/20 hover:border-blue-500/40',
]

const tabColors = [
  'from-cyan-electric to-purple-500',
  'from-purple-500 to-pink-500',
  'from-pink-500 to-orange-500',
  'from-emerald-neon to-cyan-electric',
]

export default function ProjectsGrid() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all')
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  const filtered =
    activeCategory === 'all'
      ? projects
      : projects.filter((p) => p.category === activeCategory)

  return (
    <div>
      <div className="mb-10 flex flex-wrap gap-2">
        {projectCategories.map((cat, i) => (
          <motion.button
            key={cat.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveCategory(cat.id)}
            className={`relative rounded-xl px-5 py-2.5 text-sm font-bold transition-all ${
              activeCategory === cat.id ? 'text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            {activeCategory === cat.id && (
              <motion.div
                layoutId="project-tab"
                className={`absolute inset-0 rounded-xl bg-gradient-to-r ${tabColors[i % tabColors.length]} shadow-lg`}
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
            <span className="relative z-10">{cat.label}</span>
          </motion.button>
        ))}
      </div>

      <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, i) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 30, rotateY: -5 }}
              animate={{ opacity: 1, y: 0, rotateY: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
              whileHover={{ y: -10, scale: 1.02 }}
              onHoverStart={() => setHoveredId(project.id)}
              onHoverEnd={() => setHoveredId(null)}
              className={`group relative flex flex-col overflow-hidden rounded-2xl border bg-gradient-to-br p-[1px] transition-all duration-500 ${cardAccents[i % cardAccents.length]}`}
            >
              <div className="flex flex-1 flex-col rounded-2xl bg-obsidian/90 p-6">
                <div className="mb-4 flex items-start justify-between">
                  <h3 className="text-xl font-bold text-white">{project.title}</h3>
                  {project.patentFiled && (
                    <motion.span
                      animate={hoveredId === project.id ? { scale: [1, 1.1, 1] } : {}}
                      transition={{ duration: 0.5 }}
                      className="flex items-center gap-1 rounded-full border border-yellow-500/40 bg-yellow-500/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-yellow-400"
                    >
                      <Award className="h-3 w-3" />
                      Patent
                    </motion.span>
                  )}
                </div>

                <p className="mb-6 flex-1 text-sm leading-relaxed text-zinc-400">
                  {project.description}
                </p>

                <div className="mb-5 flex flex-wrap gap-2">
                  {project.tags.map((tag, ti) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-white/8 bg-white/[0.04] px-2.5 py-1 text-xs text-zinc-400 transition-colors group-hover:border-purple-500/20 group-hover:text-purple-300"
                      style={{ transitionDelay: `${ti * 50}ms` }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>


              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
