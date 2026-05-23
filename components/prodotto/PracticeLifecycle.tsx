'use client'

import { motion } from 'framer-motion'
import {
  FilePlus,
  Tags,
  Search,
  FileCheck,
  CheckSquare,
  MessageSquare,
  Archive,
} from 'lucide-react'

const lifecycle = [
  {
    icon: FilePlus,
    stato: 'Apertura',
    chi: 'Operatore / Sistema',
    sla: 'T0',
    descrizione: 'Creazione pratica, acquisizione dati reclamante, assegnazione numero univoco progressivo.',
  },
  {
    icon: Tags,
    stato: 'Classificazione',
    chi: 'Operatore Senior',
    sla: 'T0 + 24h',
    descrizione: 'Categorizzazione per tipologia danno, calcolo automatico SLA applicabile, assegnazione team.',
  },
  {
    icon: Search,
    stato: 'Istruttoria',
    chi: 'Operatore Sinistri',
    sla: 'T0 + 30gg',
    descrizione: 'Raccolta documentazione, sopralluoghi, perizie tecniche e comunicazioni con il reclamante.',
  },
  {
    icon: FileCheck,
    stato: 'Documentazione',
    chi: 'Operatore / Legale',
    sla: 'T0 + 45gg',
    descrizione: 'Completamento fascicolo documentale, verifica integrità e conformità documentazione acquisita.',
  },
  {
    icon: CheckSquare,
    stato: 'Validazione',
    chi: 'Responsabile Ufficio',
    sla: 'T0 + 50gg',
    descrizione: 'Revisione pratica e documentazione, approvazione per la chiusura o richiesta di integrazioni.',
  },
  {
    icon: MessageSquare,
    stato: 'Comunicazione Esito',
    chi: 'Operatore / Sistema',
    sla: 'T0 + 60gg',
    descrizione: 'Invio comunicazione formale dell\'esito al reclamante tramite PEC o raccomandata A/R.',
  },
  {
    icon: Archive,
    stato: 'Archiviazione',
    chi: 'Sistema automatico',
    sla: 'T0 + 65gg',
    descrizione: 'Archiviazione definitiva del fascicolo con retention configurabile. Disponibile per audit.',
  },
]

export default function PracticeLifecycle() {
  return (
    <section className="section-padding" style={{ background: '#F2F4F7' }}>
      <div className="container-fixway">
        <div className="text-center mb-12">
          <p className="eyebrow mb-3">Ciclo di Vita</p>
          <h2 className="font-bold text-dark mb-4 leading-tight" style={{ fontSize: '36px' }}>
            Gli stati operativi di una pratica
          </h2>
          <p className="text-text-muted mx-auto" style={{ fontSize: '17px', maxWidth: '560px' }}>
            Ogni pratica percorre un ciclo di vita definito, con responsabilità chiare per ogni stato e SLA monitorati automaticamente dal sistema.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {lifecycle.map((step, i) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.stato}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="flex gap-6 mb-0"
              >
                {/* Timeline indicator */}
                <div className="flex flex-col items-center">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 border-2"
                    style={{
                      background: i === 2 ? '#1E3A5F' : '#ffffff',
                      borderColor: i === 2 ? '#1E3A5F' : '#D8DEE8',
                    }}
                  >
                    <Icon
                      size={16}
                      style={{ color: i === 2 ? '#F4A261' : '#1E3A5F' }}
                      strokeWidth={1.5}
                    />
                  </div>
                  {i < lifecycle.length - 1 && (
                    <div className="w-px flex-1 my-1" style={{ background: '#D8DEE8', minHeight: '32px' }} />
                  )}
                </div>

                {/* Content */}
                <div
                  className="flex-1 pb-6 rounded-card mb-1"
                >
                  <div className="flex flex-wrap items-center gap-3 mb-1.5">
                    <h4 className="font-semibold text-dark" style={{ fontSize: '16px' }}>
                      {step.stato}
                    </h4>
                    <span
                      className="px-2 py-0.5 rounded text-xs mono font-medium"
                      style={{ background: '#1E3A5F', color: '#F4A261' }}
                    >
                      SLA: {step.sla}
                    </span>
                    <span className="text-xs text-text-muted">
                      → {step.chi}
                    </span>
                  </div>
                  <p className="text-sm text-text-muted leading-relaxed">
                    {step.descrizione}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
