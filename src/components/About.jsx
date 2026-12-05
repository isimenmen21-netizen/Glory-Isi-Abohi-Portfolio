import { Download } from 'lucide-react'
import { site } from '../data/site'
import { downloadCV } from '../lib/cv'
import Reveal from './Reveal'
import SectionLabel from './SectionLabel'

export default function About() {
  const { about } = site

  return (
    <section id="about" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="container-x">
        <SectionLabel>Beyond the work</SectionLabel>

        <Reveal>
          <h2 className="mt-8 max-w-[800px] text-[clamp(2.05rem,4.2vw,3.55rem)] font-light leading-[1.08] tracking-[-0.035em] text-slate-300">
            Creating thoughtful digital experiences through user research,
            strategic problem-solving and intuitive interface{' '}
            <span className="text-white underline decoration-mint/40 decoration-1 underline-offset-[10px]">
              design.
            </span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal className="relative">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_30%_20%,#123B3E_0%,#070D15_70%)]">
              <img
                src="/images/portrait.png"
                alt="Glory Isi Abohi"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#070D15] to-transparent" />
              <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/5" />
            </div>

            <div className="absolute -bottom-4 -right-3 rounded-2xl border border-white/10 bg-[#080F18]/95 px-5 py-4 backdrop-blur-xl sm:-right-5">
              <div className="mono text-[10px] text-slate-500">Based in</div>
              <div className="mt-1 text-sm text-slate-200">{about.basedIn}</div>
            </div>
          </Reveal>

          <div>
            <div className="space-y-5 text-[14px] leading-[1.8] text-slate-400">
              {about.paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph.slice(0, 24)} delay={index * 0.04}>
                  <p
                    className={
                      index === about.paragraphs.length - 1
                        ? 'font-medium text-slate-200'
                        : ''
                    }
                  >
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2}>
              <div className="mt-10 grid gap-6 border-t border-white/[0.07] pt-8 sm:grid-cols-2">
                <div>
                  <div className="mono text-[10px] text-slate-500">Based in</div>
                  <p className="mt-2 text-sm text-slate-300">{about.basedIn}</p>
                </div>
                <div>
                  <div className="mono text-[10px] text-slate-500">Focus</div>
                  <p className="mt-2 text-sm text-mint">{about.focus}</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.25}>
              <button
                type="button"
                onClick={downloadCV}
                className="mt-8 inline-flex items-center gap-2 text-[12px] text-slate-400 transition hover:text-mint"
              >
                <Download className="h-3.5 w-3.5" />
                Download my CV
              </button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
