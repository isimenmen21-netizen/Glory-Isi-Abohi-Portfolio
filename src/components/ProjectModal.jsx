import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink, X } from 'lucide-react'

function Block({ title, children }) {
  return (
    <div className="mt-8">
      <h4 className="mono text-[10px] text-mint/70">{title}</h4>
      <div className="mt-3 text-[13px] leading-[1.75] text-slate-400">{children}</div>
    </div>
  )
}

export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    if (!project) return undefined

    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', onKeyDown)
    const timer = window.setTimeout(() => closeRef.current?.focus(), 80)

    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKeyDown)
      window.clearTimeout(timer)
    }
  }, [project, onClose])

  const startProject = () => {
    onClose()
    window.setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
    }, 160)
  }

  const preview = project
    ? project.mock === 'browser'
      ? project.preview
      : project.media
    : null

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[85] flex items-end justify-center sm:items-center sm:p-6"
        >
          <button
            type="button"
            aria-label="Close case study"
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-[#02060A]/80 backdrop-blur-md"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ y: 40, opacity: 0, scale: 0.985 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 24, opacity: 0, scale: 0.99 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            className="relative z-10 max-h-[92dvh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-t-[28px] border border-white/10 bg-[#080E16] sm:rounded-[28px]"
          >
            <div
              className="relative h-60 overflow-hidden sm:h-72"
              style={{ backgroundColor: project.theme }}
            >
              <img
                src={preview}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full scale-110 object-cover opacity-30 blur-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080E16] via-[#080E16]/20 to-transparent" />

              <div className="relative flex h-full items-center justify-center p-6">
                <img
                  src={preview}
                  alt={`${project.title} preview`}
                  className="max-h-full w-auto max-w-[92%] rounded-lg object-contain shadow-2xl ring-1 ring-black/10"
                />
              </div>

              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-black/35 text-white backdrop-blur-md transition hover:border-mint/50 hover:text-mint"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="absolute bottom-4 left-5">
                <span className="rounded-full border border-white/20 bg-black/35 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white backdrop-blur-md">
                  {project.index} / {project.category}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-9">
              <h2
                id="project-modal-title"
                className="text-[clamp(1.8rem,4vw,2.4rem)] font-medium tracking-[-0.03em] text-white"
              >
                {project.title}
              </h2>
              <p className="mt-1.5 text-[13px] text-mint/90">{project.tagline}</p>

              <p className="mt-5 text-[13.5px] leading-[1.75] text-slate-400">
                {project.description}
              </p>

              {project.link && (
                <div className="mt-6">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary"
                  >
                    {project.linkLabel || 'View case study'}
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  {project.linkNote && (
                    <p className="mono mt-2.5 text-[10px] text-slate-500">
                      {project.linkNote}
                    </p>
                  )}
                </div>
              )}

              <dl className="mt-6 grid grid-cols-2 gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:grid-cols-3">
                <div>
                  <dt className="mono text-[10px] text-slate-500">Role</dt>
                  <dd className="mt-1.5 text-[12px] text-slate-200">{project.role}</dd>
                </div>
                <div>
                  <dt className="mono text-[10px] text-slate-500">Focus</dt>
                  <dd className="mt-1.5 text-[12px] text-slate-200">{project.focus}</dd>
                </div>
                <div>
                  <dt className="mono text-[10px] text-slate-500">Year</dt>
                  <dd className="mt-1.5 text-[12px] text-slate-200">{project.year}</dd>
                </div>
              </dl>

              <Block title="The challenge">
                <p>{project.challenge}</p>
              </Block>

              <Block title="The approach">
                <ul className="space-y-2.5">
                  {project.approach.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-mint/70" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Block>

              <Block title="The outcome">
                <p>{project.outcome}</p>
              </Block>

              <div className="mt-8 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11.5px] text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-white/[0.07] pt-6">
                <button type="button" onClick={startProject} className="btn-ghost">
                  Start a similar project
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
