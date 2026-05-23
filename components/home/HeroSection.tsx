'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { CheckCircle2, Download, ArrowRight } from 'lucide-react'

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
}

const practiceRows = [
  { id: 'FW-2024-00421', tipo: 'Danno manto stradale', assegnatario: 'M. Ferretti', scadenza: '28/05/2025', stato: 'In Lavorazione', statoColor: '#0F4C5C' },
  { id: 'FW-2024-00418', tipo: 'Incidente barriera', assegnatario: 'L. Conti', scadenza: '25/05/2025', stato: 'Aperta', statoColor: '#1E3A5F' },
  { id: 'FW-2024-00415', tipo: 'Segnaletica mancante', assegnatario: 'R. Moretti', scadenza: '22/05/2025', stato: 'Scaduta', statoColor: '#C0392B' },
  { id: 'FW-2024-00412', tipo: 'Danni a guard-rail', assegnatario: 'A. Russo', scadenza: '30/05/2025', stato: 'In Lavorazione', statoColor: '#0F4C5C' },
  { id: 'FW-2024-00410', tipo: 'Oggetti in carreggiata', assegnatario: 'S. Bianchi', scadenza: '18/05/2025', stato: 'Chiusa', statoColor: '#2A7D4F' },
]

export default function HeroSection() {
  return (
    <section
      className="relative flex items-center"
      style={{
        minHeight: '640px',
        height: '100vh',
        background: 'linear-gradient(135deg, #0F1E32 0%, #0F4C5C 100%)',
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 gradient-hero" />

      <div className="container-fixway relative z-10 w-full py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left column */}
          <div className="lg:col-span-6">
            <motion.div
              variants={fadeInUp}
              initial="initial"
              animate="animate"
              transition={{ duration: 0.6 }}
            >
              <span
                className="inline-block mb-6 mono text-xs text-white/70 border border-white/20 rounded px-3 py-1.5"
              >
                ● Software certificato per infrastrutture autostradali
              </span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              initial="initial"
              animate="animate"
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-bold text-white mb-6 leading-tight"
              style={{ fontSize: 'clamp(32px, 5vw, 52px)' }}
            >
              Gestione strutturata dei reclami autostradali
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              initial="initial"
              animate="animate"
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-white/80 mb-8 leading-relaxed"
              style={{ fontSize: '18px', maxWidth: '480px' }}
            >
              Fixway centralizza pratiche, documenti, workflow e SLA in un'unica piattaforma operativa progettata per concessionarie e gestori di infrastrutture.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              initial="initial"
              animate="animate"
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-3 mb-8"
            >
              <Link href="/contatti" className="btn-primary">
                Richiedi una Demo
                <ArrowRight size={16} />
              </Link>
              <Link href="#" className="btn-outline-white">
                <Download size={16} />
                Scarica la Brochure
              </Link>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              initial="initial"
              animate="animate"
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-x-5 gap-y-2"
            >
              {['Conformità GDPR', 'SLA garantiti', 'Audit trail completo'].map((item) => (
                <span key={item} className="flex items-center gap-1.5 text-xs text-white/60">
                  <CheckCircle2 size={13} className="text-success flex-shrink-0" />
                  {item}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right column — Dashboard mockup */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              style={{
                transform: 'perspective(1200px) rotateY(-8deg) rotateX(2deg)',
                transformOrigin: 'center center',
                maxWidth: '560px',
                width: '100%',
              }}
            >
              {/* Browser window */}
              <div
                className="rounded-lg overflow-hidden"
                style={{
                  background: '#ffffff',
                  boxShadow: '0 32px 80px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.1)',
                }}
              >
                {/* Browser header */}
                <div
                  className="flex items-center gap-2 px-4 py-3 border-b"
                  style={{ background: '#F2F4F7', borderColor: '#D8DEE8' }}
                >
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <div
                    className="flex-1 mx-3 rounded px-3 py-1 text-xs text-text-muted mono"
                    style={{ background: '#ffffff', border: '1px solid #D8DEE8' }}
                  >
                    app.fixway.it/pratiche
                  </div>
                </div>

                {/* App header */}
                <div className="px-4 py-3 border-b flex items-center justify-between" style={{ borderColor: '#D8DEE8' }}>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-primary">Dashboard Pratiche</span>
                    <span className="text-xs text-text-muted mono">Maggio 2025</span>
                  </div>
                  <span
                    className="px-2 py-0.5 rounded text-xs font-medium"
                    style={{ background: '#1E3A5F', color: '#ffffff' }}
                  >
                    23 attive
                  </span>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr style={{ background: '#F2F4F7', borderBottom: '1px solid #D8DEE8' }}>
                        <th className="text-left px-4 py-2.5 text-text-muted font-medium mono">N° Pratica</th>
                        <th className="text-left px-4 py-2.5 text-text-muted font-medium">Tipo</th>
                        <th className="text-left px-4 py-2.5 text-text-muted font-medium">Assegnatario</th>
                        <th className="text-left px-4 py-2.5 text-text-muted font-medium mono">Scad. SLA</th>
                        <th className="text-left px-4 py-2.5 text-text-muted font-medium">Stato</th>
                      </tr>
                    </thead>
                    <tbody>
                      {practiceRows.map((row, i) => (
                        <tr
                          key={row.id}
                          style={{ borderBottom: i < practiceRows.length - 1 ? '1px solid #F2F4F7' : 'none' }}
                        >
                          <td className="px-4 py-2.5 mono text-text-muted">{row.id}</td>
                          <td className="px-4 py-2.5 text-text-base font-medium">{row.tipo}</td>
                          <td className="px-4 py-2.5 text-text-muted">{row.assegnatario}</td>
                          <td className="px-4 py-2.5 mono text-text-muted">{row.scadenza}</td>
                          <td className="px-4 py-2.5">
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

                {/* SLA bar */}
                <div className="px-4 py-3 border-t" style={{ background: '#F2F4F7', borderColor: '#D8DEE8' }}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs text-text-muted">SLA rispettati questo mese</span>
                    <span className="text-xs font-semibold mono text-primary">87%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-border overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: '#2A7D4F' }}
                      initial={{ width: 0 }}
                      animate={{ width: '87%' }}
                      transition={{ duration: 1.2, delay: 0.8 }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
