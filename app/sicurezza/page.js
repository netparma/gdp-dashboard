import Link from 'next/link'
import { Lock, Users, RefreshCw, Server, FileText, Download } from 'lucide-react'
import PageHero from '@/components/shared/PageHero'
import SectionHeader from '@/components/shared/SectionHeader'
import AuditMockup from '@/components/shared/AuditMockup'

export const metadata = {
  title: 'Sicurezza e Compliance Fixway — GDPR, ISO 27001, Audit Trail',
  description: 'Architettura di sicurezza Fixway: crittografia AES-256, controllo accessi RBAC, audit trail immodificabile, conformità GDPR 679/2016.',
}

const SECURITY_CARDS = [
  {
    icon: Lock,
    title: 'Crittografia end-to-end',
    desc: 'Dati in transito protetti con TLS 1.3. Dati a riposo cifrati con AES-256. Chiavi gestite tramite HSM certificato.',
    nota: 'TLS 1.3 in transito · AES-256 a riposo · Chiavi gestite HSM',
  },
  {
    icon: Users,
    title: 'Controllo accessi granulare',
    desc: 'RBAC per ogni risorsa del sistema. SSO con Active Directory e SAML 2.0. Autenticazione multi-fattore obbligatoria per ruoli privilegiati.',
    nota: 'RBAC · SSO SAML 2.0 · MFA · Profili per risorsa',
  },
  {
    icon: RefreshCw,
    title: 'Business continuity',
    desc: 'Backup automatici ogni 4 ore. RPO di 4 ore, RTO di 2 ore. Test recovery documentato trimestralmente. Uptime SLA contrattualizzato.',
    nota: 'Backup ogni 4h · RPO 4h · RTO 2h · Test quarterly',
  },
  {
    icon: Server,
    title: 'Isolamento per organizzazione',
    desc: 'Architettura multi-tenant con separazione completa dei dati. Nessun dato condiviso tra concessionarie distinte. Namespace dedicati per ogni cliente.',
    nota: 'Multi-tenant isolato · Namespace dedicati · Zero cross-tenant',
  },
]

const GDPR_ITEMS = [
  { title: 'Gestione consenso', desc: 'Raccolta, tracciamento e revoca del consenso con log completo per il DPO.' },
  { title: 'Diritto all\'oblio', desc: 'Workflow dedicato per cancellazione certificata, export DPO e documentazione della richiesta.' },
  { title: 'Minimizzazione dati', desc: 'Solo i dati strettamente necessari vengono raccolti e conservati, configurabile per tipologia.' },
  { title: 'Registro trattamenti', desc: 'Generazione automatica del registro trattamenti per il DPO dell\'organizzazione.' },
  { title: 'Notifica data breach', desc: 'Procedura automatizzata per notifica entro 72 ore come richiesto dall\'art. 33 GDPR.' },
]

const AUDIT_EVENTS = [
  ['Login / Logout', 'Modifica pratica', 'Export report'],
  ['Accesso fallito', 'Upload documento', 'Download documento'],
  ['Cambio password', 'Cambio stato pratica', 'Stampa pratica'],
  ['Modifica ruolo', 'Approvazione', 'Import batch'],
  ['Creazione utente', 'Rifiuto approvazione', 'Invio notifica'],
  ['Disatt. utente', 'Escalation SLA', 'Config. workflow'],
  ['Accesso pratica', 'Commento aggiunto', 'Modifica config.'],
]

const DOCS = [
  { title: 'Informativa Privacy', desc: 'Trattamento dati utenti e pratiche', access: 'Libero', icon: FileText },
  { title: 'Registro Trattamenti (template)', desc: 'Template per il DPO dell\'organizzazione', access: 'Libero', icon: FileText },
  { title: 'DPA — Data Processing Agreement', desc: 'Accordo trattamento dati conto terzi', access: 'Previa registrazione', icon: FileText },
  { title: 'Security Overview', desc: 'Technical brief architettura sicurezza', access: 'Previa registrazione', icon: FileText },
  { title: 'Penetration Test Summary', desc: 'Executive summary ultimo pentest', access: 'Previa registrazione', icon: FileText },
]

