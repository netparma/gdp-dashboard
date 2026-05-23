import type { Metadata } from 'next'
import Link from 'next/link'
import {
  BookOpen,
  Settings,
  Code2,
  Shield,
  HelpCircle,
  Compass,
  ArrowRight,
  Search,
} from 'lucide-react'
import Badge from '@/components/ui/Badge'
import CtaSection from '@/components/home/CtaSection'

export const metadata: Metadata = {
  title: 'Documentazione — Fixway',
  description: 'Documentazione tecnica e operativa di Fixway: guide introduttive, manuale operativo, API reference, sicurezza e risoluzione problemi.',
}

const categories = [
  {
    icon: Compass,
    title: 'Guida Introduttiva',
    desc: 'Primi passi, configurazione iniziale e onboarding guidato per nuovi utenti.',
    count: 18,
    color: '#2A7D4F',
  },
  {
    icon: BookOpen,
    title: 'Manuale Operativo',
    desc: 'Documentazione completa di tutte le funzionalità per utenti operativi.',
    count: 34,
    color: '#1E3A5F',
  },
  {
    icon: Settings,
    title: 'Amministrazione',
    desc: 'Configurazione sistema, gestione utenti, workflow e permessi.',
    count: 22,
    color: '#0F4C5C',
  },
  {
    icon: Code2,
    title: 'API & Integrazioni',
    desc: 'Reference API REST, esempi di integrazione e connettori certificati.',
    count: 29,
    color: '#D97706',
  },
  {
    icon: Shield,
    title: 'Sicurezza & Privacy',
    desc: 'GDPR, audit trail, configurazione sicurezza e gestione accessi.',
    count: 15,
    color: '#C0392B',
  },
  {
    icon: HelpCircle,
    title: 'Risoluzione Problemi',
    desc: 'Troubleshooting, FAQ tecniche e guida alla diagnostica.',
    count: 41,
    color: '#5C6B7A',
  },
]

const featured = [
  {
    category: 'Guida Introduttiva',
    catColor: '#2A7D4F',
    date: '15 Mag 2025',
    title: 'Come gestire il primo ciclo di vita di una pratica',
    desc: 'Guida step-by-step dall\'apertura alla chiusura di una pratica sinistro per nuovi operatori.',
  },
  {
    category: 'API & Integrazioni',
    catColor: '#D97706',
    date: '08 Mag 2025',
    title: 'Autenticazione OAuth 2.0 e gestione dei token API',
    desc: 'Come configurare e gestire l\'autenticazione OAuth 2.0 per l\'integrazione con sistemi esterni.',
  },
  {
    category: 'Manuale Operativo',
    catColor: '#1E3A5F',
    date: '02 Mag 2025',
    title: 'Configurazione avanzata dei workflow SLA',
    desc: 'Impostazione di regole SLA personalizzate, escalation automatiche e calendario lavorativo.',
  },
]

const changelog = [
  {
    version: '3.4.0',
    date: 'Maggio 2025',
    items: [
      { type: 'NUOVO', label: 'Modulo reportistica avanzata con export Power BI nativo' },
      { type: 'NUOVO', label: 'Integrazione PEC certificata con provider Aruba e Legalmail' },
      { type: 'MIGLIORATO', label: 'Dashboard SLA con nuovi filtri per area geografica e tratta' },
      { type: 'MIGLIORATO', label: 'Performance ricerca pratiche: riduzione latenza del 40%' },
    ],
  },
  {
    version: '3.3.2',
    date: 'Aprile 2025',
    items: [
      { type: 'CORRETTO', label: 'Risolto problema di sincronizzazione audit trail su failover' },
      { type: 'CORRETTO', label: 'Fix calcolo SLA con calendari lavorativi personalizzati' },
      { type: 'MIGLIORATO', label: 'Ottimizzazione caricamento massivo documenti (bulk upload)' },
    ],
  },
  {
    version: '3.3.0',
    date: 'Marzo 2025',
    items: [
      { type: 'NUOVO', label: 'Modulo formazione integrato con tracking completamento corsi' },
      { type: 'NUOVO', label: 'API v2 con supporto GraphQL per query complesse' },
      { type: 'MIGLIORATO', label: 'Interfaccia mobile completamente rinnovata' },
    ],
  },
]

const typeBadge: Record<string, string> = {
  'NUOVO': '#2A7D4F',
  'MIGLIORATO': '#1E3A5F',
  'CORRETTO': '#D97706',
}

