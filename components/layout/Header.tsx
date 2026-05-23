'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Route,
  Shield,
  ChevronDown,
  X,
  Menu,
  FileText,
  Workflow,
  BarChart3,
  Lock,
  Database,
  Plug,
  ClipboardList,
} from 'lucide-react'

const functionalityItems = [
  {
    icon: ClipboardList,
    title: 'Gestione Pratiche',
    description: 'Apertura, classificazione e tracciamento stato pratiche',
    href: '/funzionalita#pratiche',
  },
  {
    icon: FileText,
    title: 'Gestione Documentale',
    description: 'Repository centralizzato con versioning e accesso controllato',
    href: '/funzionalita#documentale',
  },
  {
    icon: Workflow,
    title: 'Workflow Operativi',
    description: 'Processi configurabili, approvazioni ed escalation automatiche',
    href: '/funzionalita#workflow',
  },
  {
    icon: BarChart3,
    title: 'Monitoraggio SLA',
    description: 'Dashboard real-time, alert e reportistica scadenze',
    href: '/funzionalita#sla',
  },
  {
    icon: Database,
    title: 'Reportistica & KPI',
    description: 'Cruscotti direzionali, export e dati aggregati',
    href: '/funzionalita#reportistica',
  },
  {
    icon: Lock,
    title: 'Audit Trail',
    description: 'Log completo, immodificabile e conforme alla normativa',
    href: '/funzionalita#audit',
  },
  {
    icon: Plug,
    title: 'Integrazioni',
    description: 'API e connettori per sistemi esistenti e terze parti',
    href: '/funzionalita#integrazioni',
  },
]

const navLinks = [
  { label: 'Prodotto', href: '/prodotto' },
  { label: 'Funzionalità', href: '/funzionalita', hasDropdown: true },
  { label: 'Sicurezza', href: '/sicurezza' },
  { label: 'Documentazione', href: '/documentazione' },
  { label: 'Formazione', href: '/formazione' },
  { label: 'Contatti', href: '/contatti' },
]

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [hoveredLink, setHoveredLink] = useState<string | null>(null)
  const pathname = usePathname()
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setDropdownOpen(false)
  }, [pathname])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-sm shadow-sm border-b border-border'
            : 'bg-white border-b border-border'
        }`}
        style={{ height: '72px' }}
      >
        <div className="container-fixway h-full flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 flex-shrink-0">
            <div className="flex items-center justify-center w-8 h-8 rounded-md bg-primary">
              <Route size={16} color="#F4A261" strokeWidth={2} />
            </div>
            <span className="font-bold text-xl text-primary" style={{ fontFamily: 'var(--font-inter)' }}>
              Fixway
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-0.5">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || pathname.startsWith(link.href + '/')
              if (link.hasDropdown) {
                return (
                  <div key={link.label} className="relative" ref={dropdownRef}>
                    <button
                      className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-text-base hover:text-primary transition-colors relative group"
                      onMouseEnter={() => setDropdownOpen(true)}
                      onClick={() => setDropdownOpen(!dropdownOpen)}
                    >
                      {link.label}
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
                      />
                      <span
                        className="absolute bottom-0 left-4 h-0.5 bg-accent transition-all duration-200"
                        style={{ width: isActive || dropdownOpen ? 'calc(100% - 32px)' : '0' }}
                      />
                    </button>

                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.18 }}
                          className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[580px] bg-white border border-border rounded-lg shadow-card-hover p-4 grid grid-cols-2 gap-1"
                          onMouseLeave={() => setDropdownOpen(false)}
                        >
                          {functionalityItems.map((item) => {
                            const Icon = item.icon
                            return (
                              <Link
                                key={item.title}
                                href={item.href}
                                className="flex items-start gap-3 p-3 rounded-md hover:bg-surface transition-colors group"
                              >
                                <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-md bg-surface group-hover:bg-primary/10 transition-colors mt-0.5">
                                  <Icon size={16} className="text-primary" strokeWidth={1.5} />
                                </div>
                                <div>
                                  <div className="text-sm font-semibold text-text-base group-hover:text-primary transition-colors">
                                    {item.title}
                                  </div>
                                  <div className="text-xs text-text-muted mt-0.5 leading-relaxed">
                                    {item.description}
                                  </div>
                                </div>
                              </Link>
                            )
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              }

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className="relative px-4 py-2 text-sm font-medium text-text-base hover:text-primary transition-colors"
                  onMouseEnter={() => setHoveredLink(link.label)}
                  onMouseLeave={() => setHoveredLink(null)}
                >
                  {link.label}
                  <span
                    className="absolute bottom-0 left-4 h-0.5 bg-accent transition-all duration-200"
                    style={{
                      width: isActive || hoveredLink === link.label ? 'calc(100% - 32px)' : '0',
                    }}
                  />
                </Link>
              )
            })}
          </nav>

          {/* CTA Group */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="#"
              className="text-sm font-medium text-text-muted hover:text-primary transition-colors"
            >
              Accedi
            </Link>
            <Link
              href="/contatti"
              className="btn-primary text-sm"
            >
              Richiedi Demo
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-md hover:bg-surface transition-colors"
            onClick={() => setMobileOpen(true)}
            aria-label="Apri menu"
          >
            <Menu size={22} className="text-primary" />
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] flex flex-col"
            style={{ background: '#1E3A5F' }}
          >
            <div className="flex items-center justify-between px-6 py-5">
              <Link href="/" className="flex items-center gap-2.5">
                <div className="flex items-center justify-center w-8 h-8 rounded-md bg-accent">
                  <Route size={16} color="#1A2332" strokeWidth={2} />
                </div>
                <span className="font-bold text-xl text-white">Fixway</span>
              </Link>
              <button
                onClick={() => setMobileOpen(false)}
                className="w-10 h-10 flex items-center justify-center rounded-md hover:bg-white/10 transition-colors"
                aria-label="Chiudi menu"
              >
                <X size={22} color="white" />
              </button>
            </div>

            <nav className="flex-1 flex flex-col px-6 pt-8 gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-white text-xl font-semibold py-3 border-b border-white/10 hover:text-accent transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="px-6 py-8 flex flex-col gap-3">
              <Link href="#" className="btn-outline-white w-full justify-center">
                Accedi
              </Link>
              <Link href="/contatti" className="btn-primary w-full justify-center">
                Richiedi Demo
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacer */}
      <div style={{ height: '72px' }} />
    </>
  )
}
