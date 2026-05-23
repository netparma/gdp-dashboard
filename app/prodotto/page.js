'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Zap, CheckCircle, Eye, ArrowRight } from 'lucide-react'
import PageHero from '@/components/shared/PageHero'
import SectionHeader from '@/components/shared/SectionHeader'
import DashboardMockup from '@/components/shared/DashboardMockup'
import AuditMockup from '@/components/shared/AuditMockup'

const PILLARS = [
  { icon: Zap, title: 'Operatività', desc: 'Gestione end-to-end delle pratiche, dal ricevimento alla chiusura, con workflow configurabili per ogni tipologia.' },
  { icon: CheckCircle, title: 'Conformità', desc: 'Aderenza alle normative GDPR, tracciabilità completamente auditabile, log immodificabile per ogni operazione.' },
  { icon: Eye, title: 'Controllo', desc: 'Visibilità direzionale completa su KPI, SLA e performance operative in tempo reale.' },
]

const TABS = [
  {
    id: 'operatore',
    label: 'Operatore Sinistri',
    who: 'L\'addetto alla gestione quotidiana delle pratiche: riceve, istruisce e chiude i reclami nel rispetto delle scadenze.',
    actions: ['Accede alla lista pratiche assegnate con filtri SLA', 'Carica e gestisce i documenti di pratica', 'Aggiorna lo stato e aggiunge note operative', 'Riceve alert automatici su scadenze imminenti'],
    benefit: 'Nessuna pratica persa, priorità chiare, lavoro organizzato.',
  },
  {
    id: 'responsabile',
    label: 'Responsabile Ufficio',
    who: 'Il team leader che supervisiona il carico di lavoro e garantisce i livelli di servizio dell\'ufficio.',
    actions: ['Monitora dashboard team con SLA per operatore', 'Assegna e bilancia il carico di lavoro', 'Gestisce escalation e approvazioni', 'Genera report operativi periodici'],
    benefit: 'Visibilità completa sul team, intervento rapido su criticità.',
  },
  {
    id: 'it',
    label: 'Responsabile IT',
    who: 'Il referente tecnico che configura e mantiene il sistema, gestisce utenti e integrazioni.',
    actions: ['Configura utenti, ruoli e permessi granulari', 'Gestisce integrazioni API e SSO/LDAP', 'Monitora log di sicurezza e audit trail', 'Esegue backup e manutenzione ordinaria'],
    benefit: 'Sistema sicuro, configurabile senza sviluppo custom.',
  },
  {
    id: 'direzione',
    label: 'Direzione',
    who: 'Il dirigente che necessita di visibilità strategica sulle performance operative della struttura.',
    actions: ['Accede a cruscotti KPI aggregati per periodo', 'Analizza trend e comparazioni mese su mese', 'Esporta report direzionali in PDF/Excel', 'Monitora conformità SLA contrattualizzati'],
    benefit: 'Decisioni basate su dati, non su percezioni.',
  },
  {
    id: 'legale',
    label: 'Ufficio Legale',
    who: 'Il referente legale che accede alla documentazione per audit, contenziosi e adempimenti normativi.',
    actions: ['Consulta l\'audit trail completo e immodificabile', 'Esporta pratiche chiuse per fascicolo legale', 'Accede alla documentazione firmata digitalmente', 'Genera estratti per auditor esterni'],
    benefit: 'Documentazione sempre pronta, difendibile in sede legale.',
  },
]

