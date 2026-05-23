'use client'
import { useState } from 'react'
import Link from 'next/link'
import { User, Briefcase, Settings, ChevronDown, ChevronRight } from 'lucide-react'
import SectionHeader from '@/components/shared/SectionHeader'

const PERCORSI = [
  {
    icon: User,
    title: 'Percorso Operatori',
    level: 'Base → Intermedio',
    modules: 6,
    hours: '~4h totali',
    target: 'Addetti gestione pratiche, operatori sinistri',
    items: [
      'Introduzione a Fixway',
      'Gestione pratiche quotidiana',
      'Caricamento e gestione documenti',
      'Utilizzo dei filtri e ricerca',
      'Monitoraggio SLA personale',
      'Notifiche e comunicazioni',
    ],
  },
  {
    icon: Briefcase,
    title: 'Percorso Responsabili',
    level: 'Intermedio',
    modules: 5,
    hours: '~3h totali',
    target: 'Team leader, responsabili ufficio sinistri',
    items: [
      'Dashboard supervisione',
      'Assegnazione e bilanciamento carico',
      'Monitoraggio SLA di team',
      'Reportistica operativa',
      'Gestione escalation',
    ],
  },
  {
    icon: Settings,
    title: 'Percorso Amministratori',
    level: 'Avanzato',
    modules: 7,
    hours: '~6h totali',
    target: 'IT admin, system administrator',
    items: [
      'Configurazione sistema',
      'Gestione utenti e ruoli',
      'Configurazione workflow',
      'Integrazioni e API',
      'Sicurezza e accessi',
      'Backup e manutenzione',
      'Audit e compliance',
    ],
  },
]

const CORSI = [
  { title: 'Monitoraggio SLA — Guida avanzata', level: 'Avanzato', module: 'SLA', roles: 'Operatori, Responsabili', duration: '45 min' },
  { title: 'Configurare i workflow per tipologia reclamo', level: 'Intermedio', module: 'Workflow', roles: 'Responsabili, IT Admin', duration: '60 min' },
  { title: 'Audit Trail: interpretazione e export', level: 'Avanzato', module: 'Admin', roles: 'IT Admin, Legale', duration: '30 min' },
  { title: 'Primo accesso e configurazione iniziale', level: 'Base', module: 'Pratiche', roles: 'Tutti i ruoli', duration: '20 min' },
  { title: 'Reportistica KPI per la direzione', level: 'Intermedio', module: 'Report', roles: 'Responsabili, Direzione', duration: '35 min' },
  { title: 'Integrazione SSO con Active Directory', level: 'Avanzato', module: 'Admin', roles: 'IT Admin', duration: '50 min' },
]

const WEBINAR = [
  { date: '18 Feb 2025', title: 'Novità Fixway v2.4 — Audit Trail e API', duration: '60 min', seats: '42 / 100' },
  { date: '25 Feb 2025', title: 'Workshop: Configurazione workflow avanzata', duration: '90 min', seats: '28 / 60' },
  { date: '05 Mar 2025', title: 'Sessione Q&A con il team tecnico', duration: '45 min', seats: '71 / 100' },
]

const FAQ_ITEMS = [
  { q: 'Come accedo ai corsi formativi?', a: 'Accedi con le tue credenziali Fixway alla sezione Formazione del portale dedicato. Il percorso assegnato al tuo ruolo è disponibile immediatamente.' },
  { q: 'I corsi sono disponibili in italiano?', a: 'Sì, tutti i materiali formativi sono in italiano. È possibile richiedere sottotitoli o trascrizioni per esigenze di accessibilità.' },
  { q: 'Come ottengo l\'attestato di completamento?', a: 'L\'attestato viene generato automaticamente al completamento di tutti i moduli del percorso, con quiz finale. È scaricabile in PDF e verificabile tramite QR code.' },
  { q: 'Posso seguire i corsi offline?', a: 'La maggior parte dei corsi è disponibile online. Per sessioni offline, è possibile richiedere il pacchetto materiali tramite il portale di supporto.' },
  { q: 'Il percorso formativo è incluso nella licenza?', a: 'Il percorso standard per il ruolo assegnato è incluso. Corsi aggiuntivi e sessioni live dedicate sono disponibili come add-on.' },
  { q: 'Posso assegnare corsi ai miei collaboratori?', a: 'Il responsabile IT o l\'amministratore del sistema può assegnare percorsi e singoli corsi ai collaboratori dalla sezione Amministrazione.' },
]

const levelStyle = {
  'Base': 'badge-success',
  'Intermedio': 'badge-primary',
  'Avanzato': 'bg-text-primary text-white border-transparent',
}

