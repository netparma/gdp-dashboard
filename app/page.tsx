import type { Metadata } from 'next'
import HeroSection from '@/components/home/HeroSection'
import TrustBar from '@/components/home/TrustBar'
import ProductIntro from '@/components/home/ProductIntro'
import FeatureGrid from '@/components/home/FeatureGrid'
import DashboardSpotlight from '@/components/home/DashboardSpotlight'
import WorkflowSteps from '@/components/home/WorkflowSteps'
import CompliancePreview from '@/components/home/CompliancePreview'
import SupportPreview from '@/components/home/SupportPreview'
import CtaSection from '@/components/home/CtaSection'

export const metadata: Metadata = {
  title: 'Fixway — Gestione strutturata dei reclami autostradali',
  description: 'Fixway è la piattaforma enterprise per la gestione operativa dei reclami autostradali. Centralizza pratiche, documenti, workflow e SLA in un unico sistema conforme GDPR.',
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <ProductIntro />
      <FeatureGrid />
      <DashboardSpotlight />
      <WorkflowSteps />
      <CompliancePreview />
      <SupportPreview />
      <CtaSection />
    </>
  )
}
