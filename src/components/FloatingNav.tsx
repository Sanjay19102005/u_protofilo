import { motion } from 'framer-motion'
import { Home, FolderKanban, Briefcase, Mail, Download } from 'lucide-react'
import { useScrollSpy, scrollToSection } from '../hooks/useScrollSpy'
import { RESUME_PDF_PATH } from '../data/resume'

const links = [
  { id: 'home', icon: Home, label: 'Home' },
  { id: 'projects', icon: FolderKanban, label: 'Projects' },
  { id: 'experience', icon: Briefcase, label: 'Experience' },
  { id: 'connect', icon: Mail, label: 'Connect' },
]

export default function FloatingNav() {
  const activeId = useScrollSpy(links.map((l) => l.id))

  return (
    <motion.nav
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 120 }}
      className="fixed bottom-6 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1 rounded-2xl border border-white/10 bg-obsidian/80 px-2 py-2 shadow-2xl shadow-purple-500/20 backdrop-blur-xl"
    >
      {links.map((link) => {
        const Icon = link.icon
        const isActive = activeId === link.id
        return (
          <motion.button
            key={link.id}
            onClick={() => scrollToSection(link.id)}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
            className={`relative flex flex-col items-center gap-0.5 rounded-xl px-3 py-2 text-[10px] font-semibold transition-colors ${
              isActive ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            {isActive && (
              <motion.div
                layoutId="float-nav-active"
                className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-electric/20 to-purple-500/20 border border-purple-500/30"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <Icon className="relative h-4 w-4" />
            <span className="relative hidden sm:block">{link.label}</span>
          </motion.button>
        )
      })}

      <motion.a
        href={RESUME_PDF_PATH}
        download
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.9 }}
        className="flex flex-col items-center gap-0.5 rounded-xl bg-gradient-to-r from-cyan-electric to-purple-500 px-3 py-2 text-[10px] font-bold text-white"
      >
        <Download className="h-4 w-4" />
        <span className="hidden sm:block">Resume</span>
      </motion.a>
    </motion.nav>
  )
}
