export default function Logo({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex items-center gap-3 text-left"
      aria-label="Glory Isi Abohi — back to top"
    >
      <span
        aria-hidden="true"
        className="font-irish text-[40px] leading-none tracking-[-0.09em] text-transparent drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)] [-webkit-text-stroke:0.4px_rgba(3,15,23,0.35)]"
        style={{
          backgroundImage:
            'linear-gradient(180deg, #7FCAC4 0%, #57A2A2 58%, #1B4A5A 100%)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        GA
      </span>
      <span className="hidden text-[16px] font-medium uppercase tracking-[0.13em] text-white transition-colors group-hover:text-mint sm:block">
        Glory Isi Abohi
      </span>
    </button>
  )
}
