import { motion } from 'framer-motion'

const orbs = [
  { color: '#06b6d4', size: 320, x: '10%', y: '15%', duration: 18 },
  { color: '#a855f7', size: 280, x: '75%', y: '10%', duration: 22 },
  { color: '#ec4899', size: 240, x: '85%', y: '55%', duration: 20 },
  { color: '#10b981', size: 300, x: '5%', y: '65%', duration: 24 },
  { color: '#f97316', size: 200, x: '45%', y: '80%', duration: 16 },
  { color: '#eab308', size: 180, x: '60%', y: '35%', duration: 19 },
]

export default function FloatingOrbs() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-3xl"
          style={{
            width: orb.size,
            height: orb.size,
            left: orb.x,
            top: orb.y,
            background: `radial-gradient(circle, ${orb.color}30 0%, transparent 70%)`,
          }}
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -40, 20, 0],
            scale: [1, 1.1, 0.95, 1],
          }}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}
