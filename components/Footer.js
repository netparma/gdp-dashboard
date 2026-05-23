import Link from 'next/link'
import { Shield, Linkedin, Mail, Phone, MapPin } from 'lucide-react'

const FOOTER_COLS = [
  {
    title: 'Prodotto',
    links: [
      { label: 'Il Prodotto', href: '/prodotto' },
      { label: 'Funzionalità', href: '/funzionalita' },
      { label: 'Sicurezza', href: '/sicurezza' },
      { label: 'Roadmap', href: '/prodotto#roadmap' },
    ],
  },
  {
    title: 'Risorse',
    links: [
      { label: 'Documentazione', href: '/documentazione' },
      { label: 'Knowledge Base', href: '/documentazione#knowledge-base' },
      { label: 'Formazione', href: '/formazione' },
      { label: 'Brochure PDF', href: '#brochure' },
      { label: 'Changelog', href: '/documentazione#changelog' },
    ],
  },
  {
    title: 'Contatti',
    links: [
      { label: 'Sede legale: Via Example, 00 — Roma', href: '#' },
      { label: 'info@fixway.it', href: 'mailto:info@fixway.it' },
      { label: 'commerciale@fixway.it', href: 'mailto:commerciale@fixway.it' },
      { label: 'LinkedIn', href: '#' },
      { label: 'Richiedi Demo →', href: '/contatti' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-text-primary text-white/80" role="contentinfo">
      <div className="container-main py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand col */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4" aria-label="Fixway Home">
              <div className="w-8 h-8 bg-gradient-brand rounded-[6px] flex items-center justify-center border border-white/20">
                <Shield className="w-4 h-4 text-accent" strokeWidth={2.5} />
              </div>
              <span className="font-bold text-[20px] text-white tracking-tight">Fixway</span>
            </Link>
            <p className="text-[14px] text-white/60 leading-relaxed max-w-[220px]">
              Piattaforma operativa per la gestione strutturata dei reclami autostradali.
            </p>
          </div>

          {/* Content cols */}
          {FOOTER_COLS.map((col) => (
            <div key={col.title}>
              <h3 className="eyebrow text-accent mb-4">{col.title}</h3>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[14px] text-white/70 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-main py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[12px] text-white/50">
            © 2025 Fixway — P.IVA 00000000000 · Conforme GDPR 679/2016 · ISO 27001
          </p>
          <div className="flex items-center gap-4 text-[12px] text-white/50">
            <Link href="/sicurezza#privacy" className="hover:text-white/80 transition-colors">Privacy Policy</Link>
            <Link href="/sicurezza#cookie" className="hover:text-white/80 transition-colors">Cookie Policy</Link>
            <Link href="/sicurezza#termini" className="hover:text-white/80 transition-colors">Termini di Servizio</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
