import { motion } from 'framer-motion'

export default function SectionDivider() {
  return (
    <div className="relative mx-auto my-10 flex max-w-4xl items-center justify-center gap-4 px-4">
      <motion.div
        className="h-px flex-1 bg-gradient-to-r from-transparent to-cyan-electric/50"
        initial={{ scaleX: 0, originX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      />
      <motion.div
        animate={{ rotate: 360, scale: [1, 1.2, 1] }}
        transition={{ rotate: { duration: 8, repeat: Infinity, ease: 'linear' }, scale: { duration: 2, repeat: Infinity } }}
        className="flex h-3 w-3 items-center justify-center"
      >
        <div className="h-2 w-2 rounded-full bg-gradient-to-r from-cyan-electric via-purple-500 to-pink-500 shadow-lg shadow-purple-500/50" />
      </motion.div>
      <motion.div
        className="h-px flex-1 bg-gradient-to-l from-transparent to-pink-500/50"
        initial={{ scaleX: 0, originX: 1 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      />
    </div>
  )
}
