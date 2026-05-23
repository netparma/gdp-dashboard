export default function SectionHeader({ eyebrow, title, subtitle, centered = false, light = false }) {
  return (
    <div className={`mb-12 ${centered ? 'text-center max-w-[560px] mx-auto' : 'max-w-[620px]'}`}>
      {eyebrow && (
        <p className={`eyebrow mb-3 ${light ? 'text-white/50' : 'text-accent'}`}>
          {eyebrow}
        </p>
      )}
      <h2 className={`text-section md:text-[36px] text-[28px] font-semibold leading-[1.2] tracking-[-0.02em] mb-4 ${light ? 'text-white' : 'text-text-primary'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-[17px] leading-relaxed ${light ? 'text-white/75' : 'text-text-secondary'}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
