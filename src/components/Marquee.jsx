const words = [
  'Product Design',
  'UI/UX',
  'Design Systems',
  'Prototyping',
  'User Research',
  'Accessibility',
]

function Track() {
  return (
    <div className="flex shrink-0 items-center gap-8 pr-8">
      {words.map((word) => (
        <span key={word} className="flex items-center gap-8">
          <span className="whitespace-nowrap text-2xl font-medium tracking-[-0.02em] text-white/10 sm:text-4xl">
            {word}
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-mint/30" />
        </span>
      ))}
    </div>
  )
}

export default function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-white/[0.06] py-6 sm:py-8">
      <div className="flex w-max animate-marquee">
        <Track />
        <Track />
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink to-transparent" />
    </div>
  )
}
