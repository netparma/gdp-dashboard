'use client'

import { motion } from 'framer-motion'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import StatCard from '@/components/ui/StatCard'

const checks = [
  'Centralizzazione di tutte le pratiche sinistro in un unico sistema operativo',
  'Workflow configurabili sulle specificità di ogni concessionaria',
  'Conformità normativa integrata: GDPR, CAP, normative ANAS',
  'Reportistica direzionale e audit trail immodificabile',
]

const stats = [
  { value: '100%', label: 'Tracciabilità pratiche' },
  { value: 'GDPR', label: 'Conformità certificata' },
  { value: 'N+', label: 'Workflow configurabili' },
  { value: 'Multi', label: 'Formato documenti' },
]

export default function ProductIntro() {
  return (
    <section className="section-padding bg-white">
      <div className="container-fixway">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left */}
          <motion.div
            className="lg:col-span-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="eyebrow mb-3">Piattaforma Operativa</p>
            <h2 className="font-bold text-dark mb-5 leading-tight" style={{ fontSize: '36px' }}>
              Una piattaforma progettata per il settore infrastrutturale
            </h2>
            <p className="text-text-muted mb-8 leading-relaxed" style={{ fontSize: '17px' }}>
              Fixway nasce dall'analisi approfondita dei processi operativi delle concessionarie autostradali italiane. Ogni funzionalità risponde a una necessità reale: dalla gestione del primo contatto con il reclamante fino all'archiviazione dell'esito finale, passando per l'istruttoria documentale e l'approvazione gerarchica.
            </p>
            <ul className="flex flex-col gap-3 mb-8">
              {checks.map((check) => (
                <li key={check} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-success flex-shrink-0 mt-0.5" />
                  <span className="text-text-muted text-sm leading-relaxed">{check}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/prodotto"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-secondary transition-colors"
            >
              Scopri il prodotto in dettaglio
              <ArrowRight size={15} />
            </Link>
          </motion.div>

          {/* Right — Stats grid */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <StatCard value={stat.value} label={stat.label} />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
