'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import {
  Clipboard, Folder, GitBranch, Clock, BarChart2, Shield, Plug,
  CheckCircle, ArrowRight, ChevronRight
} from 'lucide-react'
import SectionHeader from '@/components/shared/SectionHeader'
import AuditMockup from '@/components/shared/AuditMockup'

const MODULES = [
  {
    id: 'gestione-pratiche',
    icon: Clipboard,
    label: 'Gestione Pratiche',
    intro: 'Il nucleo operativo di Fixway: ogni pratica — reclamo, sinistro, richiesta di risarcimento — nasce, evolve e si chiude in modo strutturato e tracciato.',
    features: [
      { title: 'Apertura manuale / importazione', desc: 'Via interfaccia o import CSV/XML da sistemi esterni' },
      { title: 'Classificazione per tipologia', desc: 'Reclamo, sinistro, risarcimento e categorie personalizzate' },
      { title: 'Assegnazione operatori', desc: 'Manuale o automatica per regola di routing configurabile' },
      { title: 'Priorità automatica', desc: 'Calcolo da tipologia + data ricezione + SLA contrattuale' },
      { title: 'Storico modifiche', desc: 'Ogni modifica tracciata con autore, timestamp e valore precedente' },
      { title: 'Ricerca full-text', desc: 'Su tutti i campi pratica, allegati e note operative' },
      { title: 'Stato real-time', desc: 'Badge colorato aggiornato istantaneamente ad ogni transizione' },
      { title: 'Collegamento documenti', desc: 'N documenti per pratica, versionati e con accesso controllato' },
    ],
    nota: '// Il dettaglio pratica espone tab Info / Documenti / Workflow / Log con sidebar SLA',
  },
  {
    id: 'gestione-documentale',
    icon: Folder,
    label: 'Gestione Documentale',
    intro: 'Un repository centralizzato per tutti i documenti collegati alle pratiche, con versioning, controllo accessi e ricerca nel contenuto.',
    features: [
      { title: 'Upload multiplo formati', desc: 'PDF, DOCX, JPG, XML e altri formati supportati' },
      { title: 'Versioning documenti', desc: 'Storico versioni completo, rollback disponibile in ogni momento' },
      { title: 'Controllo accessi granulare', desc: 'Per ruolo, per pratica, per singolo documento' },
      { title: 'Metadatazione automatica', desc: 'Tipo, data caricamento, pratica collegata, operatore' },
      { title: 'Ricerca nel contenuto', desc: 'Full-text su testo estratto da PDF e documenti Office' },
      { title: 'Link pratica-documento', desc: 'Un documento può essere collegato a N pratiche e viceversa' },
      { title: 'Scadenze documentali', desc: 'Alert automatico pre-scadenza per documenti con validità' },
      { title: 'Download audit-proof', desc: 'Hash SHA-256 registrato all\'export per integrità certificata' },
    ],
    nota: '// Il repository espone albero di navigazione, lista file e pannello preview integrato',
  },
  {
    id: 'workflow-operativi',
    icon: GitBranch,
    label: 'Workflow Operativi',
    intro: 'Designer visuale per costruire processi operativi, con approvazioni, escalation e notifiche configurabili senza sviluppo custom.',
    features: [
      { title: 'Designer workflow visuale', desc: 'Canvas drag-and-drop con nodi, connettori e condizioni' },
      { title: 'Stati configurabili', desc: 'Definizione custom degli stati per ogni tipologia di pratica' },
      { title: 'Condizioni di transizione', desc: 'Regole logiche avanzate per l\'avanzamento di stato' },
      { title: 'Approvazioni multi-livello', desc: 'Gerarchia approvatori configurabile per ogni processo' },
      { title: 'Escalation automatica', desc: 'Trigger su SLA + destinatario di escalation per ruolo' },
      { title: 'Notifiche operative', desc: 'Email, PEC, notifica in-app configurabili per evento' },
      { title: 'Template di processo', desc: 'Workflow standard riutilizzabili come punto di partenza' },
      { title: 'Versionamento workflow', desc: 'Storico versioni della configurazione con rollback' },
    ],
    nota: '// Il designer espone un canvas con nodi tipizzati (azione, decisione, notifica) e frecce condizionate',
  },
  {
    id: 'monitoraggio-sla',
    icon: Clock,
    label: 'Monitoraggio SLA',
    intro: 'Visibility completa sulle scadenze: timer in tempo reale, alert anticipatori e dashboard semaforo per prevenire le violazioni.',
    features: [
      { title: 'Definizione SLA per tipologia', desc: 'Tempo massimo configurabile per ogni tipo di pratica' },
      { title: 'Timer real-time', desc: 'Countdown visibile in lista e dettaglio pratica, aggiornato ogni minuto' },
      { title: 'Alert pre-scadenza', desc: 'Notifica configurabile N ore prima della scadenza' },
      { title: 'Dashboard semafori', desc: 'Verde / Giallo / Rosso per scadenza imminente o superata' },
      { title: 'Report SLA mensili', desc: 'Performance storica per operatore, ufficio e tipologia' },
      { title: 'Storico performance', desc: 'Trend mese su mese con comparazione periodi' },
      { title: 'Escalation automatica', desc: 'Su violazione SLA notifica automatica alla gerarchia' },
      { title: 'Export dati', desc: 'CSV/Excel per analisi esterne e report contrattualizzati' },
    ],
    nota: '// La dashboard SLA mostra gauge principale, tabella scadenze imminenti e grafico trend mensile',
  },
  {
    id: 'reportistica-kpi',
    icon: BarChart2,
    label: 'Reportistica & KPI',
    intro: 'Cruscotti operativi e direzionali per trasformare i dati delle pratiche in informazioni strategiche.',
    features: [
      { title: 'Report predefiniti', desc: '12+ template standard pronti all\'uso, configurabili' },
      { title: 'Report personalizzati', desc: 'Builder con scelta colonne, filtri e raggruppamenti' },
      { title: 'KPI operativi', desc: 'Tempi medi chiusura, volumi per periodo, SLA rispettati' },
      { title: 'KPI direzionali', desc: 'Trend, comparazioni periodo, top issue per tipologia' },
      { title: 'Export PDF / Excel', desc: 'Con branding personalizzabile per la tua organizzazione' },
      { title: 'Schedulazione report', desc: 'Invio automatico ricorrente (giornaliero, settimanale, mensile)' },
      { title: 'Grafici interattivi', desc: 'Drill-down per categoria con filtri in-page' },
      { title: 'Distribuzione automatica', desc: 'Lista destinatari configurabile per ogni report schedulato' },
    ],
    nota: '// Il cruscotto direzionale espone 4 grafici (barre, torta, linea trend, gauge) con filtri data',
  },
  {
    id: 'audit-trail',
    icon: Shield,
    label: 'Audit Trail',
    intro: 'Log completo e immodificabile di ogni operazione eseguita nel sistema: la base per la conformità normativa e la difendibilità in sede di audit.',
    features: [
      { title: 'Log ogni operazione', desc: 'Login, modifica, upload, export, approvazione, configurazione' },
      { title: 'Timestamp certificato', desc: 'UTC con precisione millisecondo, non modificabile' },
      { title: 'Operatore tracciato', desc: 'Username, ruolo al momento dell\'azione, IP origine' },
      { title: 'Immutabilità garantita', desc: 'Log non modificabile da nessun ruolo, nemmeno admin' },
      { title: 'Ricerca nel log', desc: 'Per periodo, operatore, tipo azione ed entità interessata' },
      { title: 'Export per audit', desc: 'PDF firmato o CSV per auditor esterno con hash integrità' },
      { title: 'Integrazione SIEM', desc: 'Forward eventi verso sistemi di sicurezza aziendali' },
      { title: 'Retention configurabile', desc: 'Da policy aziendale o normativa, con avviso pre-scadenza' },
    ],
    nota: '// Ogni riga di log include hash SHA-256 per verifica integrità; log replicato su storage separato',
  },
  {
    id: 'integrazioni',
    icon: Plug,
    label: 'Integrazioni',
    intro: 'Fixway si integra con i sistemi già presenti nell\'organizzazione tramite API documentate, connettori standard e protocolli enterprise.',
    features: [
      { title: 'API REST documentata', desc: 'OpenAPI 3.0, autenticazione OAuth2, sandbox disponibile' },
      { title: 'Import pratiche', desc: 'CSV, XML, formati personalizzabili per sistemi sorgente' },
      { title: 'Webhook eventi', desc: 'Notifica real-time su apertura, cambio stato, scadenza SLA' },
      { title: 'Connettori documentali', desc: 'SharePoint, network share, sistemi DMS enterprise' },
      { title: 'SSO / LDAP', desc: 'Active Directory, SAML 2.0, autenticazione federata' },
      { title: 'Export contabile', desc: 'Dati strutturati per sistemi ERP e contabilità' },
      { title: 'Notifiche email / PEC', desc: 'Template configurabili, SMTP/PEC, firma digitale' },
      { title: 'SDK opzionale', desc: 'Client Python/Java per integrazioni custom accelerate' },
    ],
    nota: '// Schema a raggiera: Fixway al centro, frecce bidirezionali verso ERP, DMS, PEC, AD, SIEM, BI',
  },
]

