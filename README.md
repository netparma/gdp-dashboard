# Fixway — Sito web enterprise

Sito web istituzionale completo per **Fixway**, software enterprise per la gestione strutturata dei reclami autostradali.

## Stack tecnologico

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS** con design system personalizzato
- **Framer Motion** per animazioni
- **Lucide React** per icone
- **react-hook-form + Zod** per form con validazione

## Installazione

```bash
npm install
```

## Avvio in sviluppo

```bash
npm run dev
```

Il sito sarà disponibile su [http://localhost:3000](http://localhost:3000)

## Build di produzione

```bash
npm run build
npm run start
```

## Struttura pagine

| Rotta | Descrizione |
|-------|-------------|
| `/` | Home — Hero, feature grid, workflow, compliance preview |
| `/prodotto` | Il Prodotto — Pilastri, architettura, profili utente, ciclo di vita |
| `/funzionalita` | Funzionalità — 7 moduli con sidebar sticky e scroll-spy |
| `/sicurezza` | Sicurezza & Compliance — GDPR, audit trail, infrastruttura |
| `/documentazione` | Documentazione — Ricerca, categorie, changelog |
| `/formazione` | Formazione — Percorsi, catalogo corsi, webinar, FAQ |
| `/contatti` | Contatti — Form demo, supporto tecnico, informazioni aziendali |

## Design system

I token di colore, tipografia e spaziatura sono configurati in `tailwind.config.ts`.

Colori principali:
- `primary`: `#1E3A5F` — Blu profondo
- `secondary`: `#0F4C5C` — Verde petrolio
- `accent`: `#F4A261` — Arancione segnaletico
- `surface`: `#F2F4F7` — Grigio chiaro

Font:
- **Inter** — Font principale per UI e testi
- **IBM Plex Mono** — Per dati tecnici, codici pratica, timestamp
