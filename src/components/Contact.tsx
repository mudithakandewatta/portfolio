import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiMapPin, FiPhone } from 'react-icons/fi'
import { profile } from '../data/profile'

const contactCards = [
  { icon: FiMail, label: 'Email', value: profile.email, href: profile.socials.email, external: false },
  {
    icon: FiPhone,
    label: 'Phone',
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s/g, '')}`,
    external: false,
  },
  { icon: FiLinkedin, label: 'LinkedIn', value: profile.name, href: profile.socials.linkedin, external: true },
  {
    icon: FiGithub,
    label: 'GitHub',
    value: `@${profile.socials.github.split('/').pop()}`,
    href: profile.socials.github,
    external: true,
  },
]

export default function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const subject = encodeURIComponent(`Portfolio inquiry from ${name || 'a website visitor'}`)
  const body = encodeURIComponent(`${message}\n\n— ${name}${email ? ` (${email})` : ''}`)
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}&su=${subject}&body=${body}`

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="mx-auto max-w-2xl px-6 py-24 text-center">
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5 }}
        className="text-accent text-sm font-medium tracking-widest uppercase mb-3"
      >
        Contact
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5, delay: 0.05 }}
        className="font-display text-2xl sm:text-3xl font-semibold mb-4"
      >
        Let&apos;s build something together
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-text-muted mb-10"
      >
        I&apos;m open to internships, freelance work, and interesting collaborations. Send me a message below or
        reach out directly.
      </motion.p>

      <motion.form
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        onSubmit={handleSubmit}
        className="text-left flex flex-col gap-4 rounded-2xl border border-border bg-surface p-6 sm:p-8"
      >
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="name" className="block text-sm text-text-muted mb-1.5">
              Name
            </label>
            <input
              id="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full rounded-lg bg-surface-2 border border-border px-4 py-2.5 text-sm text-text placeholder:text-text-muted/60 focus:outline-none focus:border-accent transition-colors"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm text-text-muted mb-1.5">
              Your email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-lg bg-surface-2 border border-border px-4 py-2.5 text-sm text-text placeholder:text-text-muted/60 focus:outline-none focus:border-accent transition-colors"
            />
          </div>
        </div>

        <div>
          <label htmlFor="message" className="block text-sm text-text-muted mb-1.5">
            Message
          </label>
          <textarea
            id="message"
            required
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="What would you like to talk about?"
            className="w-full rounded-lg bg-surface-2 border border-border px-4 py-2.5 text-sm text-text placeholder:text-text-muted/60 focus:outline-none focus:border-accent transition-colors resize-none"
          />
        </div>

        <button
          type="submit"
          className="mt-2 px-6 py-3 rounded-full bg-accent text-white font-medium hover:opacity-90 transition-opacity self-start"
        >
          Send message
        </button>
        <p className="text-xs text-text-muted">
          Opens your email app addressed to <span className="text-text">{profile.email}</span>. No mail app?{' '}
          <a href={gmailUrl} target="_blank" rel="noreferrer" className="text-accent hover:underline">
            Open in Gmail
          </a>
          .
        </p>
      </motion.form>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="mt-16"
      >
        <h3 className="font-display text-xl font-semibold mb-6">Or reach me directly</h3>

        <div className="grid sm:grid-cols-2 gap-4 text-left">
          {contactCards.map(({ icon: Icon, label, value, href, external }) => (
            <a
              key={label}
              href={href}
              {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
              className="group flex items-center gap-4 rounded-2xl border border-border bg-surface p-4 transition-all hover:border-accent hover:-translate-y-0.5 hover:shadow-lg"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                <Icon size={20} />
              </span>
              <span className="min-w-0">
                <span className="block text-xs uppercase tracking-wider text-text-muted">{label}</span>
                <span className="block break-words text-sm font-medium text-text">{value}</span>
              </span>
            </a>
          ))}
        </div>

        <p className="mt-6 flex items-center justify-center gap-2 text-sm text-text-muted">
          <FiMapPin size={16} className="text-accent" /> {profile.location}
        </p>
      </motion.div>
    </section>
  )
}
