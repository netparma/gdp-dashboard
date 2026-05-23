import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ChevronRight,
  Clock,
  BookOpen,
  Award,
  Users,
  Calendar,
  ArrowRight,
  Star,
} from 'lucide-react'
import Badge from '@/components/ui/Badge'
import TrainingFAQ from '@/components/formazione/TrainingFAQ'
import CtaSection from '@/components/home/CtaSection'

export const metadata: Metadata = {
  title: 'Formazione — Fixway',
  description: 'Percorsi di formazione certificati per operatori sinistri, responsabili ufficio e amministratori di sistema. Corsi self-paced e sessioni live con attestato.',
}

const paths = [
  {
    title: 'Operatori Sinistri',
    icon: Users,
    level: 'Base → Avanzato',
    duration: '14h',
    modules: 8,
    target: 'Operatori ufficio sinistri',
    items: [
      'Introduzione alla piattaforma e navigazione',
      'Apertura e classificazione pratiche',
      'Gestione documentale e caricamento file',
      'Workflow operativi e transizioni di stato',
      'Comunicazioni con il reclamante',
      'Monitoraggio scadenze SLA',
      'Ricerca e filtraggio pratiche',
      'Export e reportistica individuale',
    ],
    color: '#1E3A5F',
  },
  {
    title: 'Responsabili Ufficio',
    icon: Star,
    level: 'Intermedio',
    duration: '8h',
    modules: 5,
    target: 'Responsabili e coordinatori',
    items: [
      'Dashboard KPI e monitoraggio team',
      'Assegnazione e distribuzione carichi',
      'Validazione pratiche e approvazioni',
      'Gestione escalation e priorità',
      'Report settimanali e mensili',
    ],
    color: '#0F4C5C',
    highlight: true,
  },
  {
    title: 'Amministratori di Sistema',
    icon: BookOpen,
    level: 'Avanzato',
    duration: '12h',
    modules: 7,
    target: 'Responsabili IT e system admin',
    items: [
      'Configurazione tenant e parametri globali',
      'Gestione utenti, ruoli e permessi',
      'Configurazione workflow e regole SLA',
      'Gestione integrazioni e API',
      'Log di sistema e monitoraggio',
      'Backup e procedure di recovery',
      'Aggiornamenti e gestione versioni',
    ],
    color: '#1A2332',
  },
]

const courses = [
  { title: 'Fondamentali della gestione pratiche', duration: '2h 30m', level: 'Base', module: 'Pratiche', desc: 'Apertura, classificazione e assegnazione pratiche sinistro.' },
  { title: 'Workflow operativi avanzati', duration: '3h', level: 'Avanzato', module: 'Workflow', desc: 'Configurazione workflow, condizioni e azioni automatiche.' },
  { title: 'Monitoraggio SLA e gestione scadenze', duration: '1h 45m', level: 'Intermedio', module: 'SLA', desc: 'Dashboard SLA, alert e gestione delle priorità.' },
  { title: 'Gestione documentale e archiviazione', duration: '2h', level: 'Base', module: 'Documentale', desc: 'Caricamento, classificazione e gestione versioni documenti.' },
  { title: 'Reportistica e analisi KPI', duration: '2h 15m', level: 'Intermedio', module: 'Reportistica', desc: 'Cruscotti direzionali, export e interpretazione dati.' },
  { title: 'Sicurezza, GDPR e audit trail', duration: '1h 30m', level: 'Avanzato', module: 'Sicurezza', desc: 'Conformità normativa, gestione dati e log di audit.' },
  { title: 'Integrazioni API e connettori', duration: '3h 30m', level: 'Avanzato', module: 'API', desc: 'REST API, autenticazione OAuth e integrazioni pratiche.' },
  { title: 'Amministrazione utenti e RBAC', duration: '1h 45m', level: 'Avanzato', module: 'Admin', desc: 'Gestione ruoli, permessi granulari e politiche accesso.' },
]

