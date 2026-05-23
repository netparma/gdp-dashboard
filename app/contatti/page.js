'use client'
import { useState } from 'react'
import { Monitor, Code, Headphones, MapPin, Mail, Phone, Linkedin, Clock, Shield, UserCheck } from 'lucide-react'
import SectionHeader from '@/components/shared/SectionHeader'

function ContactForm({ fields, submitLabel, color }) {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
  }

  return submitted ? (
    <div className="flex items-center gap-2 px-4 py-3 bg-success/10 border border-success/20 rounded-[6px] text-success text-[14px] font-semibold mt-4">
      ✓ Richiesta inviata — ti risponderemo entro 24 ore lavorative.
    </div>
  ) : (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 mt-5">
      {fields.map((field) => (
        <div key={field.name} className="flex flex-col gap-1">
          <label htmlFor={field.name} className="text-[12px] font-semibold text-text-secondary uppercase tracking-wide">
            {field.label}{field.required && ' *'}
          </label>
          {field.type === 'select' ? (
            <select
              id={field.name}
              name={field.name}
              required={field.required}
              className="border border-border rounded-[6px] px-3 py-2.5 text-[14px] text-text-primary focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors bg-white"
            >
              <option value="">Seleziona…</option>
              {field.options.map((o) => <option key={o}>{o}</option>)}
            </select>
          ) : field.type === 'textarea' ? (
            <textarea
              id={field.name}
              name={field.name}
              rows={3}
              required={field.required}
              placeholder={field.placeholder}
              className="border border-border rounded-[6px] px-3 py-2.5 text-[14px] text-text-primary focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors resize-none"
            />
          ) : (
            <input
              id={field.name}
              name={field.name}
              type={field.type || 'text'}
              required={field.required}
              placeholder={field.placeholder}
              className="border border-border rounded-[6px] px-3 py-2.5 text-[14px] text-text-primary focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
            />
          )}
        </div>
      ))}
      <button
        type="submit"
        className={`mt-2 py-3 px-6 rounded-[6px] font-semibold text-[15px] transition-all duration-150 hover:-translate-y-px ${
          color === 'accent' ? 'bg-accent text-text-primary hover:bg-accent/90' :
          color === 'secondary' ? 'bg-secondary text-white hover:bg-primary' :
          color === 'success' ? 'bg-success text-white hover:bg-success/90' :
          'bg-primary text-white hover:bg-secondary'
        }`}
      >
        {submitLabel}
      </button>
    </form>
  )
}

const DEMO_FIELDS = [
  { name: 'nome', label: 'Nome', required: true, placeholder: 'Mario' },
  { name: 'cognome', label: 'Cognome', required: true, placeholder: 'Rossi' },
  { name: 'org', label: 'Organizzazione', required: true, placeholder: 'Autostrade SpA' },
  { name: 'ruolo', label: 'Ruolo', required: true, placeholder: 'Responsabile Ufficio Sinistri' },
  { name: 'email', label: 'Email aziendale', type: 'email', required: true, placeholder: 'mario.rossi@organizzazione.it' },
  { name: 'telefono', label: 'Telefono', type: 'tel', placeholder: '+39 06 0000000' },
  { name: 'note', label: 'Note (opzionale)', type: 'textarea', placeholder: 'Descrivi il tuo contesto operativo…' },
]

const TECH_FIELDS = [
  { name: 'nome', label: 'Nome', required: true, placeholder: 'Mario' },
  { name: 'email', label: 'Email aziendale', type: 'email', required: true, placeholder: 'mario.rossi@organizzazione.it' },
  { name: 'ruolo', label: 'Ruolo', required: true, placeholder: 'IT Manager' },
  { name: 'argomento', label: 'Argomento', type: 'select', required: true, options: ['API & Integrazioni', 'Architettura & Sicurezza', 'SSO / Identity', 'Performance & Scalabilità', 'Altro'] },
]

