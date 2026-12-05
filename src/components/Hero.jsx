import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowDown, ArrowUpRight, Code2, Download } from 'lucide-react'
import { site } from '../data/site'
import { downloadCV } from '../lib/cv'
import CapabilityBar from './CapabilityBar'

export default function Hero() {
  const reduce = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), {
    stiffness: 120,
    damping: 18,
  })
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), {
    stiffness: 120,
    damping: 18,
  })

  const handleMove = (event) => {
    if (reduce) return
    const rect = event.currentTarget.getBoundingClientRect()
    mx.set((event.clientX - rect.left) / rect.width - 0.5)
    my.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  const resetTilt = () => {
    mx.set(0)
    my.set(0)
  }

  const enter = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
        }

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden pb-10 pt-32 sm:pt-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute left-1/2 top-[-10%] h-[620px] w-[900px] -translate-x-1/2 rounded-full bg-[#0E5A5A]/20 blur-[150px]" />
        <div className="absolute right-[-10%] top-[20%] h-[420px] w-[420px] rounded-full bg-[#1E2A7A]/20 blur-[130px]" />
      </div>

      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10">
          <div>
            <motion.div {...enter(0.02)}>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 backdrop-blur">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
                </span>
                <span className="mono text-[10.5px] text-slate-300">
                  {site.availability}
                </span>
              </div>
            </motion.div>

            <motion.h1
              {...enter(0.08)}
              className="mt-6 text-[clamp(2.9rem,6.4vw,5rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-white"
            >
              {site.hero.title}
            </motion.h1>

            <motion.h2
              {...enter(0.16)}
              className="mt-2 text-[clamp(2rem,4.6vw,3.55rem)] font-medium leading-[1.04] tracking-[-0.035em]"
            >
              <span className="block bg-gradient-to-r from-[#A9F5D6] via-[#8CE6DE] to-[#7FB8F6] bg-clip-text text-transparent">
                {site.hero.roles[0]}
              </span>
              <span className="block bg-gradient-to-r from-[#9DF5D2] via-[#8DE9DF] to-[#7FB8F6] bg-clip-text text-transparent">
                {site.hero.roles[1]}
              </span>
            </motion.h2>

            <motion.p
              {...enter(0.24)}
              className="mt-6 max-w-[430px] text-[15px] leading-[1.7] text-slate-400"
            >
              {site.hero.blurb}
            </motion.p>

            <motion.div
              {...enter(0.32)}
              className="mt-8 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3"
            >
              <a
                href="#work"
                className="btn-primary group w-full whitespace-nowrap px-3.5 py-3 text-[12.5px] sm:w-auto sm:px-6 sm:py-3.5 sm:text-sm"
              >
                View my work
                <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <button
                type="button"
                onClick={downloadCV}
                className="btn-ghost group w-full whitespace-nowrap px-3.5 py-3 text-[12.5px] sm:w-auto sm:px-6 sm:py-3.5 sm:text-sm"
              >
                Download CV
                <Download className="h-4 w-4 shrink-0 transition-transform group-hover:translate-y-0.5" />
              </button>
            </motion.div>
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 26, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[520px] [perspective:1400px]"
          >
            <div className="pointer-events-none absolute -inset-6 rounded-[40px] bg-mint/[0.07] blur-3xl" />

            <motion.div
              onMouseMove={handleMove}
              onMouseLeave={resetTilt}
              style={{ rotateX, rotateY }}
              className="group relative rounded-[30px] border border-mint/25 bg-[#07121A] p-1.5 shadow-[0_50px_140px_-50px_rgba(94,224,175,0.45)] [transform-style:preserve-3d]"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-[radial-gradient(circle_at_50%_18%,#155A5E_0%,#0A1A24_55%,#05090F_100%)]">
                <img
                  src="/images/portrait.png"
                  alt="Portrait of Glory Isi Abohi"
                  className="absolute inset-0 h-full w-full object-cover object-top"
                  loading="eager"
                  decoding="async"
                />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05090F] via-transparent to-transparent" />
                <div className="pointer-events-none absolute inset-0 rounded-[24px] ring-1 ring-inset ring-white/5" />

                <div className="absolute left-5 top-5">
                  <Code2 className="h-5 w-5 text-mint" />
                  <div className="mono mt-3 text-[10.5px] leading-[1.8] tracking-[0.24em] text-slate-300">
                    Design.
                    <br />
                    Build.
                    <br />
                    Deploy.
                  </div>
                </div>

                <button
                  type="button"
                  onClick={downloadCV}
                  aria-label="Download CV"
                  className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-xl border border-white/15 bg-[#05090F]/50 text-slate-300 backdrop-blur-md transition hover:border-mint/50 hover:text-mint"
                >
                  <Download className="h-4 w-4" />
                </button>

                <div className="absolute inset-x-5 bottom-5 rounded-xl border border-white/10 bg-[#05090F]/75 p-4 backdrop-blur-md">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-mint" />
                    </span>
                    <span className="mono text-[9.5px] text-mint">Available</span>
                  </div>
                  <p className="mt-1.5 text-[13px] text-slate-200">
                    {site.availabilityNote}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div {...enter(0.42)}>
          <CapabilityBar />
        </motion.div>

        <motion.a
          {...enter(0.5)}
          href="#work"
          className="group mx-auto mt-12 flex w-max flex-col items-center gap-2"
        >
          <span className="mono text-[10px] text-slate-500 transition group-hover:text-slate-300">
            Scroll to explore
          </span>
          <span className="grid h-8 w-8 place-items-center rounded-full border border-white/10 text-mint transition group-hover:border-mint/50 group-hover:bg-mint/5">
            <ArrowDown className="h-3.5 w-3.5 animate-bounce [animation-duration:2.4s]" />
          </span>
        </motion.a>
      </div>
    </section>
  )
}
