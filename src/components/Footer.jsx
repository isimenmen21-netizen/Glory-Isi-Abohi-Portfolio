import { ArrowUpRight } from 'lucide-react'
import { site } from '../data/site'
import Logo from './Logo'

const navItems = [
  { label: 'Work', id: 'work' },
  { label: 'Design', id: 'capabilities' },
  { label: 'About', id: 'about' },
  { label: 'Contact', id: 'contact' },
]

const experienceItems = ['Product', 'Design', 'UX', 'UI']

function ColumnTitle({ children }) {
  return <div className="mono text-[10px] text-slate-500">{children}</div>
}

function FooterLink({ children, onClick, href, external = false }) {
  const classes =
    'group inline-flex items-center gap-1.5 text-[12px] uppercase tracking-[0.12em] text-slate-300 transition hover:text-mint'

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer' : undefined}
        className={classes}
      >
        {children}
        {external && (
          <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        )}
      </a>
    )
  }

  return (
    <button type="button" onClick={onClick} className={classes}>
      {children}
    </button>
  )
}

export default function Footer() {
  const year = new Date().getFullYear()

  const go = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  return (
    <footer className="relative border-t border-white/[0.07] bg-[#070D15]/60">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-mint/25 to-transparent" />

      <div className="container-x py-14">
        <div className="flex items-center">
          <span className="h-1.5 w-1.5 rounded-full bg-mint" />
          <span className="h-px w-24 bg-gradient-to-r from-mint/60 to-[#3B82F6]/50" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
          <span className="h-px w-24 bg-gradient-to-r from-[#3B82F6]/50 to-[#A855F7]/50" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#A855F7]" />
        </div>

        <div className="mt-7 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Logo onClick={() => go('home')} />

            <p className="mono mt-6 text-[10px] text-slate-400">
              Product Design × UI/UX
            </p>

            <p className="mt-4 flex items-center gap-2 text-[11.5px] text-slate-500">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
              Building at the intersection of design + systems
            </p>
          </div>

          <div>
            <ColumnTitle>Navigation</ColumnTitle>
            <div className="mt-5 flex flex-col gap-3">
              {navItems.map((item) => (
                <FooterLink key={item.id} onClick={() => go(item.id)}>
                  {item.label}
                </FooterLink>
              ))}
            </div>
          </div>

          <div>
            <ColumnTitle>Experience</ColumnTitle>
            <div className="mt-5 flex flex-col gap-3">
              {experienceItems.map((item) => (
                <FooterLink key={item} onClick={() => go('capabilities')}>
                  {item}
                </FooterLink>
              ))}
            </div>
          </div>

          <div>
            <ColumnTitle>Social links</ColumnTitle>
            <div className="mt-5 flex flex-col gap-3">
              <FooterLink href={site.socials.linkedin} external>
                LinkedIn
              </FooterLink>
              <FooterLink href={site.socials.behance} external>
                Behance
              </FooterLink>
              <FooterLink href={`mailto:${site.email}`}>Email</FooterLink>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/[0.07] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="mono text-[8px] text-slate-500">
            © {year} Glory Isi Abohi. All rights reserved.
          </p>
          <p className="mono text-right text-[8px] leading-[1.9] text-slate-600">
            Designed in Figma
            <br />
            Built with React + Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}
