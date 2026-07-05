import { motion } from 'framer-motion'
import ProfileAvatar from '../ProfileAvatar'
import { useOpenCVScan } from '../../hooks/useOpenCVScan'

const orbitIcons = [
  { label: 'PY', color: '#3776AB' },
  { label: 'JS', color: '#F7DF1E' },
  { label: 'AI', color: '#06b6d4' },
  { label: 'IoT', color: '#10b981' },
  { label: 'CS', color: '#ec4899' },
  { label: 'UX', color: '#F24E1E' },
]

const RADIUS = 165

export default function HeroVisual() {
  const { status } = useOpenCVScan(true)

  return (
    <div className="relative flex h-[440px] w-full items-center justify-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
        className="absolute h-[340px] w-[340px] rounded-full border border-dashed border-cyan-electric/25"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        className="absolute h-[260px] w-[260px] rounded-full border border-dashed border-purple-500/30"
      />

      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 80, delay: 0.3 }}
        className="relative z-10"
      >
        <ProfileAvatar
          size="hero"
          showRing
          showScan={status === 'loading'}
        />

        {status === 'detected' && (
          <motion.span
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-cyan-electric/30 bg-cyan-electric/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-cyan-electric"
          >
            OpenCV · Face Detected
          </motion.span>
        )}
      </motion.div>

      <motion.div
        className="absolute"
        animate={{ rotate: 360 }}
        transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
      >
        {orbitIcons.map((icon, i) => {
          const angle = (i / orbitIcons.length) * 360
          return (
            <div
              key={icon.label}
              className="absolute left-1/2 top-1/2"
              style={{ transform: `rotate(${angle}deg) translateX(${RADIUS}px)` }}
            >
              <motion.div
                whileHover={{ scale: 1.4 }}
                className="flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl border text-xs font-bold shadow-lg"
                style={{
                  borderColor: icon.color + '66',
                  background: icon.color + '22',
                  color: icon.color,
                  boxShadow: `0 0 16px ${icon.color}44`,
                  transform: `rotate(-${angle}deg)`,
                }}
              >
                {icon.label}
              </motion.div>
            </div>
          )
        })}
      </motion.div>

      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute h-44 w-44 rounded-full border-2 border-purple-500/20"
          animate={{ scale: [1, 2.5], opacity: [0.5, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, delay: i * 1.1 }}
        />
      ))}
    </div>
  )
}
