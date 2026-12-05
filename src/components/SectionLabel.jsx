export default function SectionLabel({ index, children, className = '' }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span className="mono text-[11px] text-mint/70">
        {index ? `${index} / ` : ''}
        {children}
      </span>
      <span className="h-px w-10 bg-gradient-to-r from-mint/40 to-transparent" />
    </div>
  )
}