export default function ContattiPage() {
  return (
    <>
      {/* ── HEADER ────────────────────────────────────────────────────── */}
      <section className="bg-white pt-[120px] pb-8 border-b border-border">
        <div className="container-main text-center">
          <h1 className="text-[38px] md:text-[48px] font-bold text-text-primary leading-[1.1] tracking-[-0.02em] mb-4">
            Parliamo del tuo progetto
          </h1>
          <p className="text-[18px] text-text-secondary max-w-[520px] mx-auto leading-relaxed">
            Il nostro team tecnico è disponibile per sessioni dimostrative, approfondimenti e
            valutazioni in base al contesto operativo.
          </p>
        </div>
      </section>

      {/* ── PERCORSI DI CONTATTO ──────────────────────────────────────── */}
      <section className="bg-bg-base section-padding">
        <div className="container-main">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Demo */}
            <div className="bg-white rounded-card border border-border p-6 shadow-card">
              <div className="w-12 h-12 rounded-[10px] bg-primary/8 flex items-center justify-center mb-4">
                <Monitor className="w-6 h-6 text-primary" strokeWidth={1.75} />
              </div>
              <h2 className="text-[18px] font-semibold text-text-primary mb-2">Richiedi una sessione dimostrativa</h2>
              <p className="text-[14px] text-text-secondary mb-4 leading-relaxed">
                Mostriamo Fixway nel contesto della tua organizzazione, con dati rappresentativi e scenari operativi reali.
              </p>
              <div className="h-px bg-border mb-4" />
              <ContactForm fields={DEMO_FIELDS} submitLabel="Richiedi Demo" color="primary" />
            </div>

            {/* Tecnico */}
            <div className="bg-white rounded-card border border-border p-6 shadow-card">
              <div className="w-12 h-12 rounded-[10px] bg-secondary/8 flex items-center justify-center mb-4">
                <Code className="w-6 h-6 text-secondary" strokeWidth={1.75} />
              </div>
              <h2 className="text-[18px] font-semibold text-text-primary mb-2">Approfondimenti tecnici</h2>
              <p className="text-[14px] text-text-secondary mb-4 leading-relaxed">
                Per responsabili IT, solution architect e valutatori tecnici che necessitano di dettagli su architettura, API e integrazioni.
              </p>
              <div className="h-px bg-border mb-4" />
              <ContactForm fields={TECH_FIELDS} submitLabel="Contatta il Team Tecnico" color="secondary" />
            </div>

            {/* Supporto */}
            <div className="bg-white rounded-card border border-border p-6 shadow-card">
              <div className="w-12 h-12 rounded-[10px] bg-success/8 flex items-center justify-center mb-4">
                <Headphones className="w-6 h-6 text-success" strokeWidth={1.75} />
              </div>
              <h2 className="text-[18px] font-semibold text-text-primary mb-2">Supporto per clienti attivi</h2>
              <p className="text-[14px] text-text-secondary mb-4 leading-relaxed">
                Sei già un'organizzazione che ha adottato Fixway? Accedi al portale di supporto dedicato per ticket e assistenza.
              </p>
              <div className="h-px bg-border mb-4" />
              <div className="flex flex-col gap-2 mb-5">
                {[
                  { label: 'SLA risposta', val: 'Entro 4 ore lavorative' },
                  { label: 'Disponibilità', val: 'Lun-Ven 08:00–18:00' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between text-[13px]">
                    <span className="text-text-secondary">{item.label}:</span>
                    <span className="font-semibold text-text-primary">{item.val}</span>
                  </div>
                ))}
              </div>
              <div className="h-px bg-border mb-5" />
              <button className="btn-primary w-full justify-center bg-success hover:bg-success/90">
                Accedi al Portale Supporto →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── INFO AZIENDALI ────────────────────────────────────────────── */}
      <section className="bg-white section-padding">
        <div className="container-main">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            <div>
              <SectionHeader
                eyebrow="Dove Siamo"
                title="Informazioni aziendali"
              />
              <div className="flex flex-col gap-4">
                {[
                  { icon: MapPin, text: 'Via Example, 00 — 00100 Roma RM' },
                  { icon: Mail, text: 'info@fixway.it' },
                  { icon: Mail, text: 'commerciale@fixway.it (PEC)' },
                  { icon: Phone, text: '+39 06 0000000' },
                  { icon: Linkedin, text: '/company/fixway' },
                ].map((item) => {
                  const Icon = item.icon
                  return (
                    <div key={item.text} className="flex items-center gap-3 text-[15px] text-text-secondary">
                      <Icon className="w-4 h-4 text-primary flex-shrink-0" strokeWidth={1.75} />
                      {item.text}
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="mt-10 lg:mt-0 bg-bg-base rounded-card border border-border overflow-hidden aspect-[4/3] flex items-center justify-center">
              <div className="text-center p-8">
                <MapPin className="w-12 h-12 text-border mx-auto mb-3" />
                <p className="text-[14px] text-text-secondary">Roma, Italia</p>
                <a href="#" className="inline-block mt-3 text-[13px] font-semibold text-primary hover:text-secondary transition-colors">
                  Apri in Google Maps →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── RASSICURAZIONI ────────────────────────────────────────────── */}
      <section className="bg-bg-base section-padding border-t border-border">
        <div className="container-main">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { icon: Clock, title: 'Risposta entro 24h', sub: 'lavorative dalla richiesta' },
              { icon: Shield, title: 'Nessun impegno', sub: 'commerciale richiesto' },
              { icon: UserCheck, title: 'Demo gratuita', sub: 'e riservata alla tua organizzazione' },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="flex flex-col items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-white border border-border flex items-center justify-center shadow-card">
                    <Icon className="w-5 h-5 text-primary" strokeWidth={1.75} />
                  </div>
                  <div>
                    <p className="font-semibold text-[16px] text-text-primary">{item.title}</p>
                    <p className="text-[13px] text-text-secondary">{item.sub}</p>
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
