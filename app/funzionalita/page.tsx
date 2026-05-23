import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import FunctionalitySidebar from '@/components/funzionalita/FunctionalitySidebar'
import FeatureSection from '@/components/funzionalita/FeatureSection'
import AuditLogMockup from '@/components/funzionalita/AuditLogMockup'
import ModulesTable from '@/components/funzionalita/ModulesTable'
import CtaSection from '@/components/home/CtaSection'

export const metadata: Metadata = {
  title: 'Funzionalità — Fixway',
  description: 'Esplora tutti i moduli funzionali di Fixway: gestione pratiche, workflow, documentale, monitoraggio SLA, reportistica, audit trail e integrazioni API.',
}

const sections = [
  {
    id: 'pratiche',
    eyebrow: 'Modulo 01',
    title: 'Gestione Pratiche',
    intro: 'Il modulo centrale della piattaforma gestisce l\'intero ciclo di vita delle pratiche sinistro: dalla creazione con acquisizione automatica dei dati del reclamante, alla classificazione per tipologia e area geografica, fino alla chiusura con archiviazione del fascicolo completo.',
    features: [
      { label: 'Apertura guidata', desc: 'Wizard strutturato per l\'acquisizione di tutti i dati rilevanti' },
      { label: 'Classificazione automatica', desc: 'Categorizzazione per tipo, area e priorità SLA' },
      { label: 'Assegnazione smart', desc: 'Distribuzione automatica in base al carico e alle competenze' },
      { label: 'Gestione stati', desc: 'Workflow configurabile con transizioni controllate e validazioni' },
      { label: 'Ricerca avanzata', desc: 'Filtri multipli su tutti i campi, ricerca full-text' },
      { label: 'Export e stampa', desc: 'Export PDF del fascicolo e CSV dei dati strutturati' },
    ],
    techNote: '// Ogni pratica riceve un identificativo univoco progressivo nel formato FW-{ANNO}-{SEQ}. Le transizioni di stato sono validate dal workflow engine e registrate nell\'audit trail con timestamp UTC e firma digitale dell\'operatore.',
  },
  {
    id: 'documentale',
    eyebrow: 'Modulo 02',
    title: 'Gestione Documentale',
    intro: 'Il repository documentale centralizzato supporta la gestione strutturata di tutta la documentazione correlata alle pratiche: perizie, fotografie, comunicazioni formali, relazioni tecniche e atti legali. Ogni documento è soggetto a controllo di versione e accesso per ruolo.',
    features: [
      { label: 'Repository centralizzato', desc: 'Un unico archivio per tutti i documenti, organizzato per pratica' },
      { label: 'Versioning', desc: 'Storico completo delle versioni con rollback sicuro' },
      { label: 'Accesso per ruolo', desc: 'Permessi granulari per tipologia documento e profilo utente' },
      { label: 'Multi-formato', desc: 'Supporto PDF, DOCX, TIFF, JPEG, XML, CAD e altri formati' },
      { label: 'Anteprima in-app', desc: 'Visualizzazione documenti senza download, anche su mobile' },
      { label: 'Classificazione automatica', desc: 'OCR e metadati automatici per l\'indicizzazione' },
    ],
    techNote: '// I documenti sono archiviati crittografati (AES-256) con hash SHA-256 per verifica dell\'integrità. I metadati sono indicizzati per la ricerca full-text. Ogni accesso al documento è registrato nell\'audit trail.',
  },
  {
    id: 'workflow',
    eyebrow: 'Modulo 03',
    title: 'Workflow Operativi',
    intro: 'Il motore di workflow consente di configurare processi operativi complessi senza necessità di sviluppo software. I responsabili IT possono definire stati, transizioni, condizioni, approvazioni multi-livello ed escalation automatiche direttamente dall\'interfaccia di amministrazione.',
    features: [
      { label: 'Editor visuale', desc: 'Configurazione workflow tramite canvas drag-and-drop' },
      { label: 'Transizioni condizionali', desc: 'Regole basate su tipo pratica, priorità e dati operativi' },
      { label: 'Approvazioni multi-livello', desc: 'Catene di approvazione configurabili per importo e tipologia' },
      { label: 'Escalation automatica', desc: 'Notifiche e riassegnazione automatica al superamento SLA' },
      { label: 'Azioni automatiche', desc: 'Trigger automatici per email, notifiche e aggiornamenti stato' },
      { label: 'Versioning workflow', desc: 'Storico configurazioni con possibilità di rollback sicuro' },
    ],
    techNote: '// Il motore di workflow è basato su una macchina a stati finiti (FSM) con validazione formale. Ogni configurazione viene testata in ambiente sandbox prima dell\'applicazione in produzione. Le modifiche al workflow non impattano le pratiche già in corso.',
  },
  {
    id: 'sla',
    eyebrow: 'Modulo 04',
    title: 'Monitoraggio SLA',
    intro: 'Il modulo SLA fornisce visibilità in tempo reale sul rispetto dei tempi di gestione definiti dalle normative e dagli accordi interni. Il sistema calcola automaticamente le scadenze in base alla tipologia di pratica e genera alert configurabili per operatori e responsabili.',
    features: [
      { label: 'Dashboard real-time', desc: 'Visibilità immediata sullo stato SLA di tutte le pratiche attive' },
      { label: 'Calcolo automatico', desc: 'Scadenze calcolate in base a tipo pratica e configurazione' },
      { label: 'Alert multicanale', desc: 'Notifiche email, app e sistema interno per scadenze imminenti' },
      { label: 'Semaforo SLA', desc: 'Indicatori visivi (verde/giallo/rosso) per stato scadenze' },
      { label: 'Report performance', desc: 'Statistiche mensili e trimestrali su rispetto SLA per ufficio' },
      { label: 'Calendario scadenze', desc: 'Vista calendario con tutte le pratiche in scadenza nel periodo' },
    ],
    techNote: '// I tempi SLA sono calcolati escludendo giorni festivi e weekend secondo il calendario italiano, con possibilità di configurare calendari lavorativi personalizzati per concessionaria. Le proroghe SLA sono tracciate con motivazione nell\'audit trail.',
  },
  {
    id: 'reportistica',
    eyebrow: 'Modulo 05',
    title: 'Reportistica & KPI',
    intro: 'Il modulo di reportistica fornisce a direzioni e responsabili tutti gli strumenti per il monitoraggio strategico: dai volumi per tipologia e area geografica, all\'andamento mensile degli SLA, fino ai report di compliance per audit interni ed esterni.',
    features: [
      { label: 'Cruscotti direzionali', desc: 'Dashboard personalizzabili con KPI configurabili per ruolo' },
      { label: 'Trend temporali', desc: 'Analisi dell\'andamento su periodi configurabili' },
      { label: 'Aggregazione geografica', desc: 'KPI per tratta, area e casello autostradale' },
      { label: 'Export multi-formato', desc: 'Export PDF, Excel, CSV per sistemi BI esterni' },
      { label: 'Report schedulati', desc: 'Generazione e invio automatico di report periodici' },
      { label: 'Benchmark interno', desc: 'Confronto performance tra uffici e periodi' },
    ],
    techNote: '// I report sono generati in tempo reale dal database operativo senza impattare le performance del sistema. I dati aggregati sono disponibili tramite API REST per integrazione con piattaforme BI come Power BI, Tableau e sistemi custom.',
  },
  {
    id: 'audit',
    eyebrow: 'Modulo 06',
    title: 'Audit Trail',
    intro: 'L\'audit trail di Fixway è un registro cronologico immodificabile di ogni operazione eseguita nel sistema. Ogni azione di ogni utente viene tracciata con timestamp, identità dell\'operatore, IP di connessione e hash di integrità, garantendo la piena tracciabilità per audit interni ed esterni.',
    features: [
      { label: 'Registro immodificabile', desc: 'Impossibilità tecnica di modificare o cancellare i log' },
      { label: 'Copertura completa', desc: 'Tracciamento di ogni operazione: lettura, scrittura, export' },
      { label: 'Firma digitale', desc: 'Ogni entry è firmata digitalmente per verificabilità' },
      { label: 'Ricerca avanzata', desc: 'Filtri per utente, azione, pratica e intervallo temporale' },
      { label: 'Export certificato', desc: 'Esportazione per procedimenti legali e audit di conformità' },
      { label: 'Alerting anomalie', desc: 'Rilevamento automatico di pattern anomali di accesso' },
    ],
    techNote: '// L\'audit trail utilizza una struttura dati append-only con hash a catena (blockchain-inspired). L\'integrità dell\'intera catena di log è verificata automaticamente ogni ora e certificata con timestamp criptato. I log sono conservati per un minimo di 10 anni.',
  },
  {
    id: 'integrazioni',
    eyebrow: 'Modulo 07',
    title: 'Integrazioni',
    intro: 'Fixway offre un layer di integrazione completo per la connessione con i sistemi informativi esistenti della concessionaria: gestionale ERP, sistemi di posta certificata, piattaforme documentali legacy, sistemi di pagamento e tool di business intelligence.',
    features: [
      { label: 'API REST', desc: 'Documentazione OpenAPI 3.0, autenticazione OAuth 2.0' },
      { label: 'Connettore PEC', desc: 'Integrazione nativa con provider PEC per comunicazioni formali' },
      { label: 'Webhook', desc: 'Notifiche in tempo reale su eventi configurabili verso sistemi esterni' },
      { label: 'SSO/SAML', desc: 'Autenticazione federata con Active Directory e provider SAML 2.0' },
      { label: 'Import dati', desc: 'Import massivo da CSV, Excel e sistemi legacy tramite ETL' },
      { label: 'Export BI', desc: 'Connettori certificati per Power BI, Tableau e Google Looker' },
    ],
    techNote: '// L\'API Fixway è documentata secondo lo standard OpenAPI 3.0 e include un ambiente sandbox per i test di integrazione. Le chiavi API sono gestite con scadenza configurabile e rotazione automatica. La versione API è stabile con deprecazione pianificata con 12 mesi di anticipo.',
  },
]

