export default function BackgroundFX() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-ink" />
      <div className="absolute -left-[15%] -top-[20%] h-[70vw] w-[70vw] animate-drift rounded-full bg-[#0C4A4A]/25 blur-[140px]" />
      <div className="absolute -right-[20%] top-[5%] h-[60vw] w-[60vw] animate-drift rounded-full bg-[#1B1F63]/30 blur-[150px] [animation-delay:-6s]" />
      <div className="absolute bottom-[-25%] left-[20%] h-[55vw] w-[55vw] animate-drift rounded-full bg-[#06453B]/25 blur-[150px] [animation-delay:-12s]" />
      <div className="absolute inset-0 opacity-[0.16] [background-image:linear-gradient(to_right,rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:90px_90px] [mask-image:radial-gradient(ellipse_at_center,black_15%,transparent_72%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,#05090F_100%)]" />
    </div>
  )
}
