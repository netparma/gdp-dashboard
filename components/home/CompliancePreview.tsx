'use client'

import { motion } from 'framer-motion'
import { ShieldCheck, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import Badge from '@/components/ui/Badge'

const auditLines = [
  { ts: '2025-05-23 09:14:32', op: 'M.Ferretti', azione: 'APERTA pratica', id: 'FW-2025-00421' },
  { ts: '2025-05-23 09:15:01', op: 'Sistema', azione: 'ASSEGNATA a M.Ferretti', id: 'FW-2025-00421' },
  { ts: '2025-05-23 10:22:45', op: 'M.Ferretti', azione: 'CARICATO documento perizia', id: 'FW-2025-00421' },
  { ts: '2025-05-23 11:08:17', op: 'L.Conti', azione: 'AGGIORNATO stato IN_LAVORAZIONE', id: 'FW-2025-00418' },
  { ts: '2025-05-23 11:55:30', op: 'R.Moretti', azione: 'RICHIESTA integrazioni documentali', id: 'FW-2025-00415' },
  { ts: '2025-05-23 14:30:02', op: 'Dir.Ufficio', azione: 'VALIDATA pratica per chiusura', id: 'FW-2025-00409' },
]

export default function CompliancePreview() {
  return (
    <section className="section-padding bg-white">
      <div className="container-fixway">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          {/* Left */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex flex-wrap gap-2 mb-5">
              <Badge variant="success">GDPR Compliant</Badge>
              <Badge variant="primary">ISO 27001</Badge>
              <Badge variant="surface">Audit Trail</Badge>
            </div>
            <h2 className="font-bold text-dark mb-5 leading-tight" style={{ fontSize: '36px' }}>
              Sicurezza e conformità normativa integrate
            </h2>
            <p className="text-text-muted mb-6 leading-relaxed" style={{ fontSize: '17px' }}>
              Fixway è stato progettato con la conformità normativa come requisito architetturale fondamentale, non come caratteristica aggiuntiva. Ogni operazione viene registrata in un audit trail crittograficamente firmato e immodificabile.
            </p>
            <ul className="flex flex-col gap-3 mb-8">
              {[
                'Crittografia TLS 1.3 per dati in transito, AES-256 a riposo',
                'Controllo accessi granulare basato su ruolo (RBAC)',
                'Backup automatici con retention configurabile',
                'Data residency in Italia, conformità GDPR Art. 32',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <ShieldCheck size={16} className="text-success flex-shrink-0 mt-0.5" />
                  <span className="text-text-muted text-sm">{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/sicurezza"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-secondary transition-colors"
            >
              Sicurezza & Compliance completa
              <ArrowRight size={15} />
            </Link>
          </motion.div>

          {/* Right — Audit log terminal */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div
              className="rounded-lg overflow-hidden"
              style={{ boxShadow: '0 8px 32px rgba(26,35,50,0.25)' }}
            >
              {/* Terminal header */}
              <div
                className="px-5 py-3 flex items-center gap-3"
                style={{ background: '#242F42', borderBottom: '1px solid #2D3B52' }}
              >
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400/60" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400/60" />
                  <div className="w-3 h-3 rounded-full bg-green-400/60" />
                </div>
                <span className="mono text-xs text-white/50">audit_trail.log — Fixway Security Console</span>
              </div>

              {/* Log content */}
              <div className="p-5" style={{ background: '#1A2332' }}>
                <div className="flex flex-col gap-2.5">
                  {auditLines.map((line, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: 0.3 + i * 0.07 }}
                      className="grid grid-cols-12 gap-2 items-start"
                    >
                      <span className="col-span-12 sm:col-span-4 mono text-xs" style={{ color: '#5C7A6B' }}>
                        {line.ts}
                      </span>
                      <span className="col-span-4 sm:col-span-2 mono text-xs" style={{ color: '#6B9AC4' }}>
                        [{line.op}]
                      </span>
                      <span className="col-span-5 sm:col-span-4 mono text-xs" style={{ color: '#2A7D4F' }}>
                        {line.azione}
                      </span>
                      <span className="col-span-3 sm:col-span-2 mono text-xs" style={{ color: '#5C6B7A' }}>
                        {line.id}
                      </span>
                    </motion.div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-white/5">
                  <span className="mono text-xs" style={{ color: '#4A5568' }}>
                    █ _ 2847 eventi registrati — integrity: OK — last verified: 2025-05-23T14:35:00Z
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
