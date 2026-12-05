export default function Logo({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex items-center gap-3 text-left"
      aria-label="Glory Isi Abohi — back to top"
    >
      <span className="relative grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full border border-mint/40 bg-[radial-gradient(circle_at_50%_22%,#155A5E_0%,#0A1A24_72%)] ring-1 ring-white/10 transition duration-500 group-hover:border-mint/70 group-hover:ring-mint/30">
        <img
          src="/images/portrait.png"
          alt=""
          loading="eager"
          decoding="async"
          className="h-full w-full scale-[1.2] object-cover object-[50%_0%] transition duration-500 group-hover:scale-[1.26]"
        />
      </span>
      <span className="hidden text-[16px] font-medium uppercase tracking-[0.13em] text-white transition-colors group-hover:text-mint sm:block">
        Glory Isi Abohi
      </span>
    </button>
  )
}
