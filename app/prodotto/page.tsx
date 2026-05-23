import type { Metadata } from 'next'
import ProductHero from '@/components/prodotto/ProductHero'
import ProductPillars from '@/components/prodotto/ProductPillars'
import ArchitectureDiagram from '@/components/prodotto/ArchitectureDiagram'
import UserProfileTabs from '@/components/prodotto/UserProfileTabs'
import PracticeLifecycle from '@/components/prodotto/PracticeLifecycle'
import CtaSection from '@/components/home/CtaSection'

export const metadata: Metadata = {
  title: 'Il Prodotto — Fixway',
  description: 'Scopri l\'architettura funzionale di Fixway: workflow operativi, profili utente, ciclo di vita delle pratiche e conformità normativa per concessionarie autostradali.',
}

export default function ProdottoPage() {
  return (
    <>
      <ProductHero />

      {/* Intro narrativa */}
      <section className="section-padding bg-white">
        <div className="container-fixway">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-text-muted leading-relaxed" style={{ fontSize: '18px' }}>
              Il settore autostradale italiano è caratterizzato da processi di gestione dei reclami frammentati tra sistemi eterogenei, documentazione cartacea e comunicazioni non strutturate. Fixway nasce per rispondere a questa complessità con una soluzione verticale, progettata specificatamente per concessionarie e gestori di infrastrutture viarie. La piattaforma integra gestione documentale, workflow operativi, monitoraggio SLA e reportistica direzionale in un unico ambiente operativo conforme alle normative vigenti.
            </p>
          </div>
        </div>
      </section>

      <ProductPillars />
      <ArchitectureDiagram />
      <UserProfileTabs />
      <PracticeLifecycle />

      {/* Banner normativo */}
      <section className="section-padding" style={{ background: '#1E3A5F' }}>
        <div className="container-fixway">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <p className="eyebrow mb-4">Conformità normativa</p>
              <h2 className="font-bold text-white mb-4 leading-tight" style={{ fontSize: '32px' }}>
                Progettato per rispettare le normative del settore
              </h2>
              <p className="text-white/70 leading-relaxed">
                Fixway è stato progettato in conformità con le normative applicabili alle concessionarie autostradali italiane, incluse le prescrizioni ANAS, le disposizioni CAP e i requisiti GDPR per il trattamento dei dati degli utenti della strada.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              {['GDPR Art. 32', 'ISO 27001', 'Normativa ANAS', 'CAP — Codice Assicurazioni'].map((badge) => (
                <span
                  key={badge}
                  className="px-4 py-2.5 rounded-md text-sm font-semibold text-white border border-white/20"
                  style={{ background: 'rgba(255,255,255,0.08)' }}
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
