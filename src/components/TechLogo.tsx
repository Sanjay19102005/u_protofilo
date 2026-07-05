import { useState } from 'react'
import { motion } from 'framer-motion'

interface TechLogoProps {
  name: string
  logo: string
  color: string
  size?: number
}

export default function TechLogo({ name, logo, color, size = 28 }: TechLogoProps) {
  const [loaded, setLoaded] = useState(false)
  const [error, setError] = useState(false)

  return (
    <motion.div
      whileHover={{ rotate: [0, -8, 8, 0], scale: 1.15 }}
      transition={{ duration: 0.5 }}
      className="relative flex items-center justify-center rounded-xl p-1.5"
      style={{
        background: `linear-gradient(135deg, ${color}22, ${color}08)`,
        border: `1px solid ${color}44`,
      }}
    >
      {!loaded && !error && (
        <div
          className="animate-pulse rounded-md bg-white/10"
          style={{ width: size, height: size }}
        />
      )}
      {error ? (
        <span className="text-xs font-bold" style={{ color }}>{name.slice(0, 2)}</span>
      ) : (
        <img
          src={logo}
          alt={name}
          width={size}
          height={size}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          className={`object-contain transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          style={{ width: size, height: size }}
        />
      )}
    </motion.div>
  )
}
