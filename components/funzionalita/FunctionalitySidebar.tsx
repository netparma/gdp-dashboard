'use client'

import { useState, useEffect } from 'react'

const modules = [
  { id: 'pratiche', label: 'Gestione Pratiche' },
  { id: 'documentale', label: 'Gestione Documentale' },
  { id: 'workflow', label: 'Workflow Operativi' },
  { id: 'sla', label: 'Monitoraggio SLA' },
  { id: 'reportistica', label: 'Reportistica & KPI' },
  { id: 'audit', label: 'Audit Trail' },
  { id: 'integrazioni', label: 'Integrazioni' },
]

export default function FunctionalitySidebar() {
  const [activeId, setActiveId] = useState('pratiche')

  useEffect(() => {
    const observers: IntersectionObserver[] = []

    modules.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (!el) return
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveId(id)
        },
        { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
      )
      observer.observe(el)
      observers.push(observer)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 90
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  return (
    <nav className="hidden lg:block sticky top-24 self-start">
      <p className="text-xs font-semibold uppercase tracking-widest text-text-muted mb-4">
        Moduli
      </p>
      <ul className="flex flex-col gap-0.5">
        {modules.map(({ id, label }) => {
          const isActive = activeId === id
          return (
            <li key={id}>
              <button
                onClick={() => scrollTo(id)}
                className="w-full text-left px-3 py-2.5 rounded-md text-sm transition-all"
                style={{
                  borderLeft: isActive ? '3px solid #F4A261' : '3px solid transparent',
                  color: isActive ? '#1E3A5F' : '#5C6B7A',
                  fontWeight: isActive ? '600' : '400',
                  background: isActive ? '#F2F4F7' : 'transparent',
                }}
              >
                {label}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