const PROFILES = ['Operatore', 'Resp. Ufficio', 'IT Admin', 'Direzione', 'Uff. Legale']
const MATRIX = [
  ['✓', '✓', '—', '—', '✓ lettura'],
  ['✓', '✓', '✓', '—', '✓'],
  ['✓', '✓', '✓ config', '—', '—'],
  ['✓', '✓', '✓', '✓', '—'],
  ['—', '✓', '✓', '✓', '✓'],
  ['—', 'lettura', '✓', 'lettura', '✓'],
  ['—', '—', '✓', '—', '—'],
]

export default function FunzionalitaPage() {
  const [active, setActive] = useState('gestione-pratiche')
  const contentRef = useRef(null)

  const handleNav = (id) => {
    setActive(id)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) })
      },
      { rootMargin: '-30% 0px -60% 0px' }
    )
    MODULES.forEach((m) => {
      const el = document.getElementById(m.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const module = MODULES.find((m) => m.id === active)

  return (
    <>
      {/* Hero */}
      <div className="bg-gradient-brand pt-[72px]">
        <div className="container-main py-12">
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-[12px] text-white/50">
            <Link href="/" className="hover:text-white/80">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-white/70">Funzionalità</span>
          </nav>
          <h1 className="text-[38px] md:text-[48px] font-bold text-white leading-[1.1] tracking-[-0.02em] mb-3">
            Moduli Operativi Fixway
          </h1>
          <p className="text-[17px] text-white/75 max-w-[600px]">
            Ogni funzionalità è progettata per l'uso quotidiano negli uffici sinistri, con profondità tecnica e semplicità operativa.
          </p>
        </div>
      </div>

      {/* Sidebar layout */}
      <div className="bg-white">
        <div className="container-main">
          <div className="lg:grid lg:grid-cols-12 lg:gap-8">
            {/* Sidebar */}
            <aside className="hidden lg:block lg:col-span-3 py-10">
              <div className="sticky top-[88px]">
                <p className="eyebrow text-text-secondary mb-4">Funzionalità</p>
                <div className="border-l border-border pl-0 flex flex-col">
                  {MODULES.map((m) => {
                    const Icon = m.icon
                    return (
                      <button
                        key={m.id}
                        onClick={() => handleNav(m.id)}
                        className={`sidebar-nav-item text-left ${active === m.id ? 'active' : ''}`}
                      >
                        <Icon className="w-4 h-4 flex-shrink-0" strokeWidth={1.75} />
                        {m.label}
                      </button>
                    )
                  })}
                </div>
              </div>
            </aside>

            {/* Mobile nav */}
            <div className="lg:hidden sticky top-[72px] z-30 bg-white border-b border-border py-3 -mx-6 px-6">
              <select
                value={active}
                onChange={(e) => handleNav(e.target.value)}
                className="w-full border border-border rounded-[6px] px-3 py-2 text-[14px] text-text-primary bg-white"
                aria-label="Seleziona modulo"
              >
                {MODULES.map((m) => (
                  <option key={m.id} value={m.id}>{m.label}</option>
                ))}
              </select>
            </div>

            {/* Content */}
            <div className="lg:col-span-9 py-10" ref={contentRef}>
              {MODULES.map((mod) => {
                const Icon = mod.icon
                return (
                  <section key={mod.id} id={mod.id} className="mb-20 scroll-mt-[100px]">
                    <div className="mb-6">
                      <p className="eyebrow text-accent mb-2">{mod.label}</p>
                      <h2 className="text-[30px] font-semibold text-text-primary mb-3 tracking-[-0.02em]">{mod.label}</h2>
                      <p className="text-[17px] text-text-secondary leading-relaxed max-w-[620px]">{mod.intro}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                      {mod.features.map((f) => (
                        <div key={f.title} className="flex items-start gap-3 p-3 rounded-[6px] hover:bg-bg-base transition-colors">
                          <CheckCircle className="w-4 h-4 text-success mt-0.5 flex-shrink-0" strokeWidth={2.5} />
                          <div>
                            <p className="text-[14px] font-semibold text-text-primary mb-0.5">{f.title}</p>
                            <p className="text-[13px] text-text-secondary">{f.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {mod.id === 'audit-trail' && (
                      <div className="mb-6">
                        <AuditMockup />
                      </div>
                    )}

                    <div className="nota-tecnica">
                      <span>{mod.nota}</span>
                    </div>
                  </section>
                )
              })}

              {/* Matrice profili */}
              <section className="scroll-mt-[100px]">
                <SectionHeader
                  eyebrow="Accesso per Profilo"
                  title="Chi può fare cosa"
                  subtitle="Matrice dei permessi per funzionalità e profilo utente in Fixway."
                />
                <div className="overflow-x-auto rounded-card border border-border">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th className="min-w-[160px]">Funzionalità</th>
                        {PROFILES.map((p) => <th key={p} className="text-center">{p}</th>)}
                      </tr>
                    </thead>
                    <tbody>
                      {MODULES.map((mod, i) => (
                        <tr key={mod.id}>
                          <td className="font-medium text-text-primary">{mod.label}</td>
                          {MATRIX[i].map((val, j) => (
                            <td key={j} className={`text-center font-mono text-[12px] ${val === '✓' ? 'text-success font-semibold' : val === '—' ? 'text-border' : 'text-text-secondary'}`}>
                              {val}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
