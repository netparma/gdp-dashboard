import Link from 'next/link'
import { Route, Shield } from 'lucide-react'

const footerLinks = {
  prodotto: [
    { label: 'Il Prodotto', href: '/prodotto' },
    { label: 'Funzionalità', href: '/funzionalita' },
    { label: 'Sicurezza & Compliance', href: '/sicurezza' },
    { label: 'Roadmap', href: '#' },
    { label: 'Changelog', href: '/documentazione#changelog' },
  ],
  risorse: [
    { label: 'Documentazione', href: '/documentazione' },
    { label: 'Formazione', href: '/formazione' },
    { label: 'Knowledge Base', href: '/documentazione' },
    { label: 'API Reference', href: '/funzionalita#integrazioni' },
    { label: 'Portale Supporto', href: '#' },
  ],
  contatti: [
    { label: 'Richiedi Demo', href: '/contatti' },
    { label: 'Informazioni Tecniche', href: '/contatti' },
    { label: 'Supporto Clienti', href: '/contatti' },
    { label: 'Diventa Partner', href: '/contatti' },
  ],
}

export default function Footer() {
  return (
    <footer style={{ background: '#1A2332' }}>
      <div className="container-fixway py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Logo + Tagline */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="flex items-center justify-center w-8 h-8 rounded-md bg-accent">
                <Route size={16} color="#1A2332" strokeWidth={2} />
              </div>
              <span className="font-bold text-xl text-white">Fixway</span>
            </Link>
            <p className="text-sm text-white/60 leading-relaxed max-w-xs">
              Piattaforma enterprise per la gestione operativa dei reclami autostradali. Progettata per concessionarie e gestori di infrastrutture.
            </p>
            <div className="mt-6 flex flex-col gap-2">
              <span className="inline-flex items-center gap-2 text-xs text-white/40 mono">
                <Shield size={12} className="text-accent" />
                ISO 27001 Compliant
              </span>
              <span className="inline-flex items-center gap-2 text-xs text-white/40 mono">
                <Shield size={12} className="text-accent" />
                GDPR Certified
              </span>
            </div>
          </div>

          {/* Prodotto */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-accent mb-5">
              Prodotto
            </h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.prodotto.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Risorse */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-accent mb-5">
              Risorse
            </h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.risorse.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contatti */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-accent mb-5">
              Contatti
            </h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.contatti.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-6 border-t border-white/10">
              <p className="text-xs text-white/40 leading-relaxed">
                Fixway S.r.l.<br />
                Via delle Infrastrutture, 24<br />
                20121 Milano (MI)<br />
                <span className="mono">info@fixway.it</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-fixway py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-xs text-white/40">
            <span>© {new Date().getFullYear()} Fixway S.r.l. Tutti i diritti riservati.</span>
            <span className="mono">P.IVA IT12345678901</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-xs text-white/40 hover:text-white/70 transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-xs text-white/40 hover:text-white/70 transition-colors">
              Cookie Policy
            </Link>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-white/5 text-xs text-white/50 mono">
                <Shield size={10} className="text-success" />
                GDPR
              </span>
              <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-white/5 text-xs text-white/50 mono">
                <Shield size={10} className="text-accent" />
                ISO 27001
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
