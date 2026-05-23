'use client'

import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

const obligations = [
  {
    title: 'Base giuridica del trattamento',
    items: [
      'Contratto di servizio con l\'utente (Art. 6.1.b)',
      'Obbligo legale della concessionaria (Art. 6.1.c)',
      'Interesse legittimo per la prevenzione frodi',
    ],
  },
  {
    title: 'Diritti degli interessati',
    items: [
      'Accesso ai dati personali trattati',
      'Portabilità in formato strutturato',
      'Cancellazione entro i limiti di legge',
      'Opposizione al trattamento',
    ],
  },
  {
    title: 'Misure tecniche e organizzative',
    items: [
      'Pseudonimizzazione dei dati reclamante',
      'Minimizzazione: solo dati necessari',
      'Retention policy configurabile per tipologia',
      'Data Breach Notification automatica',
    ],
  },
  {
    title: 'Registro dei trattamenti',
    items: [
      'Mappatura completa dei flussi dati',
      'Tipologie, finalità e basi giuridiche',
      'Identificazione data processor e sub-processor',
      'Aggiornamento automatico alla modifica configurazioni',
    ],
  },
]

export default function GdprSection() {
  return (
    <section className="section-padding" style={{ background: '#F2F4F7' }}>
      <div className="container-fixway">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="eyebrow mb-3">Conformità GDPR</p>
            <h2 className="font-bold text-dark mb-5 leading-tight" style={{ fontSize: '36px' }}>
              Adempimenti GDPR integrati nella piattaforma
            </h2>
            <p className="text-text-muted mb-8 leading-relaxed" style={{ fontSize: '16px' }}>
              Fixway è stato progettato con il principio di Privacy by Design: ogni funzione che tratta dati personali è stata analizzata rispetto ai requisiti del Regolamento UE 2016/679 (GDPR), traducendo gli obblighi normativi in funzionalità operative concrete.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              {obligations.map((group) => (
                <div key={group.title}>
                  <h4 className="font-semibold text-dark mb-3 text-sm">{group.title}</h4>
                  <ul className="flex flex-col gap-2">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 size={14} className="text-success flex-shrink-0 mt-0.5" />
                        <span className="text-xs text-text-muted leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* DPO note */}
            <div
              className="rounded-md p-5"
              style={{ border: '1px solid #F4A261', background: '#FEF9F4' }}
            >
              <p className="text-xs font-semibold text-accent mb-2 uppercase tracking-wide">Nota DPO</p>
              <p className="text-sm text-text-muted leading-relaxed">
                Fixway mette a disposizione del DPO del cliente un modulo dedicato per la gestione delle richieste degli interessati, la tenuta del Registro dei Trattamenti e la reportistica di conformità. Il DPO può accedere a una vista consolidata di tutti i trattamenti attivi.
              </p>
            </div>
          </motion.div>

          {/* Right — Data flow */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div
              className="rounded-card border border-border bg-white p-6"
              style={{ boxShadow: '0 2px 12px rgba(30,58,95,0.08)' }}
            >
              <h4 className="font-semibold text-dark mb-5 text-sm">Ciclo dati GDPR</h4>
              <div className="flex flex-col gap-3">
                {[
                  { step: '01', label: 'Raccolta', desc: 'Dati acquisiti con consenso informato e base giuridica' },
                  { step: '02', label: 'Trattamento', desc: 'Elaborazione in ambiente sicuro con pseudonimizzazione' },
                  { step: '03', label: 'Conservazione', desc: 'Retention policy per tipologia, allineata ai termini legali' },
                  { step: '04', label: 'Cancellazione', desc: 'Eliminazione sicura o anonimizzazione a fine retention' },
                  { step: '05', label: 'Audit', desc: 'Registro completo per dimostrare la conformità al Garante' },
                ].map((item, i, arr) => (
                  <div key={item.step} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ background: '#1E3A5F' }}
                      >
                        <span className="mono text-xs text-white font-semibold">{item.step}</span>
                      </div>
                      {i < arr.length - 1 && (
                        <div className="w-px flex-1 my-1" style={{ background: '#D8DEE8', minHeight: '20px' }} />
                      )}
                    </div>
                    <div className="pb-2">
                      <p className="text-sm font-semibold text-dark mb-0.5">{item.label}</p>
                      <p className="text-xs text-text-muted leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
