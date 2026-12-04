import { Figma, LayoutGrid, Monitor, Network, Users } from 'lucide-react'

const items = [
  { icon: Figma, label: 'Figma', color: 'text-[#FF7262]' },
  { icon: Monitor, label: 'UI/UX', color: 'text-[#60A5FA]' },
  { icon: LayoutGrid, label: 'Design System', color: 'text-[#A78BFA]' },
  { icon: Network, label: 'Information Architecture', color: 'text-[#34D399]' },
  { icon: Users, label: 'User Research', color: 'text-[#38BDF8]' },
]

export default function CapabilityBar() {
  return (
    <div className="mt-14 overflow-hidden rounded-2xl border border-white/10 sm:mt-20">
      <div className="grid grid-cols-2 gap-px bg-white/[0.06] sm:grid-cols-3 lg:grid-cols-5">
        {items.map(({ icon: Icon, label, color }, index) => (
          <div
            key={label}
            className={`group flex items-center gap-3 bg-[#060C14] px-5 py-4 transition-colors duration-300 hover:bg-[#0A1520] ${
              index === items.length - 1 ? 'col-span-2 sm:col-span-1' : ''
            }`}
          >
            <Icon
              className={`h-4 w-4 shrink-0 ${color} transition-transform duration-300 group-hover:scale-110`}
              strokeWidth={1.8}
            />
            <span className="text-[11.5px] text-slate-400 transition-colors group-hover:text-slate-200">
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