const levelColor: Record<string, string> = {
  Base: '#2A7D4F',
  Intermedio: '#D97706',
  Avanzato: '#1E3A5F',
}

const webinars = [
  {
    date: '10 Giugno 2025',
    day: '10',
    month: 'GIU',
    title: 'Novità Fixway 3.4: Nuove funzionalità reportistica',
    speaker: 'Team Fixway Product',
    duration: '1h',
    seats: '24 posti disponibili',
  },
  {
    date: '18 Giugno 2025',
    day: '18',
    month: 'GIU',
    title: 'Best practice gestione SLA in concessionaria',
    speaker: 'Dott. M. Ferretti — Esperto di settore',
    duration: '1h 30m',
    seats: '18 posti disponibili',
  },
  {
    date: '02 Luglio 2025',
    day: '02',
    month: 'LUG',
    title: 'Integrazioni API: connettere Fixway a sistemi ERP',
    speaker: 'Team Fixway Integrations',
    duration: '2h',
    seats: '30 posti disponibili',
  },
]

export default function FormazionePage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative flex items-end"
        style={{
          height: '400px',
          background: 'linear-gradient(135deg, #0F1E32 0%, #1E3A5F 60%, #0F4C5C 100%)',
        }}
      >
        <div className="absolute inset-0" style={{ background: 'rgba(15,30,50,0.5)' }} />
        <div className="container-fixway relative z-10 pb-12">
          <nav className="flex items-center gap-2 text-xs text-white/50 mb-5 mono">
            <Link href="/" className="hover:text-white/80 transition-colors">Home</Link>
            <ChevronRight size={12} />
            <span className="text-white/70">Formazione</span>
          </nav>
          <p className="eyebrow mb-3">Formazione</p>
          <h1
            className="font-bold text-white mb-5 leading-tight"
            style={{ fontSize: 'clamp(26px, 3.5vw, 42px)', maxWidth: '600px' }}
          >
            Percorsi formativi certificati per ogni ruolo
          </h1>
          <div className="flex flex-wrap gap-3">
            <Badge variant="outline"><Award size={12} /> Corsi certificati</Badge>
            <Badge variant="outline"><BookOpen size={12} /> Attestati digitali</Badge>
            <Badge variant="outline"><Users size={12} /> Percorsi per ruolo</Badge>
          </div>
        </div>
      </section>

      {/* Percorsi */}
      <section className="section-padding bg-white">
        <div className="container-fixway">
          <div className="text-center mb-12">
            <p className="eyebrow mb-3">Percorsi Formativi</p>
            <h2 className="font-bold text-dark mb-4" style={{ fontSize: '36px' }}>
              Un percorso per ogni profilo utente
            </h2>
            <p className="text-text-muted mx-auto" style={{ fontSize: '17px', maxWidth: '560px' }}>
              Ogni percorso è strutturato sulle competenze richieste dal ruolo operativo, con progressione modulare e verifica degli apprendimenti.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {paths.map((path) => {
              const Icon = path.icon
              return (
                <div
                  key={path.title}
                  className="rounded-card border overflow-hidden"
                  style={{
                    borderColor: path.highlight ? path.color : '#D8DEE8',
                    boxShadow: path.highlight ? `0 8px 32px rgba(${path.color === '#0F4C5C' ? '15,76,92' : '30,58,95'},0.15)` : '0 2px 12px rgba(30,58,95,0.08)',
                  }}
                >
                  {/* Card header */}
                  <div className="p-6" style={{ background: path.color }}>
                    <div
                      className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                      style={{ background: 'rgba(255,255,255,0.12)' }}
                    >
                      <Icon size={22} color="white" strokeWidth={1.5} />
                    </div>
                    <h3 className="font-bold text-white mb-1" style={{ fontSize: '20px' }}>{path.title}</h3>
                    <p className="text-white/60 text-xs">{path.target}</p>
                  </div>

                  {/* Card body */}
                  <div className="p-6 bg-white">
                    <div className="flex gap-4 mb-5">
                      <div className="flex items-center gap-1.5 text-xs text-text-muted">
                        <Clock size={13} className="text-text-muted" />
                        {path.duration}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-text-muted">
                        <BookOpen size={13} className="text-text-muted" />
                        {path.modules} moduli
                      </div>
                      <div className="text-xs text-text-muted">{path.level}</div>
                    </div>

                    <ul className="flex flex-col gap-2 mb-6">
                      {path.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5" style={{ background: path.color }} />
                          <span className="text-xs text-text-muted">{item}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href="/contatti"
                      className="inline-flex items-center gap-2 text-sm font-semibold transition-colors"
                      style={{ color: path.color }}
                    >
                      Inizia il percorso <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Catalogo corsi */}
      <section className="section-padding" style={{ background: '#F2F4F7' }}>
        <div className="container-fixway">
          <div className="text-center mb-12">
            <p className="eyebrow mb-3">Catalogo</p>
            <h2 className="font-bold text-dark mb-4" style={{ fontSize: '36px' }}>
              Catalogo corsi disponibili
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {courses.map((course) => (
              <div
                key={course.title}
                className="flex gap-5 bg-white rounded-card border border-border p-5"
                style={{ boxShadow: '0 2px 12px rgba(30,58,95,0.06)' }}
              >
                {/* Thumbnail placeholder */}
                <div
                  className="w-20 h-16 rounded-md flex-shrink-0"
                  style={{ background: '#F2F4F7', border: '1px solid #D8DEE8' }}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                    <span
                      className="px-2 py-0.5 rounded text-xs font-medium text-white"
                      style={{ background: levelColor[course.level] }}
                    >
                      {course.level}
                    </span>
                    <span
                      className="px-2 py-0.5 rounded text-xs font-medium text-text-muted"
                      style={{ background: '#F2F4F7', border: '1px solid #D8DEE8' }}
                    >
                      {course.module}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-text-muted ml-auto">
                      <Clock size={11} />
                      {course.duration}
                    </span>
                  </div>
                  <h4 className="font-semibold text-dark mb-1" style={{ fontSize: '14px', lineHeight: '1.4' }}>
                    {course.title}
                  </h4>
                  <p className="text-xs text-text-muted">{course.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Webinar */}
      <section className="section-padding bg-white">
        <div className="container-fixway">
          <div className="text-center mb-12">
            <p className="eyebrow mb-3">Prossimi eventi</p>
            <h2 className="font-bold text-dark mb-4" style={{ fontSize: '36px' }}>
              Webinar e sessioni live
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {webinars.map((w) => (
              <div
                key={w.title}
                className="bg-white rounded-card border border-border p-card"
                style={{ boxShadow: '0 2px 12px rgba(30,58,95,0.08)' }}
              >
                {/* Date badge */}
                <div
                  className="inline-flex flex-col items-center px-4 py-3 rounded-md mb-5"
                  style={{ background: '#1E3A5F' }}
                >
                  <span className="mono text-2xl font-bold text-white leading-none">{w.day}</span>
                  <span className="mono text-xs text-accent uppercase tracking-widest">{w.month}</span>
                </div>

                <h3 className="font-semibold text-dark mb-3" style={{ fontSize: '15px', lineHeight: '1.4' }}>
                  {w.title}
                </h3>
                <div className="flex flex-col gap-1.5 mb-5">
                  <p className="text-xs text-text-muted">{w.speaker}</p>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 text-xs text-text-muted">
                      <Clock size={11} />
                      {w.duration}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-success">
                      <Calendar size={11} />
                      {w.seats}
                    </span>
                  </div>
                </div>
                <button className="btn-outline-primary text-xs w-full justify-center">
                  Registrati al webinar
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TrainingFAQ />
      <CtaSection />
    </>
  )
}
