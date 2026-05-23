import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

export default function ProductHero() {
  return (
    <section
      className="relative flex items-end"
      style={{
        height: '480px',
        background: 'linear-gradient(135deg, #0F1E32 0%, #1E3A5F 60%, #0F4C5C 100%)',
      }}
    >
      <div className="absolute inset-0" style={{ background: 'rgba(15,30,50,0.6)' }} />
      <div className="container-fixway relative z-10 pb-16">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-white/50 mb-6 mono">
          <Link href="/" className="hover:text-white/80 transition-colors">Home</Link>
          <ChevronRight size={12} />
          <span className="text-white/70">Il Prodotto</span>
        </nav>
        <p className="eyebrow mb-4">Il Prodotto</p>
        <h1
          className="font-bold text-white mb-4 leading-tight"
          style={{ fontSize: 'clamp(28px, 4vw, 44px)', maxWidth: '640px' }}
        >
          Una piattaforma operativa nata per le infrastrutture autostradali
        </h1>
        <p className="text-white/70 leading-relaxed" style={{ fontSize: '17px', maxWidth: '520px' }}>
          Fixway è progettato attorno ai processi reali degli uffici sinistri. Ogni funzione risponde a una necessità operativa documentata nel settore autostradale italiano.
        </p>
      </div>
    </section>
  )
}
