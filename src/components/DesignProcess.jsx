import { designProcess } from '../data/site'
import Reveal from './Reveal'
import SectionLabel from './SectionLabel'

function Connector() {
  return (
    <div aria-hidden="true" className="flex flex-col items-center">
      <span className="h-1.5 w-1.5 rounded-full bg-mint shadow-[0_0_10px_2px_rgba(157,245,210,0.35)]" />
      <span className="h-12 w-px bg-gradient-to-b from-mint/45 via-mint/15 to-mint/35 sm:h-16" />
    </div>
  )
}

export default function DesignProcess() {
  const { intro, steps } = designProcess

  return (
    <section id="process" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="container-x">
        <div className="grid items-start gap-14 lg:grid-cols-[1.3fr_0.7fr] lg:gap-10 xl:gap-14">
          <div>
            <SectionLabel index="04">Design Process</SectionLabel>
            <Reveal>
              <h2 className="mt-7 max-w-[42rem] text-[clamp(2rem,3.1vw,2.75rem)] font-medium leading-[1.18] tracking-[-0.04em] text-slate-100">
                {intro.lead}
                <br />
                <span className="text-slate-400">{intro.line}</span>
                <span className="bg-gradient-to-r from-[#9DF5D2] via-[#7FE3C8] to-[#5BB9AE] bg-clip-text text-transparent">
                  {intro.accent}
                </span>
                <span className="text-slate-400">{intro.tail}</span>
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-7 max-w-xl text-[15px] leading-[1.8] text-slate-400">
                {intro.body}
              </p>
            </Reveal>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-10 -inset-y-10 bg-[radial-gradient(ellipse_at_50%_45%,rgba(157,245,210,0.06),transparent_70%)]"
            />
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-0 hidden h-12 -translate-x-1/2 -translate-y-full flex-col items-center lg:flex"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-mint shadow-[0_0_10px_2px_rgba(157,245,210,0.35)]" />
              <span className="h-full w-px bg-gradient-to-b from-mint/45 via-mint/15 to-mint/35" />
            </div>

            <ol className="relative">
              {steps.map((step, index) => (
                <li key={step.number}>
                  {index > 0 && <Connector />}
                  <Reveal delay={index * 0.06}>
                    <article className="group relative overflow-hidden rounded-2xl border border-[#1D3644] bg-gradient-to-r from-[#0B1D2A] via-[#0A1723] to-[#08131E] px-6 py-6 transition duration-300 hover:border-mint/30 hover:shadow-lift sm:px-8 sm:py-7">
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-mint/[0.05] via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                      <div className="relative">
                        <span className="mono text-[11px] tracking-[0.18em] text-mint/80">
                          {step.number}
                        </span>
                        <h3 className="mt-2 text-[1.15rem] font-semibold uppercase leading-none tracking-[0.01em] text-white sm:text-[1.3rem]">
                          {step.title}
                        </h3>
                        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                          {step.tags.map((tag) => (
                            <li
                              key={tag}
                              className="mono text-[10.5px] uppercase tracking-[0.14em] text-slate-300"
                            >
                              {tag}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