export default function SicurezzaPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-text-primary pt-[72px] flex items-center" style={{ minHeight: '400px' }}>
        <div className="container-main py-16 text-center w-full">
          <h1 className="text-[38px] md:text-[48px] font-bold text-white leading-[1.1] tracking-[-0.02em] mb-8 max-w-[700px] mx-auto">
            Sicurezza, privacy e conformità normativa al centro dell'architettura
          </h1>
          <div className="flex flex-wrap justify-center gap-3">
            {['GDPR 679/2016', 'AES-256', 'Audit Trail', 'RBAC', 'TLS 1.3'].map((b) => (
              <span key={b} className="compliance-badge">{b}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRINCIPI DI SICUREZZA ─────────────────────────────────────── */}
      <section className="bg-bg-base section-padding">
        <div className="container-main">
          <SectionHeader
            centered
            eyebrow="Principi di Sicurezza"
            title="Sicurezza by design"
            subtitle="Ogni componente di Fixway è progettato con la sicurezza come requisito primario, non come add-on."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {SECURITY_CARDS.map((card) => {
              const Icon = card.icon
              return (
                <div key={card.title} className="bg-white rounded-card border border-border p-6 shadow-card">
                  <div className="w-10 h-10 rounded-[8px] bg-primary/8 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-primary" strokeWidth={1.75} />
                  </div>
                  <h3 className="text-[16px] font-semibold text-text-primary mb-2">{card.title}</h3>
                  <p className="text-[13px] text-text-secondary leading-relaxed mb-4">{card.desc}</p>
                  <p className="font-mono text-[11px] text-text-secondary bg-bg-base rounded px-2 py-1">{card.nota}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── CONFORMITÀ GDPR ───────────────────────────────────────────── */}
      <section className="bg-white section-padding">
        <div className="container-main">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-start">
            {/* Left */}
            <div>
              <SectionHeader
                eyebrow="GDPR 679/2016"
                title="Conformità GDPR implementata, non dichiarata"
                subtitle="Ogni adempimento GDPR previsto per la gestione di dati personali nell'ambito dei reclami è implementato come funzionalità operativa."
              />
              <div className="flex flex-col gap-5">
                {GDPR_ITEMS.map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-[15px] text-text-primary mb-1">{item.title}</p>
                      <p className="text-[14px] text-text-secondary">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="info-box mt-8">
                <strong>Nota DPO:</strong> In caso di richiesta di accesso o cancellazione, Fixway fornisce workflow
                dedicati e documentazione esportabile per il DPO.
              </div>
            </div>

            {/* Right: ciclo trattamento */}
            <div className="mt-10 lg:mt-0">
              <div className="bg-bg-base rounded-card border border-border p-8">
                <p className="eyebrow text-text-secondary mb-6 text-center">Ciclo Trattamento Dati</p>
                <div className="flex flex-col gap-0">
                  {[
                    ['Raccolta', '→', 'Archiviazione', '→', 'Utilizzo'],
                    ['Consenso', '', '', '', 'Accesso DPO'],
                    ['', '', '', '', '↓'],
                    ['', '', 'Cancellazione / Archivio', '', ''],
                  ].map((row, i) => (
                    <div key={i} className="grid grid-cols-5 items-center">
                      {row.map((cell, j) => (
                        <div
                          key={j}
                          className={`py-2 px-1 text-center text-[13px] ${
                            ['→', '↓'].includes(cell) ? 'text-accent font-bold' :
                            ['Raccolta', 'Archiviazione', 'Utilizzo', 'Cancellazione / Archivio'].includes(cell) ? 'font-semibold text-primary bg-white rounded border border-border m-1 text-[12px] py-2' :
                            cell ? 'text-text-secondary text-[12px] italic' : ''
                          }`}
                        >
                          {cell}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── AUDIT TRAIL TECNICO ───────────────────────────────────────── */}
      <section className="bg-text-primary section-padding">
        <div className="container-main">
          <SectionHeader
            eyebrow="Audit Trail"
            title="Ogni operazione è registrata"
            subtitle="Un log completo e immodificabile di tutte le attività nel sistema."
            light
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
            {AUDIT_EVENTS.map((col, i) => (
              <div key={i} className="flex flex-col gap-1.5">
                {col.map((ev) => (
                  <div key={ev} className="flex items-center gap-2 font-mono text-[12px] text-white/70 py-1.5 border-b border-white/10">
                    <span className="w-1.5 h-1.5 rounded-full bg-success/60 flex-shrink-0" />
                    {ev}
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="bg-white/5 rounded-card border border-white/10 p-6 mt-6">
            <p className="eyebrow text-white/40 mb-4">Garanzie di immodificabilità</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                'Hash SHA-256 per ogni riga di log',
                'Firma digitale sull\'export',
                'Timestamp UTC certificato',
                'Log replicato su storage separato',
              ].map((g) => (
                <div key={g} className="flex items-start gap-2 text-[13px] text-white/70">
                  <span className="text-success mt-0.5 text-[16px] leading-none">✓</span>
                  {g}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <AuditMockup />
          </div>
        </div>
      </section>

      {/* ── INFRASTRUTTURA ────────────────────────────────────────────── */}
      <section className="bg-bg-base section-padding">
        <div className="container-main">
          <SectionHeader
            centered
            eyebrow="Infrastruttura"
            title="Resilienza operativa garantita"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Hosting & Localizzazione',
                items: ['Datacenter in territorio UE', 'Certificazioni provider cloud', 'Conformità NIS2', 'SLA uptime contrattualizzato'],
              },
              {
                title: 'Backup & Recovery',
                items: ['Frequenza backup: ogni 4h', 'RPO: 4 ore massimo', 'RTO: 2 ore massimo', 'Test recovery trimestrale documentato'],
              },
              {
                title: 'Monitoraggio 24/7',
                items: ['Alerting automatico H24', 'Incident response procedure', 'Comunicazione SLA violazione', 'Log centralizzato e correlato'],
              },
            ].map((col) => (
              <div key={col.title} className="bg-white rounded-card border border-border p-6 shadow-card">
                <h3 className="text-[16px] font-semibold text-text-primary mb-4">{col.title}</h3>
                <ul className="flex flex-col gap-2.5">
                  {col.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-[14px] text-text-secondary">
                      <span className="w-1.5 h-1.5 rounded-full bg-success flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DOCUMENTI COMPLIANCE ──────────────────────────────────────── */}
      <section className="bg-white section-padding">
        <div className="container-main">
          <SectionHeader
            eyebrow="Documentazione Compliance"
            title="Documentazione scaricabile"
            subtitle="Tutto il necessario per la valutazione tecnica e legale di Fixway."
          />
          <div className="max-w-[800px] flex flex-col divide-y divide-border border border-border rounded-card overflow-hidden">
            {DOCS.map((doc) => {
              const Icon = doc.icon
              return (
                <div key={doc.title} className="flex items-center gap-4 p-5 hover:bg-bg-base transition-colors group">
                  <div className="w-10 h-10 rounded-[6px] bg-danger/8 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-danger/70" strokeWidth={1.75} />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-[15px] text-text-primary">{doc.title}</p>
                    <p className="text-[13px] text-text-secondary">{doc.desc}</p>
                  </div>
                  <div className="flex-shrink-0">
                    {doc.access === 'Libero' ? (
                      <Link href="/contatti" className="btn-outline-dark text-[13px] py-1.5 px-3">
                        <Download className="w-3.5 h-3.5" /> Scarica
                      </Link>
                    ) : (
                      <Link href="/contatti" className="btn-primary text-[13px] py-1.5 px-3">
                        Richiedi Accesso
                      </Link>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
