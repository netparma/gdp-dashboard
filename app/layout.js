import { Inter, IBM_Plex_Mono } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ScrollProgress from '@/components/ui/ScrollProgress'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  variable: '--font-ibm-plex-mono',
  weight: ['400', '500', '600'],
  display: 'swap',
})

export const metadata = {
  title: 'Fixway — Gestione Reclami Autostradali',
  description: 'Piattaforma enterprise per la gestione strutturata di reclami e sinistri autostradali. Workflow, SLA, documentale e compliance GDPR in un unico sistema.',
  keywords: 'software enterprise concessionarie autostradali, gestione reclami, workflow SLA, audit trail GDPR',
}

export default function RootLayout({ children }) {
  return (
    <html lang="it" className={`${inter.variable} ${ibmPlexMono.variable}`}>
      <body className="antialiased">
        <ScrollProgress />
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-accent focus:text-text-primary focus:rounded-card focus:font-semibold">
          Vai al contenuto principale
        </a>
        <Header />
        <main id="main-content">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
