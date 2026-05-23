import Link from 'next/link'
import { Search, Play, BookOpen, Settings, Code, Shield, HelpCircle, ChevronRight } from 'lucide-react'
import SectionHeader from '@/components/shared/SectionHeader'

export const metadata = {
  title: 'Documentazione Fixway — Guide Tecniche e Manuali',
  description: 'Centro documentazione Fixway: guide operative, API reference, manuale amministratore, FAQ e changelog delle release.',
}

const CATEGORIES = [
  { icon: Play, title: 'Guida Introduttiva', count: 18, links: ['Primo accesso', 'Configurazione iniziale', 'Onboarding utenti'], color: 'text-success' },
  { icon: BookOpen, title: 'Manuale Operativo', count: 34, links: ['Apertura pratica', 'Gestione documenti', 'Monitoraggio SLA'], color: 'text-primary' },
  { icon: Settings, title: 'Amministrazione', count: 22, links: ['Gestione utenti', 'Configurazione ruoli', 'Workflow custom'], color: 'text-secondary' },
  { icon: Code, title: 'API & Integrazioni', count: 29, links: ['Autenticazione OAuth2', 'Endpoint pratiche', 'Webhook eventi'], color: 'text-accent' },
  { icon: Shield, title: 'Sicurezza & Privacy', count: 15, links: ['Configurazione RBAC', 'Audit trail', 'Adempimenti GDPR'], color: 'text-warning' },
  { icon: HelpCircle, title: 'Risoluzione Problemi', count: 41, links: ['FAQ comuni', 'Errori frequenti', 'Troubleshooting SLA'], color: 'text-danger' },
]

const FEATURED_ARTICLES = [
  { cat: 'Guida Introduttiva', catColor: 'badge-success', title: 'Apertura della prima pratica', date: '05 Feb 2025', read: '4 min' },
  { cat: 'API & Integrazioni', catColor: 'badge-primary', title: 'Configurare i webhook per eventi pratica', date: '08 Feb 2025', read: '7 min' },
  { cat: 'Amministrazione', catColor: 'badge-accent', title: 'Gestione avanzata dei ruoli e permessi', date: '10 Feb 2025', read: '6 min' },
]

const CHANGELOG = [
  {
    version: 'v2.4.1', date: '10 Feb 2025',
    items: [
      { type: 'NUOVO', label: 'Supporto import XML esteso con mapping personalizzabile' },
      { type: 'MIGLIORATO', label: 'Dashboard SLA ottimizzata per dispositivi mobile' },
      { type: 'CORRETTO', label: 'Calcolo timer SLA su cambio stato pratica' },
    ],
  },
  {
    version: 'v2.4.0', date: '15 Gen 2025',
    items: [
      { type: 'NUOVO', label: 'Modulo Audit Trail con export certificato' },
      { type: 'NUOVO', label: 'API webhook per eventi pratica in tempo reale' },
      { type: 'MIGLIORATO', label: 'Performance report con > 10.000 pratiche' },
    ],
  },
  {
    version: 'v2.3.5', date: '02 Dic 2024',
    items: [
      { type: 'CORRETTO', label: 'Fix validazione campo data su import CSV' },
      { type: 'CORRETTO', label: 'Notifica email duplicata su escalation SLA' },
      { type: 'CORRETTO', label: 'Timeout sessione non aggiornato correttamente' },
    ],
  },
]

const changelogTypeStyle = {
  NUOVO: 'bg-primary text-white',
  MIGLIORATO: 'bg-secondary text-white',
  CORRETTO: 'bg-success text-white',
}

