import { motion } from 'framer-motion'
import { PROFILE_IMAGE, PROFILE_NAME } from '../constants/profile'

interface ProfileAvatarProps {
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'hero'
  showRing?: boolean
  showScan?: boolean
  className?: string
}

const sizeMap = {
  sm: { outer: 'h-9 w-9', img: 'h-8 w-8' },
  md: { outer: 'h-12 w-12', img: 'h-11 w-11' },
  lg: { outer: 'h-[7.5rem] w-[7.5rem]', img: 'h-28 w-28' },
  xl: { outer: 'h-40 w-40', img: 'h-[9.5rem] w-[9.5rem]' },
  hero: { outer: 'h-48 w-48 sm:h-56 sm:w-56', img: 'h-[11.5rem] w-[11.5rem] sm:h-[13.5rem] sm:w-[13.5rem]' },
}

export default function ProfileAvatar({
  size = 'md',
  showRing = true,
  showScan = false,
  className = '',
}: ProfileAvatarProps) {

  const s = sizeMap[size]

  return (
    <div className={`relative inline-flex ${className}`}>
      <div
        className={`relative flex items-center justify-center rounded-full ${s.outer} ${
          showRing
            ? 'bg-gradient-to-r from-cyan-electric via-purple-500 to-pink-500 p-[3px] shadow-xl shadow-purple-500/30'
            : ''
        }`}
      >
        <motion.div
          whileHover={{ scale: 1.04 }}
          className={`relative overflow-hidden rounded-full border border-white/20 bg-obsidian ${s.img}`}
        >
          <img
            src={PROFILE_IMAGE}
            alt={PROFILE_NAME}
            className="h-full w-full object-cover object-center"
            loading="eager"
          />

          {showScan && (
            <motion.div
              className="pointer-events-none absolute inset-x-0 h-1/3 bg-gradient-to-b from-cyan-electric/50 via-purple-500/30 to-transparent"
              animate={{ top: ['-33%', '100%'] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            />
          )}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/40 via-transparent to-cyan-electric/5" />
        </motion.div>

      </div>
    </div>
  )
}
