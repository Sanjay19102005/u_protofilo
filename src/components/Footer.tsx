import { motion } from 'framer-motion'
import { Heart, ArrowUp, Download } from 'lucide-react'
import { scrollToSection } from '../hooks/useScrollSpy'
import { RESUME_PDF_PATH } from '../data/resume'

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex items-center gap-1.5 text-sm text-zinc-500"
        >
          Built with <Heart className="h-3.5 w-3.5 text-pink-500" /> by Sanjay S
        </motion.p>

        <p className="text-center text-sm font-semibold text-zinc-400">
          Master of Technology in Computer Science · Sri Sairam Engineering College, Chennai
        </p>

        <div className="flex gap-3">
          <motion.a
            whileHover={{ y: -3, scale: 1.05 }}
            href={RESUME_PDF_PATH}
            download
            className="flex items-center gap-2 rounded-xl border border-emerald-neon/30 bg-emerald-neon/10 px-4 py-2 text-sm font-semibold text-emerald-neon"
          >
            <Download className="h-4 w-4" />
            Resume
          </motion.a>
          <motion.button
            whileHover={{ y: -3, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-sm text-zinc-400 transition-colors hover:border-cyan-electric/30 hover:text-cyan-electric"
          >
            <ArrowUp className="h-4 w-4" />
            Top
          </motion.button>
        </div>
      </div>
    </footer>
  )
}
