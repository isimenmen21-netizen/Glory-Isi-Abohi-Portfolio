import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Component, Figma, MousePointer2, PenTool, Play, Search } from 'lucide-react'
import { capabilities } from '../data/site'
import Reveal from './Reveal'
import SectionLabel from './SectionLabel'

const icons = { PenTool, Figma, MousePointer2, Component, Play, Search }

export default function Capabilities() {
  const [active, setActive] = useState(0)
  const current = capabilities[active]
  const Icon = icons[current.icon] || PenTool

  return (
    <section id="capabilities" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="container-x">
        <div>
          <SectionLabel index="03">Capabilities</SectionLabel>
          <Reveal>
            <h2 className="mt-6 max-w-3xl text-[clamp(2.4rem,5.4vw,4.4rem)] font-medium leading-[1.02] tracking-[-0.045em] text-slate-300">
              Design <span className="text-white">Skills</span>
            </h2>
          </Reveal>
        </div>

        <Reveal delay={0.05}>
          <p className="mt-6 max-w-2xl text-[15px] leading-[1.75] text-slate-400">
            From ideas and user research to product interfaces, design systems,
            prototyping, and seamless digital experiences.
          </p>
        </Reveal>

        <div
          className="mt-12 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Capabilities"
        >
          {capabilities.map((skill, index) => {
            const isActive = index === active
            return (
              <button
                key={skill.name}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(index)}
                className={`rounded-full border px-4 py-2 text-[12px] font-medium tracking-wide transition-all duration-300 ${
                  isActive
                    ? 'border-mint bg-mint text-[#04120C] shadow-glow-sm'
                    : 'border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/25 hover:text-slate-100'
                }`}
              >
                {skill.name}
              </button>
            )
          })}
        </div>

        <div className="mt-6 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02]">
          <div className="h-px bg-gradient-to-r from-mint/60 via-mint/10 to-transparent" />
          <AnimatePresence mode="wait">
            <motion.div
              key={current.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="grid gap-8 p-6 sm:p-8 md:grid-cols-[auto_1fr_auto] md:items-center"
            >
              <div className="grid h-14 w-14 place-items-center rounded-2xl border border-mint/20 bg-mint/10 text-mint">
                <Icon className="h-6 w-6" strokeWidth={1.6} />
              </div>

              <div>
                <h3 className="text-lg font-medium text-white">{current.name}</h3>
                <p className="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-slate-400">
                  {current.blurb}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {current.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11.5px] text-slate-400"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="hidden select-none font-mono text-6xl font-light text-white/[0.05] md:block">
                0{active + 1}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
