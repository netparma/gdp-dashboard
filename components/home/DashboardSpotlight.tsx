'use client'

import { motion } from 'framer-motion'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const bullets = [
  'Monitoraggio in tempo reale di tutte le pratiche aperte con indicatori SLA',
  'Assegnazione automatica in base al profilo dell\'operatore e alla tipologia',
  'Alert configurabili via email e sistema interno per scadenze imminenti',
]

const tableRows = [
  { id: 'FW-2025-00421', tipo: 'Sinistro veicolare', assegnatario: 'M. Ferretti', scadenza: '28/05/2025', stato: 'In Lavorazione', statoColor: '#0F4C5C' },
  { id: 'FW-2025-00418', tipo: 'Danno manto stradale', assegnatario: 'L. Conti', scadenza: '25/05/2025', stato: 'Aperta', statoColor: '#1E3A5F' },
  { id: 'FW-2025-00415', tipo: 'Incidente con feriti', assegnatario: 'R. Moretti', scadenza: '22/05/2025', stato: 'Scaduta', statoColor: '#C0392B' },
  { id: 'FW-2025-00412', tipo: 'Guard-rail danneggiato', assegnatario: 'A. Russo', scadenza: '30/05/2025', stato: 'In Lavorazione', statoColor: '#0F4C5C' },
  { id: 'FW-2025-00409', tipo: 'Segnaletica assente', assegnatario: 'S. Bianchi', scadenza: '18/05/2025', stato: 'Chiusa', statoColor: '#2A7D4F' },
]

export default function DashboardSpotlight() {
  return (
    <section
      style={{
        background: 'linear-gradient(135deg, #1E3A5F 0%, #0F4C5C 100%)',
        padding: '96px 0',
      }}
    >
      <div className="container-fixway">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          {/* Left */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="eyebrow mb-4">Dashboard Operativa</p>
            <h2 className="font-bold text-white mb-5 leading-tight" style={{ fontSize: '36px' }}>
              Visibilità completa sulle pratiche in tempo reale
            </h2>
            <p className="text-white/70 mb-8 leading-relaxed" style={{ fontSize: '16px' }}>
              La dashboard operativa di Fixway offre una visione centralizzata di tutte le pratiche attive, con indicatori di performance, scadenze SLA e stato di avanzamento aggiornati in tempo reale.
            </p>
            <ul className="flex flex-col gap-4 mb-8">
              {bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3">
                  <CheckCircle2 size={16} className="text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-white/70 text-sm leading-relaxed">{bullet}</span>
                </li>
              ))}
            </ul>
            <Link href="/funzionalita#sla" className="btn-outline-white inline-flex">
              Esplora il modulo SLA
              <ArrowRight size={15} />
            </Link>
          </motion.div>

          {/* Right — SLA Table mockup */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div
              className="rounded-lg overflow-hidden"
              style={{
                background: '#ffffff',
                boxShadow: '0 24px 60px rgba(0,0,0,0.3)',
              }}
            >
              {/* App header */}
              <div
                className="px-5 py-3.5 flex items-center gap-4 border-b"
                style={{ background: '#F2F4F7', borderColor: '#D8DEE8' }}
              >
                <span className="text-xs font-semibold text-primary">Fixway</span>
                <span className="text-xs text-text-muted">/</span>
                <span className="text-xs text-text-muted">Pratiche</span>
                <span className="text-xs text-text-muted">/</span>
                <span className="text-xs font-medium text-text-base">Monitoraggio SLA</span>
                <div className="ml-auto">
                  <span className="px-2 py-0.5 rounded text-xs mono" style={{ background: '#FEF3E2', color: '#C47A3A' }}>
                    Maggio 2025
                  </span>
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr style={{ background: '#F2F4F7', borderBottom: '1px solid #D8DEE8' }}>
                      <th className="text-left px-5 py-3 text-xs text-text-muted font-medium mono">N° Pratica</th>
                      <th className="text-left px-5 py-3 text-xs text-text-muted font-medium">Tipo</th>
                      <th className="text-left px-5 py-3 text-xs text-text-muted font-medium">Assegnatario</th>
                      <th className="text-left px-5 py-3 text-xs text-text-muted font-medium mono">Scadenza SLA</th>
                      <th className="text-left px-5 py-3 text-xs text-text-muted font-medium">Stato</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tableRows.map((row, i) => (
                      <tr
                        key={row.id}
                        style={{ borderBottom: i < tableRows.length - 1 ? '1px solid #F2F4F7' : 'none' }}
                        className="hover:bg-surface/50 transition-colors"
                      >
                        <td className="px-5 py-3 text-xs mono text-text-muted">{row.id}</td>
                        <td className="px-5 py-3 text-xs text-text-base font-medium">{row.tipo}</td>
                        <td className="px-5 py-3 text-xs text-text-muted">{row.assegnatario}</td>
                        <td className="px-5 py-3 text-xs mono text-text-muted">{row.scadenza}</td>
                        <td className="px-5 py-3">
                          <span
                            className="px-2 py-0.5 rounded text-white text-xs font-medium"
                            style={{ background: row.statoColor }}
                          >
                            {row.stato}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* SLA Progress bar */}
              <div className="px-5 py-4 border-t" style={{ background: '#F2F4F7', borderColor: '#D8DEE8' }}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-text-muted font-medium">SLA rispettati questo mese</span>
                  <span className="text-xs font-bold mono text-primary">87%</span>
                </div>
                <div className="h-2 rounded-full bg-border overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: '#2A7D4F' }}
                    initial={{ width: 0 }}
                    whileInView={{ width: '87%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4, delay: 0.3 }}
                  />
                </div>
                <p className="text-xs text-text-muted mt-1.5 mono">23 di 26 pratiche chiuse entro i termini</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
