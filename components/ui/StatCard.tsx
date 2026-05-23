'use client'

import { useEffect, useRef, useState } from 'react'

interface StatCardProps {
  value: string
  label: string
  prefix?: string
  suffix?: string
  animateNumber?: boolean
  targetNumber?: number
}

export default function StatCard({
  value,
  label,
  prefix = '',
  suffix = '',
  animateNumber = false,
  targetNumber,
}: StatCardProps) {
  const [displayValue, setDisplayValue] = useState(animateNumber ? '0' : value)
  const [hasAnimated, setHasAnimated] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!animateNumber || !targetNumber || hasAnimated) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasAnimated(true)
          const duration = 1200
          const start = performance.now()
          const animate = (now: number) => {
            const elapsed = now - start
            const progress = Math.min(elapsed / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            const current = Math.round(eased * targetNumber)
            setDisplayValue(current.toString())
            if (progress < 1) requestAnimationFrame(animate)
          }
          requestAnimationFrame(animate)
        }
      },
      { threshold: 0.3 }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [animateNumber, targetNumber, hasAnimated])

  return (
    <div
      ref={ref}
      className="bg-white border border-border rounded-card p-card"
      style={{ boxShadow: '0 2px 12px rgba(30,58,95,0.08)' }}
    >
      <div
        className="font-bold leading-none mb-2"
        style={{ fontSize: '48px', color: '#1E3A5F', fontFamily: 'var(--font-inter)' }}
      >
        {prefix}{animateNumber ? displayValue : value}{suffix}
      </div>
      <div className="text-xs text-text-muted font-medium uppercase tracking-wide">
        {label}
      </div>
    </div>
  )
}
