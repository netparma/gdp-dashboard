const AUDIT_ROWS = [
  { ts: '2025-02-10T09:14:32Z', op: 'm.rossi@org.it',   action: 'PRATICA_APERTA',  entity: '#001245' },
  { ts: '2025-02-10T09:22:11Z', op: 'f.bianchi@org.it', action: 'DOC_UPLOAD',      entity: '#001245' },
  { ts: '2025-02-10T10:05:44Z', op: 'g.verdi@org.it',   action: 'STATO_MODIFICA',  entity: '#001246' },
  { ts: '2025-02-10T10:31:08Z', op: 'admin@org.it',     action: 'REPORT_EXPORT',   entity: 'KPI_FEB' },
  { ts: '2025-02-10T11:00:00Z', op: 'm.rossi@org.it',   action: 'PRATICA_APPR.',   entity: '#001245' },
  { ts: '2025-02-10T11:45:22Z', op: 'f.bianchi@org.it', action: 'PRATICA_CHIUSA',  entity: '#001243' },
]

export default function AuditMockup({ rows, className = '' }) {
  const data = rows || AUDIT_ROWS
  return (
    <div className={`terminal ${className}`}>
      <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/10">
        <span className="text-[10px] uppercase tracking-[0.1em] text-success/70">Fixway Audit Trail</span>
        <span className="text-[10px] text-success/50 hover:text-success cursor-pointer">[EXPORT]</span>
      </div>
      <div className="grid grid-cols-[auto_1fr_auto] gap-x-4 gap-y-1">
        {['TIMESTAMP', 'OPERATORE / AZIONE', 'ENTITÀ'].map((h) => (
          <span key={h} className="text-[10px] text-success/40 uppercase tracking-wide pb-1.5">{h}</span>
        ))}
        {data.map((row, i) => (
          <div key={i} className="contents group">
            <span className="text-success/70 py-1 border-t border-white/5 whitespace-nowrap">{row.ts}</span>
            <span className="text-success py-1 border-t border-white/5">
              <span className="text-success/70">{row.op}</span>
              {' · '}
              <span className="text-success font-medium">{row.action}</span>
            </span>
            <span className="text-accent/80 py-1 border-t border-white/5">{row.entity}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
