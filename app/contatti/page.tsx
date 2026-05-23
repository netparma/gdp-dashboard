import type { Metadata } from 'next'
import Link from 'next/link'
import { MapPin, Phone, Mail, Clock, ExternalLink, CheckCircle2 } from 'lucide-react'
import { DemoForm, TechForm } from '@/components/contatti/ContactForm'

export const metadata: Metadata = {
  title: 'Contatti — Fixway',
  description: 'Richiedi una demo di Fixway, contatta il team tecnico o accedi al portale supporto. Risposta garantita entro 24 ore lavorative.',
}

export default function ContattiPage() {
  return (
    <>
      {/* Header */}
      <section className="section-padding bg-white border-b border-border">
        <div className="container-fixway text-center">
          <p className="eyebrow mb-3">Contatti</p>
          <h1 className="font-bold text-dark mb-4 leading-tight" style={{ fontSize: 'clamp(26px, 3.5vw, 42px)' }}>
            Come possiamo aiutarti?
          </h1>
          <p className="text-text-muted mx-auto" style={{ fontSize: '17px', maxWidth: '480px' }}>
            Seleziona il percorso più adatto alla tua esigenza. Il nostro team risponde entro 24 ore lavorative.
          </p>
        </div>
      </section>

      {/* Contact cards */}
      <section className="section-padding" style={{ background: '#F2F4F7' }}>
        <div className="container-fixway">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Demo form */}
            <div className="lg:col-span-1 bg-white rounded-card border border-border p-card" style={{ boxShadow: '0 4px 20px rgba(30,58,95,0.10)', borderTop: '3px solid #1E3A5F' }}>
              <div className="mb-6">
                <h2 className="font-bold text-dark mb-2" style={{ fontSize: '22px' }}>Demo & Valutazione</h2>
                <p className="text-text-muted text-sm leading-relaxed">
                  Richiedi una demo personalizzata della piattaforma. Un consulente ti guiderà tra le funzionalità più rilevanti per la tua organizzazione.
                </p>
              </div>
              <DemoForm />
            </div>

            {/* Tech form */}
            <div className="bg-white rounded-card border border-border p-card" style={{ boxShadow: '0 2px 12px rgba(30,58,95,0.08)', borderTop: '3px solid #0F4C5C' }}>
              <div className="mb-6">
                <h2 className="font-bold text-dark mb-2" style={{ fontSize: '22px' }}>Informazioni Tecniche</h2>
                <p className="text-text-muted text-sm leading-relaxed">
                  Domande sull&apos;architettura, le integrazioni API, la sicurezza o la configurazione? Il team tecnico è a tua disposizione.
                </p>
              </div>
              <TechForm />
            </div>

            {/* Supporto */}
            <div className="bg-white rounded-card border border-border p-card" style={{ boxShadow: '0 2px 12px rgba(30,58,95,0.08)', borderTop: '3px solid #F4A261' }}>
              <div className="mb-6">
                <h2 className="font-bold text-dark mb-2" style={{ fontSize: '22px' }}>Supporto Clienti</h2>
                <p className="text-text-muted text-sm leading-relaxed">
                  Per i clienti attivi: accedi al portale supporto dedicato per apertura ticket, consultazione knowledge base e assistenza diretta.
                </p>
              </div>

              <div className="flex flex-col gap-5 mb-8">
                <div className="rounded-md p-4 border border-border">
                  <h4 className="font-semibold text-dark text-sm mb-3">SLA Supporto</h4>
                  <div className="flex flex-col gap-2.5">
                    {[
                      { level: 'P1 — Bloccante', sla: '< 4 ore', color: '#C0392B' },
                      { level: 'P2 — Critico', sla: '< 8 ore', color: '#D97706' },
                      { level: 'P3 — Standard', sla: '< 48 ore', color: '#1E3A5F' },
                      { level: 'P4 — Bassa priorità', sla: '< 5 gg', color: '#5C6B7A' },
                    ].map((item) => (
                      <div key={item.level} className="flex items-center justify-between">
                        <span className="text-xs text-text-muted">{item.level}</span>
                        <span className="mono text-xs font-semibold" style={{ color: item.color }}>{item.sla}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-md p-4" style={{ background: '#F2F4F7' }}>
                  <p className="text-xs text-text-muted mb-1 font-medium">Disponibilità</p>
                  <div className="flex items-center gap-2">
                    <Clock size={13} className="text-text-muted" />
                    <span className="text-xs text-text-muted">Lun — Ven, 08:30 — 18:00 CET</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1.5">
                    <Clock size={13} className="text-success" />
                    <span className="text-xs text-success">Reperibilità H24 per P1 bloccanti</span>
                  </div>
                </div>
              </div>

              <a
                href="#"
                className="btn-primary w-full justify-center"
              >
                <ExternalLink size={15} />
                Accedi al Portale Supporto
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Company info */}
      <section className="section-padding bg-white">
        <div className="container-fixway">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="eyebrow mb-3">Informazioni aziendali</p>
              <h2 className="font-bold text-dark mb-6" style={{ fontSize: '32px' }}>
                Fixway S.r.l.
              </h2>
              <div className="flex flex-col gap-5">
                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: '#F2F4F7' }}
                  >
                    <MapPin size={18} className="text-primary" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-semibold text-dark text-sm mb-0.5">Sede legale</p>
                    <p className="text-text-muted text-sm">Via delle Infrastrutture, 24<br />20121 Milano (MI)</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: '#F2F4F7' }}
                  >
                    <Phone size={18} className="text-primary" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-semibold text-dark text-sm mb-0.5">Centralino</p>
                    <p className="text-text-muted text-sm mono">+39 02 1234 5678</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: '#F2F4F7' }}
                  >
                    <Mail size={18} className="text-primary" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-semibold text-dark text-sm mb-0.5">Email</p>
                    <p className="text-text-muted text-sm mono">info@fixway.it</p>
                    <p className="text-text-muted text-sm mono">supporto@fixway.it</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: '#F2F4F7' }}
                  >
                    <Clock size={18} className="text-primary" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-semibold text-dark text-sm mb-0.5">Orari ufficio</p>
                    <p className="text-text-muted text-sm">Lunedì — Venerdì: 08:30 — 18:00<br />Sabato e festivi: chiuso</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-4 rounded-md border border-border">
                <p className="mono text-xs text-text-muted">
                  P.IVA IT12345678901 · REA MI-1234567 · Cap. Soc. €100.000 i.v.
                </p>
              </div>
            </div>

            {/* Map placeholder */}
            <div
              className="rounded-card border border-border overflow-hidden flex items-center justify-center"
              style={{ height: '380px', background: '#F2F4F7' }}
            >
              <div className="text-center">
                <MapPin size={40} className="text-border mx-auto mb-3" />
                <p className="text-text-muted text-sm">Mappa interattiva</p>
                <p className="text-xs text-text-muted mono mt-1">Via delle Infrastrutture, 24 — Milano</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reassurances */}
      <section className="section-padding" style={{ background: '#F2F4F7' }}>
        <div className="container-fixway">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Clock,
                title: 'Risposta entro 24h',
                desc: 'Garantiamo una risposta a tutte le richieste entro 24 ore lavorative dalla ricezione.',
              },
              {
                icon: CheckCircle2,
                title: 'Nessun impegno',
                desc: 'La demo è gratuita e senza vincoli. Puoi valutare la piattaforma in totale libertà.',
              },
              {
                icon: CheckCircle2,
                title: 'Demo gratuita',
                desc: 'Sessione dimostrativa personalizzata con un consulente dedicato, senza costi.',
              },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="flex gap-4 bg-white p-6 rounded-card border border-border"
                  style={{ boxShadow: '0 2px 12px rgba(30,58,95,0.06)' }}
                >
                  <Icon size={24} className="text-success flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div>
                    <h3 className="font-semibold text-dark mb-1.5" style={{ fontSize: '16px' }}>{item.title}</h3>
                    <p className="text-xs text-text-muted leading-relaxed">{item.desc}</p>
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
