'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

const profiles = [
  {
    id: 'operatore',
    label: 'Operatore Sinistri',
    description: 'Il profilo più utilizzato quotidianamente. Gestisce le pratiche assegnate dal momento dell\'apertura alla chiusura.',
    features: [
      'Accesso alle pratiche assegnate',
      'Caricamento e gestione documenti',
      'Aggiornamento stati workflow',
      'Comunicazioni con i reclamanti',
      'Consultazione cronologia pratica',
      'Export report individuali',
    ],
    mockupTitle: 'Vista Operatore — Lista Pratiche',
    mockupRows: [
      { id: 'FW-2025-00421', tipo: 'Sinistro veicolare', priorita: 'Alta', scadenza: '28/05', stato: 'In Lavorazione' },
      { id: 'FW-2025-00418', tipo: 'Danno infrastrutturale', priorita: 'Media', scadenza: '01/06', stato: 'Aperta' },
      { id: 'FW-2025-00415', tipo: 'Reclamo segnaletica', priorita: 'Bassa', scadenza: '05/06', stato: 'In Lavorazione' },
    ],
  },
  {
    id: 'responsabile',
    label: 'Responsabile Ufficio',
    description: 'Supervisiona l\'ufficio sinistri, valida le pratiche e monitora le performance del team.',
    features: [
      'Validazione pratiche per chiusura',
      'Assegnazione e riassegnazione pratiche',
      'Dashboard KPI ufficio',
      'Approvazione documenti riservati',
      'Report settimanali automatici',
      'Gestione escalation',
    ],
    mockupTitle: 'Vista Responsabile — Dashboard KPI',
    mockupRows: [
      { id: 'Pratiche aperte', tipo: '23 totali', priorita: '5 scadute', scadenza: '87% SLA', stato: 'Monitoraggio' },
      { id: 'Team attivo', tipo: '8 operatori', priorita: '3 carichi', scadenza: '—', stato: 'Operativo' },
      { id: 'Backlog', tipo: '12 in coda', priorita: 'Media', scadenza: 'Questa sett.', stato: 'Attenzione' },
    ],
  },
  {
    id: 'it',
    label: 'Responsabile IT',
    description: 'Configura il sistema, gestisce utenti, integrazioni e monitora la salute tecnica della piattaforma.',
    features: [
      'Gestione utenti e profili accesso',
      'Configurazione workflow e regole',
      'Gestione integrazioni API',
      'Log tecnici e monitoraggio sistema',
      'Backup e disaster recovery',
      'Aggiornamenti e changelog',
    ],
    mockupTitle: 'Vista IT — Console Amministrativa',
    mockupRows: [
      { id: 'Sistema', tipo: 'Uptime 99.98%', priorita: 'OK', scadenza: 'Ultimo aggiornamento: 20/05', stato: 'Operativo' },
      { id: 'Utenti attivi', tipo: '47 account', priorita: '3 nuovi', scadenza: 'Questo mese', stato: 'Normale' },
      { id: 'Integrazioni', tipo: '4 connesse', priorita: '0 errori', scadenza: 'Verificato: oggi', stato: 'OK' },
    ],
  },
  {
    id: 'direzione',
    label: 'Direzione',
    description: 'Accede ai cruscotti direzionali per il monitoraggio strategico delle performance e dei volumi.',
    features: [
      'Cruscotti direzionali aggregati',
      'Trend volumi e andamento mensile',
      'Analisi costi e risarcimenti',
      'Export per board e CDA',
      'Benchmark territoriale',
      'Report di compliance annuale',
    ],
    mockupTitle: 'Vista Direzione — Report Strategico',
    mockupRows: [
      { id: 'Reclami Q2 2025', tipo: '187 totali', priorita: '+12% vs Q1', scadenza: 'Analisi completata', stato: 'Report' },
      { id: 'SLA medio', tipo: '91.3%', priorita: 'Target: 90%', scadenza: 'Target raggiunto', stato: 'OK' },
      { id: 'Risarcimenti', tipo: '€ 234.500', priorita: 'Budget: OK', scadenza: 'Giugno 2025', stato: 'Controllo' },
    ],
  },
  {
    id: 'legale',
    label: 'Ufficio Legale',
    description: 'Accede alla documentazione legale, alle perizie e alle comunicazioni formali per pratiche contestate.',
    features: [
      'Accesso documentazione legale',
      'Fascicolo perizie e controperizie',
      'Comunicazioni formali reclamante',
      'Storico pratiche contestate',
      'Export per procedimenti giudiziari',
      'Audit trail certificato',
    ],
    mockupTitle: 'Vista Legale — Fascicolo Pratica',
    mockupRows: [
      { id: 'FW-2025-00312', tipo: 'Contestazione risarcimento', priorita: 'Alta', scadenza: '10/06/2025', stato: 'In Contenzioso' },
      { id: 'FW-2025-00298', tipo: 'Richiesta mediazione', priorita: 'Media', scadenza: '20/06/2025', stato: 'Aperta' },
      { id: 'FW-2025-00271', tipo: 'Ricorso TAR', priorita: 'Alta', scadenza: '30/05/2025', stato: 'Urgente' },
    ],
  },
]