export default function FunzionalitaPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative flex items-end"
        style={{
          height: '360px',
          background: 'linear-gradient(135deg, #0F1E32 0%, #1E3A5F 60%, #0F4C5C 100%)',
        }}
      >
        <div className="absolute inset-0" style={{ background: 'rgba(15,30,50,0.5)' }} />
        <div className="container-fixway relative z-10 pb-12">
          <nav className="flex items-center gap-2 text-xs text-white/50 mb-5 mono">
            <Link href="/" className="hover:text-white/80 transition-colors">Home</Link>
            <ChevronRight size={12} />
            <span className="text-white/70">Funzionalità</span>
          </nav>
          <p className="eyebrow mb-3">Funzionalità</p>
          <h1
            className="font-bold text-white mb-3 leading-tight"
            style={{ fontSize: 'clamp(26px, 3.5vw, 40px)', maxWidth: '600px' }}
          >
            I 7 moduli operativi di Fixway
          </h1>
          <p className="text-white/70" style={{ fontSize: '16px', maxWidth: '480px' }}>
            Ogni modulo è progettato per rispondere a un dominio operativo specifico, integrandosi nativamente con gli altri.
          </p>
        </div>
      </section>

      {/* Mobile module nav */}
      <div className="lg:hidden sticky top-[72px] z-30 bg-white border-b border-border overflow-x-auto">
        <div className="flex gap-0 px-4">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="flex-shrink-0 px-3 py-3 text-xs font-medium text-text-muted hover:text-primary border-b-2 border-transparent hover:border-accent transition-all whitespace-nowrap"
            >
              {s.title}
            </a>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div className="container-fixway py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Sidebar */}
          <div className="lg:col-span-3">
            <FunctionalitySidebar />
          </div>

          {/* Content */}
          <div className="lg:col-span-9">
            {sections.map((section) => (
              <FeatureSection
                key={section.id}
                id={section.id}
                eyebrow={section.eyebrow}
                title={section.title}
                intro={section.intro}
                features={section.features}
                techNote={section.techNote}
              >
                {section.id === 'audit' && <AuditLogMockup />}
                {section.id === 'sla' && (
                  <div className="rounded-lg border border-border p-6 bg-white" style={{ boxShadow: '0 2px 12px rgba(30,58,95,0.08)' }}>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-semibold text-dark">Performance SLA — Maggio 2025</span>
                      <span className="mono text-xs text-text-muted">Aggiornato: ora</span>
                    </div>
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      {[
                        { label: 'Rispettati', value: '87%', color: '#2A7D4F' },
                        { label: 'A rischio', value: '9%', color: '#D97706' },
                        { label: 'Scaduti', value: '4%', color: '#C0392B' },
                      ].map((item) => (
                        <div key={item.label} className="text-center p-4 rounded-md" style={{ background: '#F2F4F7' }}>
                          <div className="font-bold mono mb-1" style={{ fontSize: '28px', color: item.color }}>
                            {item.value}
                          </div>
                          <div className="text-xs text-text-muted">{item.label}</div>
                        </div>
                      ))}
                    </div>
                    <div className="h-2 rounded-full overflow-hidden" style={{ background: '#D8DEE8' }}>
                      <div className="h-full flex">
                        <div style={{ width: '87%', background: '#2A7D4F' }} />
                        <div style={{ width: '9%', background: '#D97706' }} />
                        <div style={{ width: '4%', background: '#C0392B' }} />
                      </div>
                    </div>
                  </div>
                )}
                {section.id === 'integrazioni' && (
                  <div className="rounded-lg border border-border p-8 bg-white" style={{ boxShadow: '0 2px 12px rgba(30,58,95,0.08)' }}>
                    <div className="flex items-center justify-center h-48 relative">
                      {/* Center */}
                      <div
                        className="absolute w-20 h-20 rounded-full flex items-center justify-center z-10"
                        style={{ background: '#1E3A5F' }}
                      >
                        <span className="text-white font-bold text-xs">Fixway</span>
                      </div>
                      {/* Surrounding nodes */}
                      {[
                        { label: 'ERP / SAP', x: -160, y: -60 },
                        { label: 'PEC', x: 0, y: -80 },
                        { label: 'AD / LDAP', x: 160, y: -60 },
                        { label: 'Power BI', x: 160, y: 60 },
                        { label: 'Albo Perit.', x: 0, y: 80 },
                        { label: 'GIS / Mappe', x: -160, y: 60 },
                      ].map((node) => (
                        <div
                          key={node.label}
                          className="absolute flex items-center justify-center"
                          style={{ transform: `translate(${node.x}px, ${node.y}px)` }}
                        >
                          <div
                            className="px-3 py-1.5 rounded-md text-xs font-medium border"
                            style={{ background: '#F2F4F7', borderColor: '#D8DEE8', color: '#1A2332' }}
                          >
                            {node.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </FeatureSection>
            ))}
          </div>
        </div>
      </div>

      <ModulesTable />
      <CtaSection />
    </>
  )
}