export default function DocumentazionePage() {
  return (
    <>
      {/* Search hero */}
      <section
        className="flex items-center justify-center"
        style={{ background: '#1E3A5F', padding: '80px 0' }}
      >
        <div className="container-fixway text-center">
          <p className="eyebrow mb-4">Knowledge Base</p>
          <h1 className="font-bold text-white mb-6 leading-tight" style={{ fontSize: 'clamp(26px, 3.5vw, 42px)' }}>
            Come possiamo aiutarti?
          </h1>

          {/* Search bar decorativa */}
          <div className="relative max-w-xl mx-auto mb-8">
            <div
              className="flex items-center gap-3 rounded-lg px-5 py-4 bg-white"
              style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.25)' }}
            >
              <Search size={18} className="text-text-muted flex-shrink-0" />
              <span className="text-text-muted text-sm">Cerca articoli, guide, API...</span>
              <span
                className="ml-auto px-2 py-0.5 rounded text-xs mono text-text-muted"
                style={{ background: '#F2F4F7', border: '1px solid #D8DEE8' }}
              >
                ⌘K
              </span>
            </div>
          </div>

          {/* Quick links */}
          <div className="flex flex-wrap gap-2 justify-center">
            {['Apertura pratica', 'Configurazione SLA', 'Export report', 'API REST', 'GDPR', 'Utenti e ruoli'].map((tag) => (
              <button
                key={tag}
                className="px-3 py-1.5 rounded-md text-xs font-medium text-white/70 hover:text-white border border-white/20 hover:border-white/50 transition-all"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section-padding bg-white">
        <div className="container-fixway">
          <div className="text-center mb-12">
            <p className="eyebrow mb-3">Categorie</p>
            <h2 className="font-bold text-dark mb-4" style={{ fontSize: '36px' }}>
              Sfoglia la documentazione
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat) => {
              const Icon = cat.icon
              return (
                <Link
                  key={cat.title}
                  href="#"
                  className="group flex gap-5 p-card rounded-card border border-border bg-white hover:-translate-y-1 transition-all duration-200"
                  style={{ boxShadow: '0 2px 12px rgba(30,58,95,0.06)' }}
                >
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: `${cat.color}14` }}
                  >
                    <Icon size={22} strokeWidth={1.5} style={{ color: cat.color }} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-dark mb-1 group-hover:text-primary transition-colors" style={{ fontSize: '16px' }}>
                      {cat.title}
                    </h3>
                    <p className="text-xs text-text-muted leading-relaxed mb-2">{cat.desc}</p>
                    <span className="mono text-xs" style={{ color: cat.color }}>{cat.count} articoli</span>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured articles */}
      <section className="section-padding" style={{ background: '#F2F4F7' }}>
        <div className="container-fixway">
          <h2 className="font-bold text-dark mb-8 text-center" style={{ fontSize: '28px' }}>
            Articoli in evidenza
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featured.map((art) => (
              <Link
                key={art.title}
                href="#"
                className="group bg-white rounded-card border border-border p-card hover:-translate-y-1 transition-all duration-200"
                style={{ boxShadow: '0 2px 12px rgba(30,58,95,0.06)' }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="px-2 py-0.5 rounded text-xs font-medium text-white"
                    style={{ background: art.catColor }}
                  >
                    {art.category}
                  </span>
                  <span className="text-xs text-text-muted mono">{art.date}</span>
                </div>
                <h3 className="font-semibold text-dark mb-2 group-hover:text-primary transition-colors" style={{ fontSize: '15px', lineHeight: '1.4' }}>
                  {art.title}
                </h3>
                <p className="text-xs text-text-muted leading-relaxed mb-4">{art.desc}</p>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                  Leggi articolo <ArrowRight size={12} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Changelog */}
      <section id="changelog" className="section-padding bg-white">
        <div className="container-fixway max-w-3xl">
          <div className="text-center mb-12">
            <p className="eyebrow mb-3">Release Notes</p>
            <h2 className="font-bold text-dark mb-4" style={{ fontSize: '36px' }}>
              Changelog
            </h2>
            <p className="text-text-muted" style={{ fontSize: '16px' }}>
              Novità, miglioramenti e correzioni di ogni versione di Fixway.
            </p>
          </div>

          <div className="flex flex-col gap-10">
            {changelog.map((release) => (
              <div key={release.version} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div
                    className="w-3 h-3 rounded-full flex-shrink-0 mt-1.5"
                    style={{ background: '#1E3A5F' }}
                  />
                  <div className="w-px flex-1 mt-2" style={{ background: '#D8DEE8' }} />
                </div>
                <div className="flex-1 pb-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span
                      className="px-3 py-1 rounded mono text-sm font-bold text-white"
                      style={{ background: '#1E3A5F' }}
                    >
                      v{release.version}
                    </span>
                    <span className="text-xs text-text-muted">{release.date}</span>
                  </div>
                  <ul className="flex flex-col gap-2.5">
                    {release.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span
                          className="px-1.5 py-0.5 rounded text-xs font-bold text-white flex-shrink-0 mono mt-0.5"
                          style={{ background: typeBadge[item.type] || '#5C6B7A', fontSize: '10px' }}
                        >
                          {item.type}
                        </span>
                        <span className="text-sm text-text-muted">{item.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
