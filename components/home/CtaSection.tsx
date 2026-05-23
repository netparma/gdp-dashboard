'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Download } from 'lucide-react'

export default function CtaSection() {
  return (
    <section
      className="section-padding"
      style={{ background: '#1E3A5F' }}
    >
      <div className="container-fixway">
        <motion.div
          className="text-center max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-bold text-white mb-5 leading-tight" style={{ fontSize: '36px' }}>
            Pronti a ottimizzare la gestione dei reclami?
          </h2>
          <p className="text-white/70 mb-10 leading-relaxed" style={{ fontSize: '17px' }}>
            Richiedi una demo personalizzata e scopri come Fixway può integrarsi nei processi operativi della tua concessionaria, riducendo i tempi di gestione e garantendo la conformità normativa.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contatti" className="btn-primary">
              Richiedi una Demo gratuita
              <ArrowRight size={16} />
            </Link>
            <Link href="#" className="btn-outline-white">
              <Download size={16} />
              Scarica la Scheda Tecnica
            </Link>
          </div>
          <p className="mt-8 text-xs text-white/40">
            Nessun impegno. Risposta garantita entro 24 ore lavorative.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