export default function DocumentazionePage() {
  return (
    <>
      {/* ── SEARCH HERO ───────────────────────────────────────────────── */}
      <section className="bg-gradient-brand pt-[72px]" style={{ minHeight: '280px' }}>
        <div className="container-main py-16 flex flex-col items-center text-center">
          <h1 className="text-[32px] md:text-[40px] font-bold text-white mb-6 tracking-[-0.02em]">
            Come possiamo aiutarti?
          </h1>

          <div className="w-full max-w-[600px] relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary" />
            <input
              type="search"
              placeholder="Cerca nella documentazione..."
              className="w-full pl-12 pr-4 py-4 rounded-[6px] text-[16px] text-text-primary placeholder:text-text-secondary shadow-card-elevated focus:outline-none focus:ring-2 focus:ring-accent"
              aria-label="Cerca nella documentazione"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {['Guida Introduttiva', 'API Reference', 'Gestione SLA', 'GDPR', 'Integrazioni'].map((tag) => (
              <button
                key={tag}
                className="px-3 py-1.5 rounded-pill bg-white/15 text-white text-[12px] font-medium hover:bg-white/25 transition-colors"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATEGORIE ─────────────────────────────────────────────────── */}
      <section className="bg-bg-base section-padding">
        <div className="container-main">
          <SectionHeader
            centered
            eyebrow="Categorie"
            title="Esplora la documentazione"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon
              return (
                <div key={cat.title} className="bg-white rounded-card border border-border p-6 shadow-card hover:-translate-y-[3px] hover:shadow-card-hover transition-all duration-200 group">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-[8px] bg-bg-base flex items-center justify-center">
                      <Icon className={`w-5 h-5 ${cat.color}`} strokeWidth={1.75} />
                    </div>
                    <div>
                      <h3 className="text-[16px] font-semibold text-text-primary">{cat.title}</h3>
                      <p className="text-[12px] text-text-secondary">{cat.count} articoli</p>
                    </div>
                  </div>
                  <ul className="flex flex-col gap-1.5 mb-4">
                    {cat.links.map((link) => (
                      <li key={link}>
                        <Link href="#" className="flex items-center gap-1.5 text-[13px] text-primary hover:text-secondary transition-colors group/link">
                          <ChevronRight className="w-3 h-3 group-hover/link:translate-x-0.5 transition-transform" />
                          {link}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link href="#" className="text-[13px] font-semibold text-accent hover:text-accent/80 transition-colors">
                    Esplora tutti →
                  </Link>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── ARTICOLI IN EVIDENZA ──────────────────────────────────────── */}
      <section className="bg-white section-padding">
        <div className="container-main">
          <SectionHeader
            eyebrow="In Evidenza"
            title="Articoli recenti"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {FEATURED_ARTICLES.map((art) => (
              <div key={art.title} className="rounded-card border border-border p-5 hover:shadow-card transition-shadow duration-200">
                <div className="flex items-center gap-2 mb-3">
                  <span className={`badge ${art.catColor}`}>{art.cat}</span>
                  <span className="font-mono text-[11px] text-text-secondary">{art.date}</span>
                </div>
                <h3 className="text-[15px] font-semibold text-text-primary mb-2 leading-snug">{art.title}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-[12px] text-text-secondary">{art.read} lettura</span>
                  <Link href="#" className="text-[13px] font-semibold text-primary hover:text-secondary transition-colors">
                    Leggi →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CHANGELOG ─────────────────────────────────────────────────── */}
      <section className="bg-bg-base section-padding">
        <div className="container-main">
          <SectionHeader
            eyebrow="Changelog"
            title="Release notes"
            subtitle="Novità, miglioramenti e correzioni di ogni versione."
          />
          <div className="max-w-[680px]">
            {CHANGELOG.map((release, ri) => (
              <div key={release.version} className="mb-10">
                <div className="flex items-center gap-4 mb-4">
                  <span className="font-mono text-[18px] font-bold text-primary">{release.version}</span>
                  <span className="text-[13px] text-text-secondary">{release.date}</span>
                </div>
                <div className="border-l-2 border-border pl-5 flex flex-col gap-3">
                  {release.items.map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <span className={`badge ${changelogTypeStyle[item.type]} text-[10px] mt-0.5 flex-shrink-0`}>{item.type}</span>
                      <p className="text-[14px] text-text-primary">{item.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ARTICOLO SAMPLE LAYOUT PREVIEW ───────────────────────────── */}
      <section className="bg-white section-padding border-t border-border">
        <div className="container-main">
          <div className="max-w-[900px]">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[12px] text-text-secondary mb-6">
              {['Home', 'Documentazione', 'Manuale Operativo', 'Apertura Pratica'].map((b, i, arr) => (
                <span key={b} className="flex items-center gap-2">
                  {i > 0 && <ChevronRight className="w-3 h-3" />}
                  {i < arr.length - 1 ? (
                    <Link href="#" className="hover:text-primary transition-colors">{b}</Link>
                  ) : (
                    <span className="text-text-primary font-medium">{b}</span>
                  )}
                </span>
              ))}
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_220px] gap-10">
              <article>
                <h2 className="text-[28px] font-bold text-text-primary mb-2 tracking-[-0.02em]">Apertura di una nuova pratica</h2>
                <div className="flex items-center gap-4 mb-8 pb-6 border-b border-border">
                  <span className="badge badge-primary">Manuale Operativo</span>
                  <span className="font-mono text-[11px] text-text-secondary">Aggiornato 05 Feb 2025</span>
                  <span className="text-[12px] text-text-secondary">4 min lettura</span>
                </div>

                <div className="prose max-w-none text-[15px] text-text-primary leading-relaxed">
                  <h3 className="text-[18px] font-semibold text-text-primary mt-0 mb-3">Prerequisiti</h3>
                  <p className="text-text-secondary mb-4">Per aprire una pratica è necessario disporre del ruolo Operatore o superiore. Verificare di aver completato l'onboarding iniziale.</p>
                  <h3 className="text-[18px] font-semibold text-text-primary mb-3">Procedura passo per passo</h3>
                  <ol className="text-text-secondary space-y-2 pl-5">
                    <li>Accedere al menu <strong>Pratiche</strong> nella barra laterale</li>
                    <li>Fare clic su <strong>Nuova Pratica</strong> in alto a destra</li>
                    <li>Selezionare la tipologia e compilare i campi obbligatori</li>
                    <li>Allegare la documentazione richiesta e salvare</li>
                  </ol>
                </div>

                <div className="mt-8 pt-6 border-t border-border">
                  <p className="text-[14px] text-text-secondary mb-3">Questo articolo è stato utile?</p>
                  <div className="flex gap-3">
                    <button className="btn-outline-dark text-[13px] py-1.5 px-4">Sì ✓</button>
                    <button className="btn-outline-dark text-[13px] py-1.5 px-4">No ✗</button>
                  </div>
                </div>
              </article>

              <aside className="hidden lg:block">
                <div className="sticky top-[100px]">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-text-secondary mb-3">Sommario</p>
                  <ul className="flex flex-col gap-2">
                    {['Prerequisiti', 'Procedura', 'Campi obbligatori', 'FAQ'].map((s) => (
                      <li key={s}>
                        <Link href="#" className="text-[13px] text-text-secondary hover:text-primary transition-colors flex items-center gap-1.5">
                          <span className="w-1 h-1 rounded-full bg-border flex-shrink-0" />
                          {s}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
