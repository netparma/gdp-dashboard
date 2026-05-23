import { Check, Minus } from 'lucide-react'

const modules = [
  'Gestione Pratiche',
  'Gestione Documentale',
  'Workflow Operativi',
  'Monitoraggio SLA',
  'Reportistica & KPI',
  'Audit Trail',
  'Integrazioni API',
]

const profiles = ['Operatore', 'Responsabile', 'IT Admin', 'Direzione', 'Legale']

const matrix: boolean[][] = [
  [true,  true,  false, true,  true],
  [true,  true,  false, false, true],
  [true,  true,  true,  false, false],
  [true,  true,  false, true,  false],
  [false, true,  false, true,  false],
  [true,  true,  true,  true,  true],
  [false, false, true,  false, false],
]

export default function ModulesTable() {
  return (
    <section className="section-padding bg-white border-t border-border">
      <div className="container-fixway">
        <div className="text-center mb-10">
          <p className="eyebrow mb-3">Matrice di accesso</p>
          <h2 className="font-bold text-dark mb-4" style={{ fontSize: '32px' }}>
            Moduli disponibili per profilo
          </h2>
          <p className="text-text-muted" style={{ fontSize: '16px' }}>
            Ogni profilo accede solo alle funzionalità pertinenti al proprio ruolo operativo.
          </p>
        </div>

        <div className="overflow-x-auto rounded-card border border-border" style={{ boxShadow: '0 2px 12px rgba(30,58,95,0.08)' }}>
          <table className="w-full">
            <thead>
              <tr style={{ background: '#1E3A5F' }}>
                <th className="text-left px-6 py-4 text-xs font-semibold uppercase tracking-widest text-white/60">
                  Modulo
                </th>
                {profiles.map((p) => (
                  <th key={p} className="px-4 py-4 text-xs font-semibold uppercase tracking-widest text-center text-accent">
                    {p}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {modules.map((mod, i) => (
                <tr
                  key={mod}
                  style={{ borderBottom: i < modules.length - 1 ? '1px solid #D8DEE8' : 'none' }}
                  className="hover:bg-surface/50 transition-colors"
                >
                  <td className="px-6 py-4 text-sm font-medium text-dark">{mod}</td>
                  {matrix[i].map((has, j) => (
                    <td key={j} className="px-4 py-4 text-center">
                      {has ? (
                        <Check size={16} className="text-success mx-auto" strokeWidth={2.5} />
                      ) : (
                        <Minus size={14} className="text-border mx-auto" />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
