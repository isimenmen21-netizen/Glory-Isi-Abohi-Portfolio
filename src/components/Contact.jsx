import { useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Copy,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import { site } from '../data/site'
import Reveal from './Reveal'
import BehanceIcon from './BehanceIcon'
import { useToast } from './Toast'

const emptyForm = { name: '', email: '', subject: '', message: '' }

const infoItems = [
  {
    icon: Mail,
    label: 'Email',
    value: site.email,
    href: `mailto:${site.email}`,
    copy: site.email,
  },
  {
    icon: Phone,
    label: 'Phone',
    value: site.phone,
    href: `tel:${site.phoneHref}`,
    copy: site.phone,
  },
  {
    icon: MapPin,
    label: 'Location',
    value: site.location,
    copy: site.location,
  },
]

export default function Contact() {
  const toast = useToast()
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [mode, setMode] = useState(null)

  const update = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const copyValue = async (value, label) => {
    try {
      await navigator.clipboard.writeText(value)
      toast(`${label} copied to clipboard`)
    } catch {
      toast('Could not copy — please select it manually.', 'error')
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Please add your name.'
    if (!form.email.trim()) {
      nextErrors.email = 'Please add your email.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "That email doesn't look right."
    }
    if (!form.message.trim()) nextErrors.message = 'Please add a short message.'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT
    setStatus('sending')
    setMode(endpoint ? 'endpoint' : 'email')

    if (!endpoint) {
      const subject = encodeURIComponent(
        form.subject.trim() || `Portfolio enquiry from ${form.name}`,
      )
      const body = encodeURIComponent(
        `${form.message}\n\n— ${form.name}\n${form.email}`,
      )
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
      window.setTimeout(() => {
        setStatus('success')
        toast('Your email app is ready — just hit send.')
      }, 700)
      return
    }

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      if (!response.ok) throw new Error('Request failed')
      setStatus('success')
      toast('Message sent — thank you!')
    } catch {
      setStatus('error')
      toast('Something went wrong. Please email me directly.', 'error')
    }
  }

  const reset = () => {
    setForm(emptyForm)
    setErrors({})
    setStatus('idle')
    setMode(null)
  }

  return (
    <section id="contact" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="container-x">
        <div className="text-center">
          <Reveal>
            <h2 className="bg-gradient-to-b from-white via-slate-200 to-slate-500 bg-clip-text text-[clamp(2.5rem,5.8vw,4.6rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-transparent">
              Let&apos;s Work Together
            </h2>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="mx-auto mt-4 max-w-xl text-[13.5px] leading-relaxed text-slate-400">
              Ready to bring your next project to life? Let&apos;s discuss how my
              expertise in product design can help.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          <div>
            <div className="space-y-4">
              {infoItems.map(({ icon: Icon, label, value, href, copy }, index) => (
                <Reveal key={label} delay={index * 0.06}>
                  <div className="group relative flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition hover:border-mint/25 hover:bg-white/[0.03]">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-mint">
                      <Icon className="h-4 w-4" strokeWidth={1.8} />
                    </div>

                    <div className="min-w-0">
                      <div className="mono text-[10px] text-slate-400">{label}</div>
                      {href ? (
                        <a
                          href={href}
                          className="mt-1 block truncate text-[13px] text-slate-200 transition hover:text-mint"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="mt-1 truncate text-[13px] text-slate-200">
                          {value}
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => copyValue(copy, label)}
                      aria-label={`Copy ${label}`}
                      className="ml-auto grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/10 text-slate-500 transition hover:border-mint/40 hover:text-mint sm:opacity-0 sm:group-hover:opacity-100 sm:focus:opacity-100"
                    >
                      <Copy className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2}>
              <div className="mt-8 flex items-center gap-3">
                <span className="text-[12px] text-slate-500">Socials:</span>
                <a
                  href={site.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="grid h-10 w-10 place-items-center rounded-xl border border-mint/20 bg-mint/5 text-mint transition hover:bg-mint hover:text-[#04120C]"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={site.socials.behance}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Behance"
                  className="grid h-10 w-10 place-items-center rounded-xl border border-mint/20 bg-mint/5 text-mint transition hover:bg-mint hover:text-[#04120C]"
                >
                  <BehanceIcon className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="mono ml-1 text-[10px] text-slate-500 transition hover:text-mint"
                >
                  Open to work
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <div className="rounded-[26px] border border-white/10 bg-[#0A0D12] p-6 sm:p-8">
              {status === 'success' ? (
                <div className="flex min-h-[430px] flex-col items-center justify-center text-center">
                  <div className="grid h-16 w-16 place-items-center rounded-full border border-mint/20 bg-mint/10 text-mint">
                    <Check className="h-7 w-7" />
                  </div>
                  <h3 className="mt-6 text-2xl font-medium text-white">
                    {mode === 'email' ? 'Message ready to send' : 'Message sent'}
                  </h3>
                  <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-slate-400">
                    {mode === 'email'
                      ? "Your email app should be open with the message ready. Hit send and I'll get back to you within 24 hours."
                      : "Thanks for reaching out. I'll get back to you within 24 hours."}
                  </p>
                  <a
                    href={`mailto:${site.email}`}
                    className="mt-4 text-[12px] text-mint hover:underline"
                  >
                    Or email me directly at {site.email}
                  </a>
                  <button type="button" onClick={reset} className="btn-ghost mt-7">
                    Send another message
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="text-xl font-medium text-white">Send Message</h3>

                  <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="name" className="sr-only">
                          Your name
                        </label>
                        <input
                          id="name"
                          name="name"
                          value={form.name}
                          onChange={update('name')}
                          placeholder="Your Name"
                          autoComplete="name"
                          aria-invalid={Boolean(errors.name)}
                          className="field"
                        />
                        {errors.name && (
                          <p className="mt-1.5 text-[11.5px] text-red-300">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="email" className="sr-only">
                          Your email
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={update('email')}
                          placeholder="Your Email"
                          autoComplete="email"
                          aria-invalid={Boolean(errors.email)}
                          className="field"
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-[11.5px] text-red-300">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="subject" className="sr-only">
                        Subject
                      </label>
                      <input
                        id="subject"
                        name="subject"
                        value={form.subject}
                        onChange={update('subject')}
                        placeholder="Subject"
                        className="field"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="sr-only">
                        Your message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        value={form.message}
                        onChange={update('message')}
                        placeholder="Your Message"
                        aria-invalid={Boolean(errors.message)}
                        className="field resize-none"
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-[11.5px] text-red-300">{errors.message}</p>
                      )}
                    </div>

                    {status === 'error' && (
                      <p className="rounded-lg border border-red-400/20 bg-red-400/5 px-3 py-2 text-[12px] text-red-300">
                        The message could not be sent. Please try again or email{' '}
                        <a href={`mailto:${site.email}`} className="underline">
                          {site.email}
                        </a>
                        .
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {status === 'sending' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Sending…
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          Send Message
                        </>
                      )}
                    </button>

                    <p className="pt-1 text-center text-[11.5px] text-slate-500">
                      Prefer email?{' '}
                      <a
                        href={`mailto:${site.email}`}
                        className="text-slate-300 transition hover:text-mint"
                      >
                        {site.email}
                      </a>
                    </p>
                  </form>
                </>
              )}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-16 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t border-white/[0.06] pt-8 text-center">
            <span className="mono text-[10px] text-slate-500">
              Currently available for freelance & full-time
            </span>
            <a
              href={`mailto:${site.email}`}
              className="group inline-flex items-center gap-1.5 text-[12px] text-slate-300 transition hover:text-mint"
            >
              Start a conversation
              <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
