import { motion } from 'framer-motion'
import { ArrowRight, GraduationCap, Download, MessageCircle, Zap } from 'lucide-react'
import { useTypingEffect } from '../hooks/useTypingEffect'
import { typingRoles } from '../data/techStack'
import { education, RESUME_PDF_PATH } from '../data/resume'
import { scrollToSection } from '../hooks/useScrollSpy'
import HeroVisual from './graphics/HeroVisual'
import ProfileAvatar from './ProfileAvatar'

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 120 } },
}

export default function Hero() {
  const typedRole = useTypingEffect(typingRoles)

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden px-4 pb-24 pt-8 sm:px-6 lg:px-8">
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-12">
        <motion.div variants={container} initial="hidden" animate="show">
          {/* Mobile profile */}
          <motion.div variants={item} className="mb-6 flex justify-center lg:hidden">
            <ProfileAvatar size="xl" showRing showScan />
          </motion.div>

          <motion.div
            variants={item}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-electric/30 bg-gradient-to-r from-cyan-electric/10 via-purple-500/10 to-pink-500/10 px-4 py-2"
          >
            <GraduationCap className="h-4 w-4 text-cyan-electric" />
            <span className="text-sm font-semibold text-zinc-200">{education.degree}</span>
          </motion.div>

          <motion.h1 variants={item} className="text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            <span className="text-gradient-rainbow">Sanjay S</span>
          </motion.h1>

          <motion.div variants={item} className="mt-8 flex items-center gap-2 text-xl sm:text-2xl">
            <motion.span animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.2, repeat: Infinity }} className="font-bold text-purple-400">&gt;</motion.span>
            <span className="font-bold text-gradient-cyan-emerald">{typedRole}</span>
            <motion.span animate={{ scaleY: [1, 0, 1] }} transition={{ duration: 0.7, repeat: Infinity }} className="inline-block h-7 w-1 rounded-full bg-gradient-to-b from-cyan-electric to-pink-500" />
          </motion.div>

          <motion.p variants={item} className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {education.description}
          </motion.p>

          <motion.p variants={item} className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-500">
            Building patent-filed innovations, mentoring engineers, and architecting secure intelligent systems across{' '}
            <span className="text-cyan-electric">AI</span>,{' '}
            <span className="text-purple-400">cybersecurity</span> &amp;{' '}
            <span className="text-pink-400">full-stack</span>.
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap gap-3">
            <motion.button whileHover={{ scale: 1.08, y: -4 }} whileTap={{ scale: 0.92 }} onClick={() => scrollToSection('projects')} className="group magnetic-btn relative inline-flex items-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-electric via-purple-500 to-pink-500 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-purple-500/30 hover:shadow-2xl hover:shadow-purple-500/50">
              <motion.span animate={{ rotate: [0, -10, 10, 0] }} transition={{ duration: 2, repeat: Infinity }} className="inline-block">
                <Zap className="h-5 w-5" />
              </motion.span>
              Explore Projects
              <motion.span animate={{ x: [0, 2, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
                <ArrowRight className="h-4 w-4" />
              </motion.span>
              <motion.span className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent" animate={{ x: [-100, 100] }} transition={{ duration: 3, repeat: Infinity }} />
            </motion.button>
            <motion.a whileHover={{ scale: 1.08, y: -4 }} whileTap={{ scale: 0.92 }} href={RESUME_PDF_PATH} download className="magnetic-btn group relative inline-flex items-center gap-2 overflow-hidden rounded-2xl border-2 border-emerald-neon/50 bg-emerald-neon/10 px-8 py-4 text-sm font-bold text-emerald-neon hover:bg-emerald-neon/20 transition-all duration-300">
              <motion.span animate={{ y: [0, -2, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
                <Download className="h-5 w-5" />
              </motion.span>
              Download Resume
              <motion.div className="absolute inset-0 border-2 border-emerald-neon/0 group-hover:border-emerald-neon/20 rounded-2xl transition-all duration-300" />
            </motion.a>
            <motion.button whileHover={{ scale: 1.08, y: -4 }} whileTap={{ scale: 0.92 }} onClick={() => scrollToSection('connect')} className="magnetic-btn group relative inline-flex items-center gap-2 overflow-hidden rounded-2xl border-2 border-pink-500/40 bg-pink-500/10 px-8 py-4 text-sm font-bold text-pink-300 hover:border-pink-500/60 hover:bg-pink-500/15 transition-all duration-300">
              <MessageCircle className="h-5 w-5" />
              Chat with Me
              <motion.div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-transparent via-pink-500/20 to-transparent" animate={{ x: [-200, 200] }} transition={{ duration: 2, repeat: Infinity }} />
            </motion.button>
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4, type: 'spring', stiffness: 80 }} className="hidden lg:block">
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  )
}
