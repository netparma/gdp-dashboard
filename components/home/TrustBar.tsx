'use client'

import { motion } from 'framer-motion'

const logos = [
  { name: 'Autostrade per l\'Italia', width: 140 },
  { name: 'ASPI Concessioni', width: 110 },
  { name: 'Milano Serravalle', width: 130 },
  { name: 'Autovie Venete', width: 120 },
  { name: 'ANAS S.p.A.', width: 95 },
]

export default function TrustBar() {
  return (
    <section style={{ background: '#F2F4F7', padding: '32px 0' }}>
      <div className="container-fixway">
        <p className="text-center uppercase text-xs tracking-widest font-medium text-text-muted mb-8">
          Adottato da concessionarie e gestori infrastrutturali
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14">
          {logos.map((logo, i) => (
            <motion.div
              key={logo.name}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: i * 0.08 }}
              className="flex items-center justify-center cursor-default"
            >
              <div
                className="rounded"
                style={{
                  width: logo.width,
                  height: 36,
                  background: '#B0BAC8',
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
