'use client'

import { useEffect, useRef } from 'react'

interface AmbientBackgroundProps {
  prefersReducedMotion?: boolean
}

export default function AmbientBackground({ prefersReducedMotion = false }: AmbientBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!canvasRef.current || prefersReducedMotion) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const setCanvasSize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    setCanvasSize()
    window.addEventListener('resize', setCanvasSize)

    // Define gradient orbs
    const orbs = [
      {
        x: 0.15,
        y: 0.2,
        baseX: 0.15,
        baseY: 0.2,
        radius: 300,
        color1: 'rgba(59, 130, 246, 0.15)', // electric blue
        color2: 'rgba(59, 130, 246, 0)',
        speed: 0.0003,
        offset: 0,
      },
      {
        x: 0.85,
        y: 0.3,
        baseX: 0.85,
        baseY: 0.3,
        radius: 400,
        color1: 'rgba(16, 185, 129, 0.12)', // sage green
        color2: 'rgba(16, 185, 129, 0)',
        speed: 0.0004,
        offset: Math.PI * 0.5,
      },
      {
        x: 0.5,
        y: 0.7,
        baseX: 0.5,
        baseY: 0.7,
        radius: 350,
        color1: 'rgba(99, 102, 241, 0.1)', // indigo
        color2: 'rgba(99, 102, 241, 0)',
        speed: 0.00035,
        offset: Math.PI,
      },
    ]

    let animationFrame: number
    let time = 0

    const animate = () => {
      time += 16

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      orbs.forEach((orb) => {
        const phase = time * orb.speed + orb.offset
        
        // Subtle circular motion
        const offsetX = Math.sin(phase) * 50
        const offsetY = Math.cos(phase * 0.7) * 50
        
        const x = orb.baseX * canvas.width + offsetX
        const y = orb.baseY * canvas.height + offsetY

        // Create radial gradient
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, orb.radius)
        gradient.addColorStop(0, orb.color1)
        gradient.addColorStop(1, orb.color2)

        ctx.fillStyle = gradient
        ctx.fillRect(0, 0, canvas.width, canvas.height)
      })

      animationFrame = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(animationFrame)
      window.removeEventListener('resize', setCanvasSize)
    }
  }, [prefersReducedMotion])

  if (prefersReducedMotion) {
    return (
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-[15%] left-[15%] w-[600px] h-[600px] rounded-full bg-electric-blue/10 blur-[120px]" />
        <div className="absolute top-[30%] right-[15%] w-[800px] h-[800px] rounded-full bg-sage-green/8 blur-[150px]" />
        <div className="absolute bottom-[20%] left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-indigo-500/8 blur-[140px]" />
      </div>
    )
  }

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10"
      style={{ filter: 'blur(80px)' }}
    />
  )
}