const LIFECYCLE = [
  { stato: 'RICEVUTA', chi: 'Sistema', azione: 'Registrazione automatica, notifica assegnatario', sla: 'T+0' },
  { stato: 'ASSEGNATA', chi: 'Responsabile', azione: 'Operatore identificato, SLA avviato, priorità calcolata', sla: 'T+2h' },
  { stato: 'IN ISTRUTTORIA', chi: 'Operatore', azione: 'Raccolta documenti, note operative, contatti', sla: 'Variable' },
  { stato: 'DOC. COMPLETATA', chi: 'Operatore', azione: 'Tutti i documenti presenti, checklist completata', sla: 'T+X' },
  { stato: 'IN VALIDAZIONE', chi: 'Responsabile', azione: 'Revisione conformità, verifica completezza', sla: 'T+24h' },
  { stato: 'APPROVATA', chi: 'Responsabile', azione: 'Autorizzazione formale, comunicazione automatica', sla: 'T+48h' },
  { stato: 'CHIUSA / ARCHIVIATA', chi: 'Sistema', azione: 'Esito registrato, pratica archiviata, audit trail completato', sla: 'Fine' },
]

export default function ProdottoPage() {
  const [activeTab, setActiveTab] = useState('operatore')
  const tab = TABS.find((t) => t.id === activeTab)

  return (
    <>
      <PageHero
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Il Prodotto' }]}
        title="Fixway — Piattaforma operativa per la gestione dei reclami autostradali"
        subtitle="Una soluzione enterprise progettata per le esigenze specifiche delle concessionarie autostradali: flessibile, conforme e auditabile."
        cta={
          <Link href="#overview" className="inline-flex items-center gap-2 text-[15px] text-white/60 hover:text-white/90 transition-colors">
            Scopri le funzionalità ↓
          </Link>
        }
      />

      {/* ── OVERVIEW ──────────────────────────────────────────────────── */}
      <section id="overview" className="bg-white section-padding">
        <div className="container-main">
          <div className="max-w-[720px] mx-auto text-center mb-16">
            <p className="text-[18px] text-text-secondary leading-relaxed">
              Le concessionarie autostradali gestiscono ogni anno migliaia di reclami e sinistri in un contesto normativo
              complesso e mutevole. Fixway nasce per rispondere a questa esigenza con uno strumento operativo completo,
              progettato con e per gli uffici sinistri delle principali infrastrutture italiane.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PILLARS.map((p) => {
              const Icon = p.icon
              return (
                <div key={p.title} className="text-center">
                  <div className="w-16 h-16 rounded-[12px] bg-primary/8 flex items-center justify-center mx-auto mb-5">
                    <Icon className="w-8 h-8 text-primary" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-[20px] font-semibold text-text-primary mb-3">{p.title}</h3>
                  <p className="text-[15px] text-text-secondary leading-relaxed">{p.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── ARCHITETTURA FUNZIONALE ───────────────────────────────────── */}
      <section className="bg-bg-base section-padding">
        <div className="container-main">
          <SectionHeader
            centered
            eyebrow="Architettura"
            title="Una piattaforma, tre aree funzionali"
            subtitle="Fixway organizza il lavoro in tre macro-aree integrate, con moduli trasversali a garanzia della conformità."
          />
          <div className="bg-white rounded-card border border-border shadow-card overflow-hidden">
            <div className="bg-primary px-6 py-3">
              <p className="text-white font-semibold text-[13px] uppercase tracking-wider text-center">FIXWAY PLATFORM</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border">
              {[
                { title: 'INTAKE', items: ['Reclami', 'Richieste', 'Sinistri'] },
                { title: 'WORKFLOW', items: ['Routing', 'Approvazioni', 'Escalation'] },
                { title: 'OUTPUT', items: ['Report', 'Esiti formali', 'Archivio legale'] },
              ].map((col) => (
                <div key={col.title} className="p-8">
                  <p className="eyebrow text-text-secondary mb-4">{col.title}</p>
                  <ul className="flex flex-col gap-2">
                    {col.items.map((item) => (
                      <li key={item} className="text-[14px] text-text-primary flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="bg-bg-base border-t border-border px-6 py-3 flex flex-wrap gap-x-8 gap-y-2 justify-center">
              {['Documentale', 'SLA', 'Audit Trail', 'GDPR'].map((t) => (
                <span key={t} className="text-[12px] font-semibold text-text-secondary uppercase tracking-wide">⟷ {t}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── PROFILI UTENTE ────────────────────────────────────────────── */}
      <section className="bg-white section-padding">
        <div className="container-main">
          <SectionHeader
            centered
            eyebrow="Profili Utente"
            title="Fixway si adatta al tuo ruolo"
            subtitle="Ogni profilo accede alle funzionalità di cui ha bisogno, con un'esperienza ottimizzata per le proprie responsabilità."
          />

          {/* Tabs */}
          <div className="flex flex-wrap gap-2 mb-8 border-b border-border pb-0">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`px-4 py-3 text-[14px] font-medium border-b-2 transition-all duration-150 -mb-px ${
                  activeTab === t.id
                    ? 'border-accent text-primary'
                    : 'border-transparent text-text-secondary hover:text-primary hover:border-border'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          {tab && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div>
                <p className="text-[16px] text-text-secondary mb-6 italic">{tab.who}</p>
                <h4 className="text-[14px] font-semibold text-text-secondary uppercase tracking-wide mb-3">Con Fixway può:</h4>
                <ul className="flex flex-col gap-3 mb-6">
                  {tab.actions.map((a) => (
                    <li key={a} className="flex items-start gap-3 text-[15px] text-text-primary">
                      <CheckCircle className="w-4 h-4 text-success mt-0.5 flex-shrink-0" strokeWidth={2.5} />
                      {a}
                    </li>
                  ))}
                </ul>
                <div className="info-box">
                  <strong>Beneficio chiave:</strong> {tab.benefit}
                </div>
              </div>
              <div className="bg-bg-base rounded-card border border-border p-4">
                <DashboardMockup />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── CICLO DI VITA PRATICA ─────────────────────────────────────── */}
      <section className="bg-bg-base section-padding">
        <div className="container-main">
          <SectionHeader
            eyebrow="Ciclo di Vita"
            title="Il percorso di ogni pratica"
            subtitle="Dal ricevimento alla chiusura, ogni stato è definito con precisione e ogni transizione è tracciata."
          />
          <div className="max-w-[720px]">
            {LIFECYCLE.map((step, i) => (
              <div key={step.stato} className="flex gap-4 mb-0">
                <div className="flex flex-col items-center">
                  <div className="w-3.5 h-3.5 rounded-full bg-primary border-2 border-white shadow flex-shrink-0 mt-1" />
                  {i < LIFECYCLE.length - 1 && <div className="w-px flex-1 bg-border mt-1 mb-0 min-h-[32px]" />}
                </div>
                <div className="pb-8">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="font-mono text-[12px] font-semibold text-primary">{step.stato}</span>
                    <span className="badge badge-primary text-[10px]">{step.sla}</span>
                  </div>
                  <p className="text-[14px] text-text-secondary mb-0.5">{step.azione}</p>
                  <p className="text-[12px] text-text-secondary/60">Responsabile: {step.chi}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTESTO NORMATIVO ────────────────────────────────────────── */}
      <section className="bg-gradient-brand section-padding">
        <div className="container-main text-center">
          <SectionHeader
            centered
            eyebrow="Quadro Normativo"
            title="Progettato nel rispetto delle normative italiane ed europee"
            subtitle="GDPR 679/2016, Codice del Consumo, normative ANAC e obblighi delle concessionarie autostradali: Fixway è conforme per progettazione."
            light
          />
          <div className="flex flex-wrap justify-center gap-4 mt-6">
            {['GDPR 679/2016', 'Codice del Consumo', 'Normative ANAC'].map((b) => (
              <span key={b} className="compliance-badge">{b}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────── */}
      <section className="bg-white section-padding border-t border-border">
        <div className="container-main text-center">
          <h2 className="text-[28px] font-bold text-text-primary mb-4">
            Vuoi approfondire l'architettura tecnica di Fixway?
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contatti" className="btn-primary">
              Richiedi una Demo Tecnica
            </Link>
            <Link href="/contatti" className="btn-outline-dark">
              Contatta il Team IT
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
