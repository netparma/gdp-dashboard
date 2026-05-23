'use client'

import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

interface FeatureItem {
  label: string
  desc: string
}

interface FeatureSectionProps {
  id: string
  eyebrow: string
  title: string
  intro: string
  features: FeatureItem[]
  techNote: string
  children?: React.ReactNode
}

export default function FeatureSection({
  id,
  eyebrow,
  title,
  intro,
  features,
  techNote,
  children,
}: FeatureSectionProps) {
  return (
    <section id={id} className="scroll-mt-24 mb-20">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <p className="eyebrow mb-3">{eyebrow}</p>
        <h2 className="font-bold text-dark mb-4 leading-tight" style={{ fontSize: '32px' }}>
          {title}
        </h2>
        <p className="text-text-muted mb-8 leading-relaxed" style={{ fontSize: '16px', maxWidth: '640px' }}>
          {intro}
        </p>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {features.map((feat) => (
            <div key={feat.label} className="flex items-start gap-3">
              <CheckCircle2 size={16} className="text-success flex-shrink-0 mt-0.5" />
              <div>
                <span className="text-sm font-semibold text-dark">{feat.label}</span>
                <span className="text-sm text-text-muted ml-1.5">— {feat.desc}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Mockup */}
        {children && (
          <div className="mb-8">
            {children}
          </div>
        )}

        {/* Tech note */}
        <div
          className="rounded-md p-4"
          style={{
            background: '#F2F4F7',
            borderLeft: '3px solid #1E3A5F',
          }}
        >
          <p className="mono text-xs text-text-muted leading-relaxed">{techNote}</p>
        </div>
      </motion.div>
    </section>
  )
}
