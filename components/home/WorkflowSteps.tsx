'use client'

import { motion } from 'framer-motion'
import SectionHeader from '@/components/ui/SectionHeader'

const steps = [
  {
    number: '01',
    label: 'Apertura',
    desc: 'Reclamo ricevuto',
    detail: 'Acquisizione da portale, email o operatore. Assegnazione numero pratica univoco.',
    highlight: false,
  },
  {
    number: '02',
    label: 'Classificazione',
    desc: 'Tipologia & Priorità SLA',
    detail: 'Categorizzazione per tipo danno, posizione e reclamante. Calcolo automatico SLA.',
    highlight: false,
  },
  {
    number: '03',
    label: 'Istruttoria',
    desc: 'Documenti & Lavorazione',
    detail: 'Raccolta perizie, fotografie, relazioni tecniche. Comunicazioni con reclamante.',
    highlight: true,
  },
  {
    number: '04',
    label: 'Validazione',
    desc: 'Approvazione Responsabile',
    detail: 'Revisione da parte del responsabile ufficio. Eventuale richiesta integrazioni.',
    highlight: false,
  },
  {
    number: '05',
    label: 'Chiusura',
    desc: 'Esito & Archiviazione',
    detail: 'Comunicazione esito al reclamante. Archiviazione documentazione e chiusura pratica.',
    highlight: false,
  },
]

export default function WorkflowSteps() {
  return (
    <section className="section-padding" style={{ background: '#F2F4F7' }}>
      <div className="container-fixway">
        <SectionHeader
          eyebrow="Workflow Reclami"
          title="Il ciclo di vita operativo del reclamo"
          subtitle="Ogni pratica segue un percorso strutturato e controllato, con responsabilità definite per ogni fase e tracciamento completo delle transizioni di stato."
        />

        {/* Steps — Desktop horizontal */}
        <div className="hidden md:block relative">
          {/* Connector line */}
          <div
            className="absolute top-10 left-[10%] right-[10%] h-px"
            style={{
              borderTop: '2px dashed #D8DEE8',
              zIndex: 0,
            }}
          />

          <div className="relative z-10 grid grid-cols-5 gap-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col items-center text-center"
              >
                {/* Circle */}
                <div
                  className="w-20 h-20 rounded-full flex flex-col items-center justify-center mb-4 border-2"
                  style={{
                    background: step.highlight ? '#F4A261' : '#ffffff',
                    borderColor: step.highlight ? '#F4A261' : '#D8DEE8',
                    boxShadow: step.highlight ? '0 4px 20px rgba(244,162,97,0.3)' : '0 2px 12px rgba(30,58,95,0.08)',
                  }}
                >
                  <span
                    className="mono font-semibold text-xs"
                    style={{ color: step.highlight ? '#1A2332' : '#5C6B7A' }}
                  >
                    {step.number}
                  </span>
                </div>

                <h4
                  className="font-semibold mb-1"
                  style={{
                    fontSize: '15px',
                    color: step.highlight ? '#1E3A5F' : '#1A2332',
                  }}
                >
                  {step.label}
                </h4>
                <p className="text-xs font-medium text-text-muted mb-2">{step.desc}</p>
                <p className="text-xs text-text-muted leading-relaxed">{step.detail}</p>

                {step.highlight && (
                  <span
                    className="mt-2 px-2 py-0.5 rounded text-xs font-medium"
                    style={{ background: '#FEF3E2', color: '#C47A3A' }}
                  >
                    Fase centrale
                  </span>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile vertical */}
        <div className="md:hidden flex flex-col gap-4">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex gap-4"
            >
              <div className="flex flex-col items-center">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center border-2 flex-shrink-0"
                  style={{
                    background: step.highlight ? '#F4A261' : '#ffffff',
                    borderColor: step.highlight ? '#F4A261' : '#D8DEE8',
                  }}
                >
                  <span className="mono text-xs font-semibold" style={{ color: step.highlight ? '#1A2332' : '#5C6B7A' }}>
                    {step.number}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div className="w-px flex-1 mt-2" style={{ background: '#D8DEE8', minHeight: '32px' }} />
                )}
              </div>
              <div className="pb-4">
                <h4 className="font-semibold text-dark mb-0.5" style={{ fontSize: '15px' }}>{step.label}</h4>
                <p className="text-xs text-text-muted mb-1">{step.desc}</p>
                <p className="text-xs text-text-muted leading-relaxed">{step.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Audit note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="mono text-xs text-text-muted">
            // Ogni transizione di stato è registrata nell&apos;audit trail con timestamp e operatore
          </p>
        </motion.div>
      </div>
    </section>
  )
}
