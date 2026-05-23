'use client'

import { motion } from 'framer-motion'

const rows = [
  { ts: '2025-05-23 08:02:11', user: 'sistema', action: 'INIT', pratica: 'FW-2025-00421', ip: '10.0.1.45' },
  { ts: '2025-05-23 08:02:14', user: 'm.ferretti', action: 'CREATE_PRATICA', pratica: 'FW-2025-00421', ip: '10.0.1.45' },
  { ts: '2025-05-23 08:15:30', user: 'm.ferretti', action: 'UPLOAD_DOC', pratica: 'FW-2025-00421', ip: '10.0.1.45' },
  { ts: '2025-05-23 09:44:02', user: 'l.conti', action: 'VIEW_PRATICA', pratica: 'FW-2025-00418', ip: '10.0.2.12' },
  { ts: '2025-05-23 10:22:18', user: 'l.conti', action: 'UPDATE_STATE', pratica: 'FW-2025-00418', ip: '10.0.2.12' },
  { ts: '2025-05-23 11:05:55', user: 'r.moretti', action: 'ASSIGN_PRATICA', pratica: 'FW-2025-00415', ip: '10.0.1.88' },
  { ts: '2025-05-23 13:30:41', user: 'dir.ufficio', action: 'VALIDATE_PRATICA', pratica: 'FW-2025-00409', ip: '10.0.3.5' },
  { ts: '2025-05-23 14:00:00', user: 'sistema', action: 'INTEGRITY_CHECK', pratica: 'ALL', ip: 'localhost' },
]

export default function AuditLogMockup() {
  return (
    <div
      className="rounded-lg overflow-hidden"
      style={{ boxShadow: '0 8px 32px rgba(26,35,50,0.25)' }}
    >
      <div
        className="px-5 py-3 flex items-center gap-3 border-b border-white/10"
        style={{ background: '#242F42' }}
      >
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-400/60" />
        </div>
        <span className="mono text-xs text-white/40">fixway-audit-trail — live stream</span>
        <div className="ml-auto flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="mono text-xs text-green-400">LIVE</span>
        </div>
      </div>
      <div className="p-5 overflow-x-auto" style={{ background: '#1A2332' }}>
        {rows.map((row, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="flex gap-4 text-xs mono mb-2 flex-wrap"
          >
            <span style={{ color: '#5C7A6B', minWidth: '145px' }}>{row.ts}</span>
            <span style={{ color: '#6B9AC4', minWidth: '90px' }}>{row.user}</span>
            <span style={{ color: '#2A7D4F', minWidth: '140px' }}>{row.action}</span>
            <span style={{ color: '#A0AEC0', minWidth: '120px' }}>{row.pratica}</span>
            <span style={{ color: '#4A5568' }}>{row.ip}</span>
          </motion.div>
        ))}
        <div className="mt-3 pt-3 border-t border-white/5">
          <span className="mono text-xs" style={{ color: '#4A5568' }}>
            ► integrity: VERIFIED · hash: SHA-256 · signed: 2025-05-23T14:00:01Z
          </span>
        </div>
      </div>
    </div>
  )
}
