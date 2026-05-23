'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'Chi può accedere ai corsi di formazione?',
    a: 'I corsi sono disponibili per tutti gli utenti di Fixway con un account attivo. L\'accesso ai singoli percorsi dipende dal profilo utente assegnato dall\'amministratore di sistema della propria organizzazione.',
  },
  {
    q: 'I corsi rilasciano un attestato riconosciuto?',
    a: 'Sì, al completamento di ogni percorso formativo viene rilasciato un attestato digitale firmato da Fixway, con specifica delle competenze acquisite e del monte ore formativo. Gli attestati sono disponibili nel profilo utente e possono essere scaricati in PDF.',
  },
  {
    q: 'È possibile seguire i corsi in autonomia o è richiesta una sessione live?',
    a: 'La maggior parte dei corsi è fruibile in modalità self-paced, accessibile in qualsiasi momento. Alcuni moduli avanzati prevedono sessioni live con un formatore dedicato, indicate esplicitamente nel catalogo corsi.',
  },
  {
    q: 'Quante ore richiede il percorso di formazione completo per un operatore?',
    a: 'Il percorso completo per operatori sinistri richiede circa 14 ore, suddivise in 8 moduli. Ogni modulo può essere completato in sessioni separate e i progressi vengono salvati automaticamente.',
  },
  {
    q: 'Come vengono aggiornati i materiali formativi?',
    a: 'I materiali vengono aggiornati ad ogni rilascio di una versione significativa della piattaforma. Gli utenti che hanno già completato un corso vengono notificati automaticamente quando sono disponibili aggiornamenti rilevanti.',
  },
  {
    q: 'È possibile organizzare sessioni di formazione in presenza presso la nostra sede?',
    a: 'Sì, Fixway offre sessioni di formazione in presenza per gruppi di utenti, coordinate dal team Customer Success. Le sessioni in presenza sono particolarmente indicate per l\'onboarding iniziale o per il rilascio di funzionalità significative.',
  },
  {
    q: 'Come posso monitorare il progresso formativo del mio team?',
    a: 'Gli amministratori e i responsabili ufficio hanno accesso a un pannello dedicato che mostra lo stato di avanzamento formativo di ogni utente del proprio team, con dettaglio dei moduli completati e delle certificazioni ottenute.',
  },
  {
    q: 'La formazione è inclusa nel contratto di licenza?',
    a: 'I percorsi formativi standard (self-paced) sono inclusi nel contratto di licenza senza costi aggiuntivi. Le sessioni live personalizzate e la formazione in presenza possono essere incluse nei pacchetti premium o acquistate separatamente.',
  },
]

export default function TrainingFAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className="section-padding bg-white">
      <div className="container-fixway max-w-3xl">
        <div className="text-center mb-12">
          <p className="eyebrow mb-3">FAQ Formazione</p>
          <h2 className="font-bold text-dark mb-4" style={{ fontSize: '36px' }}>
            Domande frequenti
          </h2>
        </div>

        <div className="flex flex-col gap-2">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="border border-border rounded-card overflow-hidden"
              style={{
                borderColor: open === i ? '#1E3A5F' : '#D8DEE8',
              }}
            >
              <button
                className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-surface transition-colors"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="font-semibold text-dark text-sm leading-relaxed">{faq.q}</span>
                <motion.div
                  animate={{ rotate: open === i ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex-shrink-0"
                >
                  <ChevronDown size={18} className="text-text-muted" />
                </motion.div>
              </button>

              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div className="px-6 pb-5 pt-0">
                      <p className="text-sm text-text-muted leading-relaxed">{faq.a}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
