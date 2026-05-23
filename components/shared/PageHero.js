import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

export function Breadcrumb({ items }) {
  return (
    <nav aria-label="Percorso di navigazione" className="mb-4">
      <ol className="flex items-center gap-2 text-[12px] text-white/50">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-2">
            {i > 0 && <ChevronRight className="w-3 h-3" strokeWidth={2} />}
            {item.href ? (
              <Link href={item.href} className="hover:text-white/80 transition-colors">{item.label}</Link>
            ) : (
              <span className="text-white/70">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export default function PageHero({ breadcrumb, title, subtitle, cta, height = '480px', dark = false }) {
  return (
    <section
      className="relative flex items-center"
      style={{ minHeight: height, background: 'linear-gradient(135deg, #1E3A5F 0%, #0F4C5C 100%)' }}
    >
      <div className="container-main w-full pt-24 pb-16">
        {breadcrumb && <Breadcrumb items={breadcrumb} />}
        <div className="max-w-[720px]">
          <h1 className="text-[42px] md:text-[52px] font-bold text-white leading-[1.1] tracking-[-0.02em] mb-4">
            {title}
          </h1>
          {subtitle && (
            <p className="text-[18px] text-white/80 leading-relaxed max-w-[600px] mb-6">
              {subtitle}
            </p>
          )}
          {cta}
        </div>
      </div>
    </section>
  )
}
