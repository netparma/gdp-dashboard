import type { Metadata } from 'next'
import { Inter, IBM_Plex_Mono } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Fixway — Gestione strutturata dei reclami autostradali',
    template: '%s | Fixway',
  },
  description: 'Fixway è la piattaforma enterprise per la gestione operativa dei reclami autostradali. Centralizza pratiche, documenti, workflow e SLA per concessionarie e gestori di infrastrutture.',
  keywords: ['gestione reclami', 'autostrade', 'software enterprise', 'sinistri', 'concessionaria autostradale', 'SLA', 'audit trail', 'GDPR'],
  authors: [{ name: 'Fixway' }],
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'it_IT',
    siteName: 'Fixway',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="it" className={`${inter.variable} ${ibmPlexMono.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
