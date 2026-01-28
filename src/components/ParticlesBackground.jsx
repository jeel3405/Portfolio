import { useEffect, useState, useMemo } from 'react'
import { motion } from 'framer-motion'

const ParticlesBackground = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const particles = useMemo(() => {
    return Array.from({ length: 60 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 20,
      duration: 15 + Math.random() * 15,
      size: 3 + Math.random() * 6,
      type: ['primary', 'secondary', 'accent'][Math.floor(Math.random() * 3)],
    }))
  }, [])

  const orbs = [
    { size: 400, color: 'primary', top: '10%', left: '10%', delay: 0 },
    { size: 300, color: 'secondary', top: '60%', right: '10%', delay: 2 },
    { size: 350, color: 'accent', bottom: '10%', left: '30%', delay: 4 },
  ]

  return (
    <>
      {/* Gradient Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        {orbs.map((orb, index) => (
          <motion.div
            key={index}
            className={`orb orb-${orb.color}`}
            style={{
              width: orb.size,
              height: orb.size,
              top: orb.top,
              left: orb.left,
              right: orb.right,
              bottom: orb.bottom,
            }}
            animate={{
              x: mousePosition.x * (index + 1) * 0.5,
              y: mousePosition.y * (index + 1) * 0.5,
            }}
            transition={{ type: 'spring', stiffness: 50, damping: 30 }}
          />
        ))}
      </div>

      {/* Floating Particles */}
      <div className="particles">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className={`particle particle-${particle.type}`}
            style={{
              left: `${particle.left}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animationDelay: `${particle.delay}s`,
              animationDuration: `${particle.duration}s`,
            }}
          />
        ))}
      </div>

      {/* Grid Pattern Overlay */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(99, 102, 241, 0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99, 102, 241, 0.5) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px',
        }}
      />
    </>
  )
}

export default ParticlesBackground
