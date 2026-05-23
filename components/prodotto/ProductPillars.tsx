'use client'

import { motion } from 'framer-motion'
import { Zap, ShieldCheck, LayoutDashboard } from 'lucide-react'

const pillars = [
  {
    icon: Zap,
    title: 'Operatività',
    description: 'Fixway accelera ogni fase del processo di gestione reclami: dall\'acquisizione iniziale alla chiusura definitiva. Gli operatori trovano in un unico ambiente tutto ciò di cui hanno bisogno per lavorare in modo efficiente senza passaggi tra sistemi diversi.',
  },
  {
    icon: ShieldCheck,
    title: 'Conformità',
    description: 'La conformità normativa è integrata nell\'architettura della piattaforma. GDPR, normative ANAS e requisiti specifici delle concessionarie sono gestiti nativamente dal sistema, riducendo il rischio di non conformità e le responsabilità amministrative.',
  },
  {
    icon: LayoutDashboard,
    title: 'Controllo',
    description: 'Direzioni e responsabili dispongono di visibilità completa su volumi, SLA, performance degli uffici e andamento delle pratiche. Le decisioni operative si basano su dati affidabili e aggiornati in tempo reale.',
  },
]

export default function ProductPillars() {
  return (
    <section className="section-padding bg-white">
      <div className="container-fixway">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <p className="eyebrow mb-3">Architettura concettuale</p>
          <h2 className="font-bold text-dark mb-5 leading-tight" style={{ fontSize: '36px' }}>
            Tre pilastri fondamentali
          </h2>
          <p className="text-text-muted leading-relaxed" style={{ fontSize: '17px' }}>
            Fixway è costruito attorno a tre principi guida che guidano ogni scelta progettuale: l&apos;operatività quotidiana degli utenti, la conformità normativa e il controllo gestionale.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="text-center"
              >
                <div
                  className="w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-6"
                  style={{ background: '#F2F4F7' }}
                >
                  <Icon size={28} className="text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="font-semibold text-dark mb-4" style={{ fontSize: '22px' }}>
                  {pillar.title}
                </h3>
                <p className="text-text-muted leading-relaxed" style={{ fontSize: '15px' }}>
                  {pillar.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
