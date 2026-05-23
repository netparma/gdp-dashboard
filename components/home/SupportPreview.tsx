'use client'

import { motion } from 'framer-motion'
import { GraduationCap, BookOpen, Headphones, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import Badge from '@/components/ui/Badge'

const cards = [
  {
    icon: GraduationCap,
    title: 'Formazione',
    description: 'Percorsi di formazione strutturati per ogni profilo utente: operatori sinistri, responsabili ufficio e amministratori di sistema.',
    badge: 'Corsi certificati',
    badgeVariant: 'success' as const,
    href: '/formazione',
    linkLabel: 'Catalogo corsi',
  },
  {
    icon: BookOpen,
    title: 'Knowledge Base',
    description: 'Documentazione tecnica completa, guide operative, FAQ e note di rilascio sempre aggiornate e consultabili da qualsiasi dispositivo.',
    badge: '159 articoli',
    badgeVariant: 'primary' as const,
    href: '/documentazione',
    linkLabel: 'Sfoglia la documentazione',
  },
  {
    icon: Headphones,
    title: 'Supporto Tecnico',
    description: 'Team dedicato con SLA di risposta garantiti. Canale prioritario per segnalazioni critiche, assistenza durante l\'orario lavorativo standard.',
    badge: 'SLA garantiti',
    badgeVariant: 'accent' as const,
    href: '/contatti',
    linkLabel: 'Accedi al supporto',
  },
]

export default function SupportPreview() {
  return (
    <section className="section-padding" style={{ background: '#F2F4F7' }}>
      <div className="container-fixway">
        <div className="text-center mb-12">
          <p className="eyebrow mb-3">Accompagnamento</p>
          <h2 className="font-bold text-dark mb-4 leading-tight" style={{ fontSize: '36px' }}>
            Supporto continuo all&apos;adozione
          </h2>
          <p className="text-text-muted mx-auto" style={{ fontSize: '17px', maxWidth: '560px' }}>
            L&apos;adozione di Fixway è accompagnata da un programma strutturato di formazione, documentazione e assistenza tecnica dedicata.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                <Badge variant={card.badgeVariant} className="mb-4">
                  {card.badge}
                </Badge>
                <h3 className="font-semibold text-dark mb-3" style={{ fontSize: '20px' }}>
                  {card.title}
                </h3>
                <p className="text-text-muted text-sm leading-relaxed mb-5">
                  {card.description}
                </p>
                <Link
                  href={card.href}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-secondary transition-colors"
                >
                  {card.linkLabel}
                  <ArrowRight size={13} />
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
