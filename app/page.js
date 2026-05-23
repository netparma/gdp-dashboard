import Link from 'next/link'
import {
  CheckCircle, Clipboard, GitBranch, Folder, Clock, BarChart2, Shield,
  PlayCircle, BookOpen, Headphones, ArrowRight, ChevronRight
} from 'lucide-react'
import DashboardMockup from '@/components/shared/DashboardMockup'
import AuditMockup from '@/components/shared/AuditMockup'
import SectionHeader from '@/components/shared/SectionHeader'

export const metadata = {
  title: 'Fixway — Gestione Strutturata dei Reclami Autostradali',
  description: 'Fixway centralizza pratiche, documenti, workflow e SLA in un\'unica piattaforma operativa per concessionarie autostradali.',
}

const FEATURE_CARDS = [
  { icon: Clipboard,  title: 'Gestione Pratiche',    desc: 'Apertura, classificazione, assegnazione e tracciamento stato in un flusso unico.', href: '/funzionalita#gestione-pratiche' },
  { icon: GitBranch,  title: 'Workflow Operativi',   desc: 'Processi configurabili, approvazioni multi-livello ed escalation automatiche.', href: '/funzionalita#workflow-operativi' },
  { icon: Folder,     title: 'Gestione Documentale', desc: 'Repository centralizzato, versioning documenti e accesso controllato per ruolo.', href: '/funzionalita#gestione-documentale' },
  { icon: Clock,      title: 'Monitoraggio SLA',     desc: 'Dashboard real-time, alert pre-scadenza e reportistica delle performance.', href: '/funzionalita#monitoraggio-sla' },
  { icon: BarChart2,  title: 'Reportistica & KPI',   desc: 'Cruscotti direzionali, export PDF/Excel e distribuzione automatica.', href: '/funzionalita#reportistica-kpi' },
  { icon: Shield,     title: 'Audit Trail',           desc: 'Log completo e immodificabile per la piena conformità normativa.', href: '/funzionalita#audit-trail' },
]

const WORKFLOW_STEPS = [
  { n: 1, label: 'Apertura',        sub: 'Reclamo ricevuto' },
  { n: 2, label: 'Classificazione', sub: 'Tipologia & Priorità SLA', highlight: false },
  { n: 3, label: 'Istruttoria',     sub: 'Documenti & Lavorazione', highlight: true },
  { n: 4, label: 'Validazione',     sub: 'Approvazione Responsabile' },
  { n: 5, label: 'Chiusura',        sub: 'Esito & Archivio' },
]

const SUPPORT_CARDS = [
  {
    icon: PlayCircle,
    title: 'Formazione Online',
    desc: 'Percorsi formativi strutturati per ruolo con attestati di completamento certificati.',
    badge: 'Corsi certificati',
    badgeColor: 'badge-success',
    cta: 'Accedi alla formazione →',
    href: '/formazione',
  },
  {
    icon: BookOpen,
    title: 'Knowledge Base',
    desc: 'Documentazione tecnica e guide operative, aggiornata ad ogni nuova release.',
    badge: 'Sempre aggiornata',
    badgeColor: 'badge-primary',
    cta: 'Consulta la documentazione →',
    href: '/documentazione',
  },
  {
    icon: Headphones,
    title: 'Supporto Tecnico',
    desc: 'Team dedicato per le organizzazioni che hanno adottato Fixway.',
    badge: 'Risposta entro 4h',
    badgeColor: 'badge-accent',
    cta: 'Contatta il supporto →',
    href: '/contatti',
  },
]

