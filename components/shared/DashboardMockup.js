const PRATICHE = [
  { id: '001245', tipo: 'Risarcimento', assegn: 'M.Rossi',   scad: '12/02/25', stato: 'Aperta',       color: 'bg-primary/10 text-primary' },
  { id: '001246', tipo: 'Reclamo',      assegn: 'F.Bianchi', scad: '14/02/25', stato: 'In Lavorazione', color: 'bg-secondary/10 text-secondary' },
  { id: '001247', tipo: 'Sinistro',     assegn: 'G.Verdi',   scad: '09/02/25', stato: 'Scaduta',      color: 'bg-danger/10 text-danger' },
  { id: '001248', tipo: 'Reclamo',      assegn: 'M.Rossi',   scad: '18/02/25', stato: 'Aperta',       color: 'bg-primary/10 text-primary' },
  { id: '001249', tipo: 'Risarcimento', assegn: 'A.Neri',    scad: '20/02/25', stato: 'In Lavorazione', color: 'bg-secondary/10 text-secondary' },
]

export default function DashboardMockup({ minimal = false }) {
  return (
    <div className="dashboard-mockup">
      {/* Titlebar */}
      <div className="flex items-center justify-between px-4 py-3 bg-bg-base border-b border-border">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-danger/60" />
            <span className="w-3 h-3 rounded-full bg-warning/60" />
            <span className="w-3 h-3 rounded-full bg-success/60" />
          </div>
          <span className="font-mono text-[11px] text-text-secondary ml-2">Fixway — Monitoraggio SLA</span>
        </div>
        <span className="text-[11px] text-text-secondary font-mono">filtri ▾</span>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-[12px] font-mono">
          <thead>
            <tr className="border-b border-border bg-bg-base">
              {['N°', 'Tipo', 'Assegnatario', 'Scadenza', 'Stato'].map((h) => (
                <th key={h} className="px-4 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wide text-text-secondary">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {(minimal ? PRATICHE.slice(0, 3) : PRATICHE).map((p) => (
              <tr key={p.id} className="border-b border-border hover:bg-bg-base transition-colors duration-150">
                <td className="px-4 py-2.5 text-primary font-medium">{p.id}</td>
                <td className="px-4 py-2.5 text-text-primary">{p.tipo}</td>
                <td className="px-4 py-2.5 text-text-secondary">{p.assegn}</td>
                <td className="px-4 py-2.5 text-text-secondary">{p.scad}</td>
                <td className="px-4 py-2.5">
                  <span className={`badge ${p.color} text-[10px]`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80 flex-shrink-0" />
                    {p.stato}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* SLA bar */}
      {!minimal && (
        <div className="px-4 py-3 border-t border-border flex items-center gap-3 bg-white">
          <span className="text-[11px] font-mono text-text-secondary whitespace-nowrap">SLA rispettati:</span>
          <div className="flex-1 h-2 bg-bg-base rounded-full overflow-hidden">
            <div
              className="h-full bg-success rounded-full transition-all duration-[600ms] ease-out"
              style={{ width: '87%' }}
            />
          </div>
          <span className="text-[12px] font-mono font-semibold text-success whitespace-nowrap">87%</span>
        </div>
      )}
    </div>
  )
}
