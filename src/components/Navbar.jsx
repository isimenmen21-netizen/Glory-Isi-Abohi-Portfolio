import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Linkedin, Menu, X } from 'lucide-react'
import { site } from '../data/site'
import Logo from './Logo'
import BehanceIcon from './BehanceIcon'

const links = [
  { label: 'Work', id: 'work' },
  { label: 'Design', id: 'capabilities' },
  { label: 'About', id: 'about' },
  { label: 'Contact', id: 'contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const ids = ['home', 'work', 'capabilities', 'projects', 'about', 'contact']
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    let frame = 0

    const update = () => {
      frame = 0
      const marker = window.innerHeight * 0.4
      let current = 'home'

      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= marker) current = section.id
      })

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 120) {
        current = 'contact'
      }

      // The hero and the full project grid both belong to the Work nav item.
      setActive(current === 'home' || current === 'projects' ? 'work' : current)
    }

    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const go = (id) => {
    setOpen(false)
    window.setTimeout(() => {
      if (id === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 120)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="container-x">
        <div
          className={`mt-3 flex items-center justify-between gap-3 rounded-2xl border px-3 py-2.5 transition-all duration-500 sm:px-4 ${
            scrolled
              ? 'border-white/10 bg-[#060C14]/90 shadow-[0_18px_50px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl'
              : 'border-white/[0.07] bg-[#060C14]/55 backdrop-blur-md'
          }`}
        >
          <Logo onClick={() => go('home')} />

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {links.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => go(link.id)}
                aria-current={active === link.id ? 'page' : undefined}
                className={`relative px-4 py-2 text-[15px] font-medium transition-colors hover:text-mint ${
                  active === link.id ? 'text-mint' : 'text-white'
                }`}
              >
                {link.label}
                {active === link.id && (
                  <motion.span
                    layoutId="nav-dot"
                    className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-mint"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => go('contact')}
              className="group hidden items-center gap-2 rounded-lg border border-mint/30 px-4 py-2 text-xs font-medium text-mint transition hover:bg-mint hover:text-[#04120C] sm:inline-flex"
            >
              Let&apos;s talk
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </button>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-slate-300 transition hover:border-mint/40 hover:text-mint md:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[70] bg-[#05090F]/98 backdrop-blur-2xl md:hidden"
          >
            <div className="container-x flex h-full flex-col pt-3">
              <div className="flex items-center justify-between rounded-2xl border border-white/[0.07] bg-[#060C14]/70 px-3 py-2.5">
                <Logo onClick={() => go('home')} />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-slate-300"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav className="mt-12 flex flex-col" aria-label="Mobile">
                {links.map((link, index) => (
                  <motion.button
                    key={link.id}
                    type="button"
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * index + 0.05, duration: 0.4 }}
                    onClick={() => go(link.id)}
                    className="flex items-center justify-between border-b border-white/[0.07] py-5 text-left"
                  >
                    <span className="text-3xl font-medium tracking-tight text-slate-200">
                      {link.label}
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-mint/60" />
                  </motion.button>
                ))}
              </nav>

              <div className="mt-auto pb-10">
                <button
                  type="button"
                  onClick={() => go('contact')}
                  className="btn-primary w-full"
                >
                  Let&apos;s work together
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <div className="mt-6 flex items-center gap-3">
                  <a
                    href={site.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-slate-400 transition hover:border-mint/40 hover:text-mint"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                  <a
                    href={site.socials.behance}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Behance"
                    className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-slate-400 transition hover:border-mint/40 hover:text-mint"
                  >
                    <BehanceIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={`mailto:${site.email}`}
                    className="mono ml-2 text-[11px] text-slate-500 hover:text-mint"
                  >
                    {site.email}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