export default function HomePage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{ background: 'linear-gradient(135deg, rgba(15,30,50,0.85) 0%, rgba(15,76,92,0.70) 100%), url(/hero-bg.jpg) center/cover no-repeat' }}
      >
        {/* Fallback background */}
        <div className="absolute inset-0 bg-gradient-brand opacity-95 -z-10" />

        <div className="container-main w-full pt-[120px] pb-20 lg:py-0 lg:min-h-screen lg:flex lg:items-center">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center w-full">
            {/* Text */}
            <div className="animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-white/30 rounded-badge mb-6">
                <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
                <span className="font-mono text-[11px] text-white/80 uppercase tracking-wider">Software certificato per infrastrutture autostradali</span>
              </div>

              <h1 className="text-[38px] md:text-[52px] font-bold text-white leading-[1.1] tracking-[-0.02em] mb-5">
                Gestione Strutturata<br />
                dei Reclami Autostradali
              </h1>

              <p className="text-[17px] text-white/80 leading-relaxed max-w-[480px] mb-8">
                Fixway centralizza pratiche, documenti, workflow e SLA in un'unica
                piattaforma operativa progettata per concessionarie e gestori di infrastrutture.
              </p>

              <div className="flex flex-wrap gap-3 mb-8">
                <Link href="/contatti" className="btn-accent text-[16px] py-3 px-6 font-bold">
                  Richiedi una Demo
                </Link>
                <Link href="/prodotto" className="btn-outline text-white text-[16px] py-3 px-6">
                  Scopri il Prodotto <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-white/65">
                {['Conformità GDPR', 'SLA garantiti', 'Audit trail completo'].map((t) => (
                  <span key={t} className="flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-success flex-shrink-0" strokeWidth={2.5} />
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Mockup */}
            <div
              className="hidden lg:block mt-12 lg:mt-0 animate-fade-in-up animate-delay-400"
              style={{ transform: 'perspective(1200px) rotateY(-8deg) rotateX(2deg)' }}
            >
              <DashboardMockup />
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUST BAR ────────────────────────────────────────────────── */}
      <div className="bg-bg-base border-y border-border py-8">
        <div className="container-main">
          <p className="eyebrow text-text-secondary text-center mb-5">
            Utilizzato da concessionarie e gestori infrastrutturali
          </p>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-4">
            {['Autostrade SpA', 'Infrastrutture Viarie', 'Concessioni Sud', 'Rete Autostradale', 'Gestori Nord', 'Via Italia'].map((name) => (
              <div
                key={name}
                className="px-4 py-2 bg-white rounded-[6px] border border-border text-[13px] font-semibold text-text-secondary/50 hover:text-text-secondary transition-colors duration-250 cursor-default select-none"
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── INTRO PRODOTTO ────────────────────────────────────────────── */}
      <section className="bg-white section-padding">
        <div className="container-main">
          <div className="lg:grid lg:grid-cols-2 lg:gap-20 items-center">
            {/* Left */}
            <div>
              <SectionHeader
                eyebrow="Piattaforma Operativa"
                title="Una piattaforma unica per l'intera gestione sinistri e reclami"
                subtitle="Fixway fornisce agli uffici sinistri e alle concessionarie autostradali gli strumenti per gestire ogni pratica con controllo, tracciabilità e conformità normativa."
              />
              <ul className="flex flex-col gap-3 mb-8">
                {[
                  'Centralizzazione pratiche e documenti',
                  'Workflow configurabili per ogni processo',
                  'SLA monitorati in tempo reale',
                  'Tracciabilità completa auditabile',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] text-text-primary">
                    <CheckCircle className="w-4 h-4 text-success mt-0.5 flex-shrink-0" strokeWidth={2.5} />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/prodotto" className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-primary hover:text-secondary transition-colors group">
                Scopri il Prodotto
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

            {/* Right: stat cards */}
            <div className="grid grid-cols-2 gap-4 mt-10 lg:mt-0">
              {[
                { val: '100%', label: 'Tracciabilità pratiche' },
                { val: 'GDPR', label: 'Conformità certificata' },
                { val: 'N+', label: 'Workflow configurabili' },
                { val: 'Multi', label: 'Formati documentali' },
              ].map((s) => (
                <div key={s.label} className="stat-card">
                  <p className="text-[40px] font-bold text-primary leading-tight mb-1">{s.val}</p>
                  <p className="text-[13px] text-text-secondary">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FUNZIONALITÀ CORE ─────────────────────────────────────────── */}
      <section className="bg-white section-padding border-t border-border">
        <div className="container-main">
          <SectionHeader
            centered
            eyebrow="Moduli Operativi"
            title="Tutto ciò di cui hai bisogno per gestire reclami e sinistri"
            subtitle="Dalla ricezione della pratica alla chiusura, ogni fase è supportata da strumenti progettati per l'uso quotidiano."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURE_CARDS.map((card) => {
              const Icon = card.icon
              return (
                <article key={card.title} className="feature-card">
                  <div className="w-10 h-10 rounded-[8px] bg-primary/8 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-primary" strokeWidth={1.75} />
                  </div>
                  <h3 className="text-[18px] font-semibold text-text-primary mb-2">{card.title}</h3>
                  <p className="text-[14px] text-text-secondary leading-relaxed">{card.desc}</p>
                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-1 mt-4 text-[13px] font-semibold text-accent opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                  >
                    Approfondisci <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── DASHBOARD SPOTLIGHT ───────────────────────────────────────── */}
      <section className="bg-gradient-brand section-padding">
        <div className="container-main">
          <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
            {/* Left */}
            <div className="lg:col-span-5 mb-10 lg:mb-0">
              <SectionHeader
                eyebrow="Controllo Operativo"
                title="Controllo operativo in tempo reale"
                subtitle="Monitora lo stato di ogni pratica, rispetta le scadenze SLA e intervieni prima che i problemi diventino critici."
                light
              />
              <ul className="flex flex-col gap-4 mb-8">
                {[
                  'Dashboard SLA real-time aggiornata ogni minuto',
                  'Alert automatici pre-scadenza configurabili',
                  'Assegnazione e escalation con un click',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] text-white/80">
                    <ArrowRight className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/funzionalita" className="btn-outline text-white">
                Vedi tutte le funzionalità
              </Link>
            </div>

            {/* Right: mockup */}
            <div className="lg:col-span-7">
              <DashboardMockup />
            </div>
          </div>
        </div>
      </section>

      {/* ── WORKFLOW RECLAMI ──────────────────────────────────────────── */}
      <section className="bg-bg-base section-padding">
        <div className="container-main">
          <SectionHeader
            centered
            eyebrow="Processo Operativo"
            title="Il ciclo di vita di ogni reclamo, strutturato"
            subtitle="Ogni fase del processo è definita, tracciata e misurabile. Nessuna pratica si perde nel flusso."
          />

          {/* Desktop: horizontal */}
          <div className="hidden md:flex items-start justify-between gap-2 mb-8">
            {WORKFLOW_STEPS.map((step, i) => (
              <div key={step.n} className="flex items-center flex-1">
                <div className={`flex flex-col items-center text-center flex-shrink-0 px-2 ${step.highlight ? 'relative' : ''}`}>
                  {step.highlight && (
                    <div className="absolute -inset-3 border-2 border-accent rounded-card pointer-events-none" />
                  )}
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-[16px] text-white mb-3 relative z-10 ${step.highlight ? 'bg-accent text-text-primary' : 'bg-primary'}`}>
                    {step.n}
                  </div>
                  <p className="font-semibold text-[13px] text-text-primary mb-1">{step.label}</p>
                  <p className="text-[12px] text-text-secondary max-w-[100px]">{step.sub}</p>
                </div>
                {i < WORKFLOW_STEPS.length - 1 && (
                  <div className="flex-1 h-px border-t-2 border-dashed border-border mx-2 mb-6" />
                )}
              </div>
            ))}
          </div>

          {/* Mobile: vertical */}
          <div className="md:hidden flex flex-col gap-6 mb-8">
            {WORKFLOW_STEPS.map((step) => (
              <div key={step.n} className={`flex items-start gap-4 p-4 bg-white rounded-card border ${step.highlight ? 'border-accent' : 'border-border'} shadow-card`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-[16px] flex-shrink-0 ${step.highlight ? 'bg-accent text-text-primary' : 'bg-primary text-white'}`}>
                  {step.n}
                </div>
                <div>
                  <p className="font-semibold text-[15px] text-text-primary">{step.label}</p>
                  <p className="text-[13px] text-text-secondary">{step.sub}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="nota-tecnica max-w-[640px] mx-auto">
            <span className="text-text-secondary">
              {'// Ogni transizione di stato è registrata nell\'audit trail con timestamp e operatore'}
            </span>
          </div>
        </div>
      </section>

      {/* ── SICUREZZA PREVIEW ─────────────────────────────────────────── */}
      <section className="bg-white section-padding">
        <div className="container-main">
          <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-start">
            {/* Left */}
            <div className="lg:col-span-5 mb-10 lg:mb-0">
              <div className="flex flex-wrap gap-2 mb-6">
                {['GDPR 679/2016', 'ISO 27001', 'Audit Trail'].map((b) => (
                  <span key={b} className="badge badge-primary">{b}</span>
                ))}
              </div>
              <SectionHeader
                title="Progettato per la conformità normativa"
                subtitle="Crittografia end-to-end, controllo accessi granulare e log immodificabile: Fixway rispetta le normative più stringenti per la gestione dei dati sensibili."
              />
              <Link href="/sicurezza" className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-primary hover:text-secondary transition-colors group">
                Approfondisci Sicurezza & Compliance
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

            {/* Right: audit mockup */}
            <div className="lg:col-span-7">
              <AuditMockup />
            </div>
          </div>
        </div>
      </section>

      {/* ── FORMAZIONE PREVIEW ────────────────────────────────────────── */}
      <section className="bg-bg-base section-padding">
        <div className="container-main">
          <SectionHeader
            centered
            title="Formazione e supporto inclusi"
            subtitle="Percorsi formativi strutturati per ruolo e documentazione completa per massimizzare l'adozione."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SUPPORT_CARDS.map((card) => {
              const Icon = card.icon
              return (
                <div key={card.title} className="bg-white rounded-card border border-border p-6 shadow-card flex flex-col">
                  <div className="w-12 h-12 rounded-[10px] bg-primary/8 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" strokeWidth={1.75} />
                  </div>
                  <div className="mb-3">
                    <span className={card.badgeColor}>{card.badge}</span>
                  </div>
                  <h3 className="text-[17px] font-semibold text-text-primary mb-2">{card.title}</h3>
                  <p className="text-[14px] text-text-secondary leading-relaxed flex-1">{card.desc}</p>
                  <Link href={card.href} className="inline-flex items-center gap-1.5 mt-5 text-[13px] font-semibold text-primary hover:text-secondary transition-colors group">
                    {card.cta}
                  </Link>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── CTA FINALE ───────────────────────────────────────────────── */}
      <section className="bg-primary section-padding">
        <div className="container-main text-center">
          <h2 className="text-[32px] md:text-[40px] font-bold text-white leading-[1.2] mb-4 max-w-[600px] mx-auto tracking-[-0.02em]">
            Pronto a strutturare la gestione dei reclami nella tua organizzazione?
          </h2>
          <p className="text-[17px] text-white/70 mb-8 max-w-[480px] mx-auto">
            Richiedi una sessione dimostrativa con il nostro team tecnico.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contatti" className="btn-accent text-[16px] py-3 px-8 font-bold">
              Richiedi Demo
            </Link>
            <Link href="/prodotto" className="btn-outline text-white text-[16px] py-3 px-8">
              Scarica la Brochure
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
