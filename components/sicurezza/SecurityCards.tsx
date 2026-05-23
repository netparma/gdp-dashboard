'use client'

import { motion } from 'framer-motion'
import { Lock, Users, RefreshCw, Server } from 'lucide-react'

const cards = [
  {
    icon: Lock,
    title: 'Crittografia',
    description: 'Tutti i dati in transito sono protetti con TLS 1.3. I dati a riposo sono cifrati con AES-256. Le chiavi crittografiche sono gestite tramite Hardware Security Module (HSM) dedicato.',
    techNote: 'TLS 1.3 · AES-256 · HSM · PKCS#11',
  },
  {
    icon: Users,
    title: 'Controllo Accessi',
    description: 'Sistema di autorizzazione basato su ruoli (RBAC) con granularità a livello di singola funzione. Supporto autenticazione a due fattori (2FA) e SSO tramite SAML 2.0.',
    techNote: 'RBAC · 2FA · SAML 2.0 · OAuth 2.0',
  },
  {
    icon: RefreshCw,
    title: 'Continuità Operativa',
    description: 'Architettura multi-datacenter con failover automatico. Backup incrementali ogni 4 ore, backup completi giornalieri. RTO < 4h, RPO < 30min garantiti contrattualmente.',
    techNote: 'RTO < 4h · RPO < 30min · 99.9% SLA',
  },
  {
    icon: Server,
    title: 'Isolamento Dati',
    description: 'Ogni concessionaria opera in un tenant isolato con database dedicato. Nessuna condivisione di dati tra organizzazioni. Data residency garantita in territorio italiano.',
    techNote: 'Multi-tenant isolato · Data residency IT · GDPR Art. 32',
  },
]

export default function SecurityCards() {
  return (
    <section className="section-padding bg-white">
      <div className="container-fixway">
        <div className="text-center mb-12">
          <p className="eyebrow mb-3">Principi di Sicurezza</p>
          <h2 className="font-bold text-dark mb-4 leading-tight" style={{ fontSize: '36px' }}>
            Sicurezza progettata dall&apos;architettura
          </h2>
          <p className="text-text-muted mx-auto" style={{ fontSize: '17px', maxWidth: '560px' }}>
            La sicurezza in Fixway non è una funzionalità aggiunta: è un requisito architetturale fondamentale che permea ogni livello della piattaforma.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map((card, i) => {
            const Icon = card.icon
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white border border-border rounded-card p-card"
                style={{ boxShadow: '0 2px 12px rgba(30,58,95,0.08)' }}
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-5"
                  style={{ background: '#F2F4F7' }}
                >
                  <Icon size={24} className="text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="font-semibold text-dark mb-3" style={{ fontSize: '20px' }}>
                  {card.title}
                </h3>
                <p className="text-text-muted text-sm leading-relaxed mb-4">
                  {card.description}
                </p>
                <div
                  className="px-3 py-2 rounded"
                  style={{ background: '#F2F4F7', borderLeft: '2px solid #1E3A5F' }}
                >
                  <span className="mono text-xs text-text-muted">{card.techNote}</span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
