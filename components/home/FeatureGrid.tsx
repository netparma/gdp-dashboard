'use client'

import { motion } from 'framer-motion'
import {
  ClipboardList,
  Workflow,
  FolderOpen,
  Timer,
  BarChart3,
  ShieldCheck,
} from 'lucide-react'
import Link from 'next/link'
import SectionHeader from '@/components/ui/SectionHeader'

const features = [
  {
    icon: ClipboardList,
    title: 'Gestione Pratiche',
    description: 'Apertura, classificazione, assegnazione e tracciamento dello stato delle pratiche sinistro lungo l\'intero ciclo di vita.',
    href: '/funzionalita#pratiche',
  },
  {
    icon: Workflow,
    title: 'Workflow Operativi',
    description: 'Processi configurabili, gestione delle approvazioni multi-livello ed escalation automatiche al superamento dei parametri SLA.',
    href: '/funzionalita#workflow',
  },
  {
    icon: FolderOpen,
    title: 'Gestione Documentale',
    description: 'Repository centralizzato con versioning, controllo degli accessi per ruolo e supporto multi-formato (PDF, XML, TIFF, CAD).',
    href: '/funzionalita#documentale',
  },
  {
    icon: Timer,
    title: 'Monitoraggio SLA',
    description: 'Dashboard real-time per il controllo delle scadenze, sistema di alert configurabili e reportistica analitica sulle performance.',
    href: '/funzionalita#sla',
  },
  {
    icon: BarChart3,
    title: 'Reportistica & KPI',
    description: 'Cruscotti direzionali con indicatori di performance, funzionalità di export verso sistemi BI e aggregazione dati per periodo.',
    href: '/funzionalita#reportistica',
  },
  {
    icon: ShieldCheck,
    title: 'Audit Trail',
    description: 'Registro cronologico completo e immodificabile di ogni operazione. Certificazione della conformità normativa e tracciabilità per audit esterni.',
    href: '/funzionalita#audit',
  },
]

export default function FeatureGrid() {
  return (
    <section className="section-padding" style={{ background: '#F2F4F7' }}>
      <div className="container-fixway">
        <SectionHeader
          eyebrow="Moduli Funzionali"
          title="Le funzionalità core della piattaforma"
          subtitle="Ogni modulo è progettato per rispondere alle esigenze operative specifiche degli uffici sinistri e delle direzioni tecniche delle concessionarie autostradali."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group bg-white border border-border rounded-card p-card transition-all duration-200 hover:-translate-y-1 cursor-default"
                style={{
                  boxShadow: '0 2px 12px rgba(30,58,95,0.08)',
                }}
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-5 transition-colors group-hover:bg-primary/10"
                  style={{ background: '#F2F4F7' }}
                >
                  <Icon size={24} className="text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="font-semibold text-dark mb-3" style={{ fontSize: '20px' }}>
                  {feature.title}
                </h3>
                <p className="text-text-muted text-sm leading-relaxed mb-5">
                  {feature.description}
                </p>
                <Link
                  href={feature.href}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  Approfondisci →
                </Link>

                {/* Top border accent on hover */}
                <div
                  className="absolute top-0 left-0 right-0 h-0.5 rounded-t-card bg-primary opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
