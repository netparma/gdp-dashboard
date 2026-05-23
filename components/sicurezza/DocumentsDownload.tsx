import { FileText, Download, Lock } from 'lucide-react'

const documents = [
  {
    title: 'Informativa Privacy',
    description: 'Informativa completa sul trattamento dei dati personali per gli utenti della piattaforma Fixway.',
    type: 'PDF',
    size: '124 KB',
    public: true,
  },
  {
    title: 'Registro dei Trattamenti',
    description: 'Registro delle attività di trattamento ai sensi dell\'Art. 30 GDPR. Disponibile su richiesta per i DPO.',
    type: 'PDF',
    size: '340 KB',
    public: false,
  },
  {
    title: 'Data Processing Agreement (DPA)',
    description: 'Accordo di elaborazione dati tra Fixway e il cliente, conforme GDPR Art. 28.',
    type: 'PDF',
    size: '256 KB',
    public: false,
  },
  {
    title: 'Security Overview',
    description: 'Documento tecnico sull\'architettura di sicurezza, misure implementate e certificazioni ottenute.',
    type: 'PDF',
    size: '512 KB',
    public: true,
  },
  {
    title: 'Penetration Test Summary',
    description: 'Sintesi del penetration test annuale eseguito da società terza indipendente. Ultima data: Marzo 2025.',
    type: 'PDF',
    size: '188 KB',
    public: false,
  },
]

export default function DocumentsDownload() {
  return (
    <section className="section-padding bg-white">
      <div className="container-fixway">
        <div className="text-center mb-10">
          <p className="eyebrow mb-3">Documentazione</p>
          <h2 className="font-bold text-dark mb-4" style={{ fontSize: '36px' }}>
            Documenti di conformità
          </h2>
          <p className="text-text-muted" style={{ fontSize: '17px', maxWidth: '520px', margin: '0 auto' }}>
            I documenti di conformità e sicurezza sono disponibili per i responsabili compliance, DPO e RSPP delle organizzazioni clienti.
          </p>
        </div>

        <div className="max-w-3xl mx-auto flex flex-col gap-4">
          {documents.map((doc) => (
            <div
              key={doc.title}
              className="flex items-start gap-5 p-5 rounded-card border border-border bg-white"
              style={{ boxShadow: '0 2px 12px rgba(30,58,95,0.05)' }}
            >
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: '#F2F4F7' }}
              >
                <FileText size={22} className="text-primary" strokeWidth={1.5} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div>
                    <h4 className="font-semibold text-dark mb-1" style={{ fontSize: '15px' }}>
                      {doc.title}
                    </h4>
                    <p className="text-sm text-text-muted leading-relaxed">{doc.description}</p>
                    <span className="mono text-xs text-text-muted mt-1.5 inline-block">
                      {doc.type} · {doc.size}
                    </span>
                  </div>
                  <div className="flex-shrink-0">
                    {doc.public ? (
                      <button className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium bg-primary text-white hover:bg-secondary transition-colors">
                        <Download size={14} />
                        Scarica
                      </button>
                    ) : (
                      <button className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium border border-border text-text-muted hover:border-primary hover:text-primary transition-colors">
                        <Lock size={14} />
                        Richiedi Accesso
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