export default function UserProfileTabs() {
  const [active, setActive] = useState('operatore')
  const profile = profiles.find((p) => p.id === active)!

  return (
    <section className="section-padding bg-white">
      <div className="container-fixway">
        <div className="text-center mb-10">
          <p className="eyebrow mb-3">Profili Utente</p>
          <h2 className="font-bold text-dark mb-4 leading-tight" style={{ fontSize: '36px' }}>
            Una piattaforma per ogni ruolo aziendale
          </h2>
          <p className="text-text-muted mx-auto" style={{ fontSize: '17px', maxWidth: '560px' }}>
            Fixway si adatta al profilo di ogni utente, mostrando solo le funzionalità e i dati pertinenti al suo ruolo operativo.
          </p>
        </div>

        {/* Tab nav */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {profiles.map((p) => (
            <button
              key={p.id}
              onClick={() => setActive(p.id)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                active === p.id
                  ? 'bg-primary text-white'
                  : 'bg-surface text-text-muted hover:text-primary hover:bg-primary/5'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10"
          >
            {/* Left: text */}
            <div className="lg:col-span-5">
              <h3 className="font-semibold text-dark mb-3" style={{ fontSize: '22px' }}>
                {profile.label}
              </h3>
              <p className="text-text-muted mb-6 leading-relaxed" style={{ fontSize: '15px' }}>
                {profile.description}
              </p>
              <ul className="flex flex-col gap-2.5">
                {profile.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <CheckCircle2 size={16} className="text-success flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-text-muted">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: mockup */}
            <div className="lg:col-span-7">
              <div
                className="rounded-lg overflow-hidden border border-border"
                style={{ boxShadow: '0 4px 20px rgba(30,58,95,0.10)' }}
              >
                <div
                  className="px-4 py-3 flex items-center gap-3 border-b border-border"
                  style={{ background: '#F2F4F7' }}
                >
                  <span className="text-xs mono text-text-muted">{profile.mockupTitle}</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr style={{ background: '#F2F4F7', borderBottom: '1px solid #D8DEE8' }}>
                        <th className="text-left px-4 py-2.5 text-xs text-text-muted font-medium mono">ID / Campo</th>
                        <th className="text-left px-4 py-2.5 text-xs text-text-muted font-medium">Tipo / Valore</th>
                        <th className="text-left px-4 py-2.5 text-xs text-text-muted font-medium">Priorità</th>
                        <th className="text-left px-4 py-2.5 text-xs text-text-muted font-medium">Info</th>
                        <th className="text-left px-4 py-2.5 text-xs text-text-muted font-medium">Stato</th>
                      </tr>
                    </thead>
                    <tbody>
                      {profile.mockupRows.map((row, i) => (
                        <tr
                          key={i}
                          style={{ borderBottom: i < profile.mockupRows.length - 1 ? '1px solid #F2F4F7' : 'none' }}
                        >
                          <td className="px-4 py-3 text-xs mono text-text-muted">{row.id}</td>
                          <td className="px-4 py-3 text-xs font-medium text-text-base">{row.tipo}</td>
                          <td className="px-4 py-3 text-xs text-text-muted">{row.priorita}</td>
                          <td className="px-4 py-3 text-xs mono text-text-muted">{row.scadenza}</td>
                          <td className="px-4 py-3">
                            <span
                              className="px-2 py-0.5 rounded text-xs font-medium"
                              style={{ background: '#F2F4F7', color: '#1E3A5F', border: '1px solid #D8DEE8' }}
                            >
                              {row.stato}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
