'use client'

import { motion } from 'framer-motion'

const inputSources = ['Portale Web', 'Email', 'PEC', 'Operatore']
const workflowModules = ['Classificazione', 'Istruttoria', 'Approvazione', 'Escalation']
const outputTargets = ['Reclamante', 'Report Dir.', 'Archivio', 'Audit Log']

export default function ArchitectureDiagram() {
  return (
    <section className="section-padding" style={{ background: '#F2F4F7' }}>
      <div className="container-fixway">
        <div className="text-center mb-12">
          <p className="eyebrow mb-3">Architettura Funzionale</p>
          <h2 className="font-bold text-dark mb-4 leading-tight" style={{ fontSize: '36px' }}>
            Flusso operativo end-to-end
          </h2>
          <p className="text-text-muted mx-auto" style={{ fontSize: '17px', maxWidth: '560px' }}>
            Dalla ricezione del reclamo all&apos;archiviazione del fascicolo, Fixway gestisce ogni passaggio in modo strutturato e tracciato.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white border border-border rounded-card overflow-hidden"
          style={{ boxShadow: '0 2px 12px rgba(30,58,95,0.08)' }}
        >
          <div className="p-8">
            <div className="grid grid-cols-3 gap-4 items-center">
              {/* Input */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-text-muted mb-4 text-center">Intake</p>
                <div className="flex flex-col gap-2">
                  {inputSources.map((src) => (
                    <div
                      key={src}
                      className="px-4 py-2.5 rounded border text-sm text-center font-medium text-text-muted"
                      style={{ background: '#F2F4F7', borderColor: '#D8DEE8' }}
                    >
                      {src}
                    </div>
                  ))}
                </div>
              </div>

              {/* Arrow + Core */}
              <div className="flex flex-col items-center">
                <svg width="100%" height="24" viewBox="0 0 200 24" className="mb-4">
                  <defs>
                    <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                      <path d="M0,0 L0,6 L8,3 z" fill="#1E3A5F" />
                    </marker>
                  </defs>
                  <line x1="0" y1="12" x2="185" y2="12" stroke="#1E3A5F" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#arrow)" />
                </svg>

                <div
                  className="w-full rounded-lg p-5 text-center mb-4"
                  style={{ background: '#1E3A5F' }}
                >
                  <p className="text-xs font-bold uppercase tracking-widest text-accent mb-1">Fixway Core</p>
                  <p className="text-white text-sm font-semibold">Motore di Workflow</p>
                  <div className="mt-3 flex flex-col gap-1.5">
                    {workflowModules.map((mod) => (
                      <div
                        key={mod}
                        className="px-3 py-1 rounded text-xs text-white/80 text-center"
                        style={{ background: 'rgba(255,255,255,0.1)' }}
                      >
                        {mod}
                      </div>
                    ))}
                  </div>
                </div>

                <svg width="100%" height="24" viewBox="0 0 200 24">
                  <line x1="15" y1="12" x2="200" y2="12" stroke="#1E3A5F" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#arrow)" />
                </svg>
              </div>

              {/* Output */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-text-muted mb-4 text-center">Output</p>
                <div className="flex flex-col gap-2">
                  {outputTargets.map((tgt) => (
                    <div
                      key={tgt}
                      className="px-4 py-2.5 rounded border text-sm text-center font-medium"
                      style={{ background: '#F2F4F7', borderColor: '#D8DEE8', color: '#1A2332' }}
                    >
                      {tgt}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom row: horizontal services */}
            <div className="mt-8 pt-6 border-t border-border">
              <p className="text-xs font-semibold uppercase tracking-widest text-text-muted mb-4 text-center">
                Servizi trasversali
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {['Audit Trail', 'RBAC & Permessi', 'Notifiche & Alert', 'API & Integrazioni'].map((svc) => (
                  <div
                    key={svc}
                    className="px-3 py-2 rounded border text-xs text-center font-medium text-text-muted"
                    style={{ background: '#F2F4F7', borderColor: '#D8DEE8' }}
                  >
                    {svc}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
