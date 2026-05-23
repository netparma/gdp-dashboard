import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight, Shield, HardDrive, Eye } from 'lucide-react'
import SecurityCards from '@/components/sicurezza/SecurityCards'
import GdprSection from '@/components/sicurezza/GdprSection'
import DocumentsDownload from '@/components/sicurezza/DocumentsDownload'
import CtaSection from '@/components/home/CtaSection'
import Badge from '@/components/ui/Badge'
import AuditLogMockup from '@/components/funzionalita/AuditLogMockup'

export const metadata: Metadata = {
  title: 'Sicurezza & Compliance — Fixway',
  description: 'Architettura di sicurezza enterprise di Fixway: crittografia TLS 1.3 / AES-256, conformità GDPR, audit trail immodificabile e infrastruttura certificata ISO 27001.',
}

export default function SicurezzaPage() {
  return (
    <>
      {/* Hero dark */}
      <section
        className="relative flex items-end"
        style={{
          height: '440px',
          background: '#1A2332',
        }}
      >
        <div className="container-fixway relative z-10 pb-14">
          <nav className="flex items-center gap-2 text-xs text-white/40 mb-6 mono">
            <Link href="/" className="hover:text-white/70 transition-colors">Home</Link>
            <ChevronRight size={12} />
            <span className="text-white/60">Sicurezza & Compliance</span>
          </nav>
          <p className="eyebrow mb-4">Sicurezza & Compliance</p>
          <h1
            className="font-bold text-white mb-6 leading-tight"
            style={{ fontSize: 'clamp(26px, 3.5vw, 42px)', maxWidth: '600px' }}
          >
            Sicurezza enterprise per infrastrutture critiche
          </h1>
          <div className="flex flex-wrap gap-3">
            <Badge variant="outline" mono>GDPR Compliant</Badge>
            <Badge variant="outline" mono>ISO 27001</Badge>
            <Badge variant="outline" mono>TLS 1.3 · AES-256</Badge>
            <Badge variant="outline" mono>Audit Trail Certificato</Badge>
          </div>
        </div>
      </section>

      <SecurityCards />
      <GdprSection />

      {/* Audit Trail tecnico */}
      <section
        className="section-padding"
        style={{ background: '#1A2332' }}
      >
        <div className="container-fixway">
          <div className="text-center mb-12">
            <p className="eyebrow mb-3">Audit Trail Tecnico</p>
            <h2 className="font-bold text-white mb-4 leading-tight" style={{ fontSize: '36px' }}>
              Ogni operazione è tracciata e certificata
            </h2>
            <p className="text-white/60 mx-auto" style={{ fontSize: '16px', maxWidth: '520px' }}>
              Il log di audit è tecnicamente immodificabile e utilizza una struttura hash a catena per garantire l&apos;integrità dell&apos;intera cronologia delle operazioni.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              { icon: Shield, label: 'Hash a catena', desc: 'Ogni entry include l\'hash della precedente, rendendo impossibile la modifica senza rilevamento' },
              { icon: Eye, label: 'Firma digitale', desc: 'Ogni record è firmato digitalmente con il certificato dell\'operatore e timestamp del sistema' },
              { icon: HardDrive, label: 'Conservazione 10 anni', desc: 'I log sono conservati per un minimo di 10 anni in storage immutabile certificato' },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.label}
                  className="rounded-card p-6 border"
                  style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.08)' }}
                >
                  <Icon size={24} className="text-accent mb-4" strokeWidth={1.5} />
                  <h4 className="font-semibold text-white mb-2 text-sm">{item.label}</h4>
                  <p className="text-white/50 text-xs leading-relaxed">{item.desc}</p>
                </div>
              )
            })}
          </div>

          <AuditLogMockup />
        </div>
      </section>

      {/* Infrastruttura */}
      <section className="section-padding bg-white">
        <div className="container-fixway">
          <div className="text-center mb-12">
            <p className="eyebrow mb-3">Infrastruttura</p>
            <h2 className="font-bold text-dark mb-4 leading-tight" style={{ fontSize: '36px' }}>
              Infrastruttura certificata e ridondante
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Hosting',
                items: [
                  'Data center Tier III in Italia',
                  'Certificazione ISO 27001',
                  'Connettività ridondante BGP',
                  'Alimentazione UPS + generatori',
                  'Accesso fisico con biometria',
                ],
              },
              {
                title: 'Backup',
                items: [
                  'Backup incrementali ogni 4 ore',
                  'Backup completi giornalieri',
                  'Replica geografica su sito secondario',
                  'Test di ripristino mensili verificati',
                  'Retention configurabile per tenant',
                ],
              },
              {
                title: 'Monitoraggio',
                items: [
                  'Monitoraggio 24/7 su infrastruttura',
                  'SIEM per rilevamento anomalie',
                  'Alerting automatico al team ops',
                  'SLA uptime 99.9% garantito',
                  'Status page pubblica in tempo reale',
                ],
              },
            ].map((col) => (
              <div key={col.title} className="p-card rounded-card border border-border bg-white" style={{ boxShadow: '0 2px 12px rgba(30,58,95,0.08)' }}>
                <h3 className="font-semibold text-dark mb-5" style={{ fontSize: '18px' }}>{col.title}</h3>
                <ul className="flex flex-col gap-2.5">
                  {col.items.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: '#2A7D4F' }} />
                      <span className="text-sm text-text-muted">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DocumentsDownload />
      <CtaSection />
    </>
  )
}