export default function FormazionePage() {
  const [openFaq, setOpenFaq] = useState(null)

  return (
    <>
      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <section className="bg-gradient-brand pt-[72px]" style={{ minHeight: '360px' }}>
        <div className="container-main py-16 text-center">
          <h1 className="text-[38px] md:text-[48px] font-bold text-white leading-[1.1] tracking-[-0.02em] mb-4">
            Formazione certificata Fixway
          </h1>
          <p className="text-[18px] text-white/80 mb-8 max-w-[560px] mx-auto">
            Percorsi formativi strutturati per ruolo, con attestati di completamento e materiali sempre aggiornati.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {['Corsi certificati', 'Attestati di completamento', 'Percorsi per ruolo'].map((b) => (
              <span key={b} className="compliance-badge">{b}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── PERCORSI FORMATIVI ────────────────────────────────────────── */}
      <section className="bg-bg-base section-padding">
        <div className="container-main">
          <SectionHeader
            centered
            eyebrow="Percorsi"
            title="Formazione strutturata per ruolo"
            subtitle="Ogni percorso è calibrato sulle responsabilità operative di chi utilizzerà Fixway ogni giorno."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PERCORSI.map((p) => {
              const Icon = p.icon
              return (
                <div key={p.title} className="bg-white rounded-card border border-border p-6 shadow-card flex flex-col">
                  <div className="w-12 h-12 rounded-[10px] bg-primary/8 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" strokeWidth={1.75} />
                  </div>
                  <h3 className="text-[18px] font-semibold text-text-primary mb-2">{p.title}</h3>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="badge badge-primary text-[10px]">{p.level}</span>
                    <span className="text-[12px] text-text-secondary font-mono">{p.modules} moduli · {p.hours}</span>
                  </div>
                  <ul className="flex flex-col gap-2 mb-5 flex-1">
                    {p.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-[13px] text-text-secondary">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary/40 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="text-[12px] text-text-secondary/70 italic mb-4">Target: {p.target}</p>
                  <Link href="/contatti" className="btn-primary w-full justify-center">
                    Inizia il percorso
                  </Link>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── CATALOGO CORSI ────────────────────────────────────────────── */}
      <section className="bg-white section-padding">
        <div className="container-main">
          <div className="lg:grid lg:grid-cols-12 lg:gap-10">
            {/* Sidebar filtri */}
            <aside className="lg:col-span-3 mb-8 lg:mb-0">
              <div className="bg-bg-base rounded-card border border-border p-5 sticky top-[88px]">
                <p className="eyebrow text-text-secondary mb-4">Filtri</p>
                {[
                  { group: 'Ruolo', items: ['Operatori', 'Responsabili', 'Amministratori', 'Direzione'] },
                  { group: 'Livello', items: ['Base', 'Intermedio', 'Avanzato'] },
                  { group: 'Modulo', items: ['Pratiche', 'Documenti', 'SLA', 'Report', 'Admin'] },
                ].map((group) => (
                  <div key={group.group} className="mb-5">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-text-secondary mb-2">{group.group}</p>
                    {group.items.map((item) => (
                      <label key={item} className="flex items-center gap-2 py-1 cursor-pointer text-[13px] text-text-primary hover:text-primary transition-colors">
                        <input type="checkbox" defaultChecked className="accent-primary w-3.5 h-3.5" />
                        {item}
                      </label>
                    ))}
                  </div>
                ))}
              </div>
            </aside>

            {/* Lista corsi */}
            <div className="lg:col-span-9">
              <SectionHeader
                eyebrow="Catalogo"
                title="Tutti i corsi"
              />
              <div className="flex flex-col gap-4">
                {CORSI.map((corso) => (
                  <div key={corso.title} className="bg-white border border-border rounded-card p-5 flex gap-4 hover:shadow-card transition-shadow">
                    <div className="w-14 h-14 rounded-[6px] bg-bg-base border border-border flex items-center justify-center flex-shrink-0 font-mono text-[10px] text-text-secondary text-center">
                      {corso.module}
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className={`badge ${levelStyle[corso.level] || 'badge-primary'} text-[10px]`}>{corso.level}</span>
                        <span className="text-[12px] text-text-secondary font-mono">{corso.module}</span>
                      </div>
                      <h4 className="text-[15px] font-semibold text-text-primary mb-1">{corso.title}</h4>
                      <p className="text-[13px] text-text-secondary">
                        ⏱ {corso.duration} · {corso.roles}
                      </p>
                    </div>
                    <div className="flex-shrink-0 self-center">
                      <Link href="/contatti" className="btn-primary text-[13px] py-2 px-4">
                        Visualizza
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── WEBINAR ───────────────────────────────────────────────────── */}
      <section className="bg-bg-base section-padding">
        <div className="container-main">
          <SectionHeader
            eyebrow="Webinar & Live Training"
            title="Sessioni live con il team Fixway"
            subtitle="Aggiornamenti sulle novità, sessioni pratiche e Q&A con gli esperti."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {WEBINAR.map((w) => (
              <div key={w.title} className="bg-white rounded-card border border-border p-6 shadow-card">
                <p className="font-bold text-[22px] text-primary mb-1">{w.date}</p>
                <h4 className="text-[15px] font-semibold text-text-primary mb-3 leading-snug">{w.title}</h4>
                <div className="flex items-center gap-4 mb-4 text-[13px] text-text-secondary">
                  <span>⏱ {w.duration}</span>
                  <span>👥 {w.seats}</span>
                </div>
                <Link href="/contatti" className="btn-primary w-full justify-center">
                  Registrati
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────────────────── */}
      <section className="bg-white section-padding">
        <div className="container-main">
          <SectionHeader
            centered
            eyebrow="FAQ"
            title="Domande frequenti sulla formazione"
          />
          <div className="max-w-[760px] mx-auto border border-border rounded-card overflow-hidden divide-y divide-border">
            {FAQ_ITEMS.map((item, i) => (
              <div key={i}>
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-bg-base transition-colors"
                  aria-expanded={openFaq === i}
                >
                  <span className="text-[15px] font-semibold text-text-primary pr-4">{item.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-text-secondary flex-shrink-0 transition-transform duration-250 ${openFaq === i ? 'rotate-180' : ''}`}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5">
                    <p className="text-[15px] text-text-secondary leading-relaxed">{item.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
