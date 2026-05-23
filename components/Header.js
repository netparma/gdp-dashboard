'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown, Menu, X, Shield, Route } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Prodotto', href: '/prodotto' },
  {
    label: 'Funzionalità', href: '/funzionalita', dropdown: [
      { label: 'Gestione Pratiche', desc: 'Apertura, classificazione, assegnazione', href: '/funzionalita#gestione-pratiche' },
      { label: 'Gestione Documentale', desc: 'Repository centralizzato, versioning', href: '/funzionalita#gestione-documentale' },
      { label: 'Workflow Operativi', desc: 'Processi configurabili, escalation', href: '/funzionalita#workflow-operativi' },
      { label: 'Monitoraggio SLA', desc: 'Dashboard real-time, alert, reportistica', href: '/funzionalita#monitoraggio-sla' },
      { label: 'Reportistica & KPI', desc: 'Cruscotti direzionali, export dati', href: '/funzionalita#reportistica-kpi' },
      { label: 'Audit Trail', desc: 'Log completo immodificabile, compliance', href: '/funzionalita#audit-trail' },
      { label: 'Integrazioni', desc: 'API REST, SSO, connettori documentali', href: '/funzionalita#integrazioni' },
    ]
  },
  { label: 'Sicurezza', href: '/sicurezza' },
  { label: 'Docs', href: '/documentazione' },
  { label: 'Formazione', href: '/formazione' },
  { label: 'Contatti', href: '/contatti' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef(null)
  const dropdownTimeout = useRef(null)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setDropdownOpen(false)
  }, [pathname])

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') { setDropdownOpen(false); setMobileOpen(false) } }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [])

  const handleDropdownEnter = () => {
    clearTimeout(dropdownTimeout.current)
    setDropdownOpen(true)
  }

  const handleDropdownLeave = () => {
    dropdownTimeout.current = setTimeout(() => setDropdownOpen(false), 150)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-[72px] transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-[8px] shadow-header border-b border-border'
          : 'bg-white border-b border-border'
      }`}
      role="banner"
    >
      <div className="container-main h-full flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group" aria-label="Fixway — Home">
          <div className="w-8 h-8 bg-gradient-brand rounded-[6px] flex items-center justify-center flex-shrink-0">
            <Shield className="w-4 h-4 text-accent" strokeWidth={2.5} />
          </div>
          <span className="font-bold text-[20px] text-primary tracking-tight">Fixway</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1" role="navigation" aria-label="Navigazione principale">
          {NAV_LINKS.map((link) =>
            link.dropdown ? (
              <div
                key={link.label}
                className="relative"
                ref={dropdownRef}
                onMouseEnter={handleDropdownEnter}
                onMouseLeave={handleDropdownLeave}
              >
                <button
                  className={`flex items-center gap-1 px-3 py-2 text-[14px] font-medium transition-colors duration-150 rounded-[4px] hover:text-primary group ${
                    pathname === link.href ? 'text-primary' : 'text-text-primary'
                  }`}
                  aria-expanded={dropdownOpen}
                  aria-haspopup="true"
                >
                  {link.label}
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
                    strokeWidth={2}
                  />
                  <span
                    className={`absolute bottom-0 left-3 right-3 h-[2px] bg-accent transition-all duration-200 origin-left ${
                      pathname === link.href ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </button>

                {dropdownOpen && (
                  <div
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-[500px] bg-white rounded-card shadow-card-elevated border border-border p-4 grid grid-cols-2 gap-1"
                    onMouseEnter={handleDropdownEnter}
                    onMouseLeave={handleDropdownLeave}
                    role="menu"
                  >
                    {link.dropdown.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        className="flex flex-col gap-0.5 px-3 py-2.5 rounded-[6px] hover:bg-bg-base transition-colors duration-150 group"
                        role="menuitem"
                      >
                        <span className="text-[14px] font-medium text-text-primary group-hover:text-primary">{item.label}</span>
                        <span className="text-[12px] text-text-secondary">{item.desc}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className={`relative px-3 py-2 text-[14px] font-medium transition-colors duration-150 rounded-[4px] group ${
                  pathname === link.href ? 'text-primary' : 'text-text-primary hover:text-primary'
                }`}
                aria-current={pathname === link.href ? 'page' : undefined}
              >
                {link.label}
                <span
                  className={`absolute bottom-0 left-3 right-3 h-[2px] bg-accent transition-all duration-200 origin-left ${
                    pathname === link.href ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </Link>
            )
          )}
        </nav>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/contatti"
            className="text-[14px] font-medium text-primary hover:text-secondary transition-colors duration-150"
          >
            Accedi
          </Link>
          <Link href="/contatti" className="btn-primary text-[14px] py-2 px-4">
            Richiedi Demo
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden p-2 rounded-[6px] text-text-primary hover:bg-bg-base transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Chiudi menu' : 'Apri menu'}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 top-[72px] bg-primary z-40 overflow-y-auto" role="dialog" aria-modal="true" aria-label="Menu di navigazione">
          <nav className="flex flex-col p-6 gap-2">
            {NAV_LINKS.map((link) => (
              <div key={link.label}>
                <Link
                  href={link.href}
                  className="block py-3 text-[18px] font-medium text-white border-b border-white/10 hover:text-accent transition-colors duration-150"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
                {link.dropdown && (
                  <div className="pl-4 flex flex-col gap-1 mt-1">
                    {link.dropdown.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        className="py-2 text-[15px] text-white/70 hover:text-white transition-colors"
                        onClick={() => setMobileOpen(false)}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="mt-8 pt-6 border-t border-white/20">
              <Link
                href="/contatti"
                className="block w-full text-center py-4 bg-accent text-text-primary font-bold text-[16px] rounded-[6px]"
                onClick={() => setMobileOpen(false)}
              >
                Richiedi Demo
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
