import { useState } from 'react'
import ScrollReveal from './ScrollReveal'
import SpotlightCard from './SpotlightCard'
import { useLanguage } from '../LanguageContext.jsx'

const CONTACT_ICONS = {
  Email: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  ),
  GitHub: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.56 9.56 0 0 1 12 6.84c.85 0 1.71.11 2.51.34 1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.86v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  ),
  LinkedIn: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5A2.06 2.06 0 1 0 5.3 7.62 2.06 2.06 0 0 0 5.25 3.5ZM20.44 13.02c0-3.27-1.75-4.79-4.08-4.79-1.88 0-2.72 1.03-3.19 1.76V8.5H9.8c.04.96 0 11 0 11h3.37v-6.14c0-.33.02-.66.12-.89.26-.66.86-1.34 1.86-1.34 1.31 0 1.84 1 1.84 2.47V19.5h3.45v-6.48Z" />
    </svg>
  ),
  'Root-Me': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
      <path d="M12 3 4 7v5c0 4.8 3.4 8.9 8 10 4.6-1.1 8-5.2 8-10V7l-8-4Z" />
      <path d="m9.5 12 1.8 1.8L15 10" />
    </svg>
  ),
  WhatsApp: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
      <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.8A8.5 8.5 0 1 1 21 11.5Z" />
      <path d="M9.5 9.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.6 1.4c.1.2 0 .4-.1.6l-.4.5c-.1.1-.1.3 0 .5.4.8 1.1 1.5 1.9 1.9.2.1.4.1.5 0l.6-.5c.2-.2.4-.2.6-.1l1.3.6c.3.1.4.3.4.6v.4c0 .5-.4.9-.9 1-1.1.2-2.6-.2-4.1-1.3-1.4-1-2.4-2.4-2.8-3.7-.2-.6-.1-1.2.2-1.9Z" />
    </svg>
  ),
}

const EMAIL_ADDRESS = 'jodjiaz08@gmail.com'
// Optional: set VITE_WEB3FORMS_KEY in .env to enable direct submission without mailto fallback
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY

function Contact() {
  const { language } = useLanguage()

  const [copied, setCopied] = useState(false)
  const [status, setStatus] = useState({ type: 'idle', message: '' })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'project',
    message: '',
  })

  const content = {
    en: {
      section: '07 / Contact',
      title: 'Contact me',
      intro:
        'Interested in cybersecurity, collaboration, or professional opportunities? Feel free to reach out.',

      contacts: [
        {
          label: 'Email',
          value: EMAIL_ADDRESS,
          href: `mailto:${EMAIL_ADDRESS}`,
          icon: '@',
        },
        {
          label: 'GitHub',
          value: 'github.com/chrix476',
          href: 'https://github.com/chrix476',
          icon: 'GH',
        },
        {
          label: 'LinkedIn',
          value: 'linkedin.com/in/jonathan-djidoula-azandegbe',
          href: 'https://www.linkedin.com/in/jonathan-djidoula-azandegbe-8889a9405/',
          icon: 'in',
        },
        {
          label: 'Root-Me',
          value: 'root-me.org/chrix_476',
          href: 'https://www.root-me.org/chrix_476?lang=fr',
          icon: 'RM',
        },
        {
          label: 'WhatsApp',
          value: 'Chat with me on WhatsApp',
          href: 'https://wa.me/22872157549',
          icon: 'WA',
        },
      ],

      copiedLabel: 'Copied!',

      ctaTitle: "Let's build something meaningful",
      ctaText:
        "Whether it's a cybersecurity project, a technical challenge, or a professional opportunity, send me a message directly below.",

      form: {
        nameLabel: 'Full name',
        namePlaceholder: 'e.g. Alex Doe',
        emailLabel: 'Your email',
        emailPlaceholder: 'alex@example.com',
        subjectLabel: 'Subject',
        subjects: [
          { value: 'project', label: 'Project / Collaboration' },
          { value: 'cyber', label: 'Cybersecurity / CTF' },
          { value: 'opportunity', label: 'Internship / Opportunity' },
          { value: 'other', label: 'Other inquiry' },
        ],
        messageLabel: 'Message',
        messagePlaceholder:
          'Tell me about your project, challenge, or opportunity...',
        submitButton: 'Send message',
        sendingButton: 'Sending...',
        copyButton: `Copy: ${EMAIL_ADDRESS}`,
        copiedButton: 'Email copied!',
        successMessage:
          'Message sent successfully! Thank you for reaching out — I will get back to you soon.',
        fallbackMessage:
          'Your email app has been prompted with the pre-filled message. If nothing opened, click "Copy" to copy my address directly.',
        errorMessage:
          'Unable to send right now. Please try again or copy my email address directly.',
      },

      downloadCv: 'Download CV (PDF)',
      topButton: 'Back to top ↑',
      closing: 'Open to learning. Open to building. Open to opportunities.',
    },

    fr: {
      section: '07 / Contact',
      title: 'Me contacter',
      intro:
        'Intéressé par la cybersécurité, une collaboration ou une opportunité professionnelle ? N’hésitez pas à me contacter.',

      contacts: [
        {
          label: 'Email',
          value: EMAIL_ADDRESS,
          href: `mailto:${EMAIL_ADDRESS}`,
          icon: '@',
        },
        {
          label: 'GitHub',
          value: 'github.com/chrix476',
          href: 'https://github.com/chrix476',
          icon: 'GH',
        },
        {
          label: 'LinkedIn',
          value: 'linkedin.com/in/jonathan-djidoula-azandegbe',
          href: 'https://www.linkedin.com/in/jonathan-djidoula-azandegbe-8889a9405/',
          icon: 'in',
        },
        {
          label: 'Root-Me',
          value: 'root-me.org/chrix_476',
          href: 'https://www.root-me.org/chrix_476?lang=fr',
          icon: 'RM',
        },
        {
          label: 'WhatsApp',
          value: 'Discuter avec moi sur WhatsApp',
          href: 'https://wa.me/22872157549',
          icon: 'WA',
        },
      ],

      copiedLabel: 'Copié !',

      ctaTitle: 'Construisons quelque chose de concret',
      ctaText:
        'Qu’il s’agisse d’un projet de cybersécurité, d’un challenge technique ou d’une opportunité professionnelle, envoyez-moi un message directement ci-dessous.',

      form: {
        nameLabel: 'Nom complet',
        namePlaceholder: 'Ex. Kofi Mensah',
        emailLabel: 'Votre email',
        emailPlaceholder: 'kofi@exemple.com',
        subjectLabel: 'Sujet',
        subjects: [
          { value: 'project', label: 'Projet / Collaboration' },
          { value: 'cyber', label: 'Cybersécurité / CTF' },
          { value: 'opportunity', label: 'Stage / Opportunité' },
          { value: 'other', label: 'Autre question' },
        ],
        messageLabel: 'Message',
        messagePlaceholder:
          'Décrivez votre besoin, votre projet ou votre proposition...',
        submitButton: 'Envoyer le message',
        sendingButton: 'Envoi en cours...',
        copyButton: `Copier : ${EMAIL_ADDRESS}`,
        copiedButton: 'Email copié !',
        successMessage:
          'Message envoyé avec succès ! Merci pour votre message, je vous répondrai rapidement.',
        fallbackMessage:
          'Votre client mail a été sollicité avec le message pré-rempli. Si rien ne s’est ouvert, cliquez sur « Copier » pour récupérer mon adresse.',
        errorMessage:
          'Impossible d’envoyer pour le moment. Réessayez ou copiez directement mon adresse email.',
      },

      downloadCv: 'Télécharger mon CV (PDF)',
      topButton: 'Retour en haut ↑',
      closing:
        'Ouvert à apprendre. Ouvert à construire. Ouvert aux opportunités.',
    },
  }

  const t = content[language]

  const copyEmailToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // Clipboard API unavailable (e.g. non-secure context); ignore silently
    }
  }

  const handleFieldChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const selectedSubject =
      t.form.subjects.find((item) => item.value === formData.subject)?.label ||
      formData.subject

    if (!WEB3FORMS_KEY) {
      const subjectParam = encodeURIComponent(
        `[Portfolio] ${selectedSubject} — ${formData.name}`
      )
      const bodyParam = encodeURIComponent(
        `${formData.message}\n\n---\nFrom: ${formData.name} (${formData.email})`
      )
      const mailtoUrl = `mailto:${EMAIL_ADDRESS}?subject=${subjectParam}&body=${bodyParam}`
      window.location.assign(mailtoUrl)
      setStatus({ type: 'info', message: t.form.fallbackMessage })
      return
    }

    setStatus({ type: 'submitting', message: '' })

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          name: formData.name,
          email: formData.email,
          subject: `[Portfolio] ${selectedSubject}`,
          message: formData.message,
        }),
      })

      const result = await response.json()

      if (response.ok && result.success) {
        setStatus({ type: 'success', message: t.form.successMessage })
        setFormData({
          name: '',
          email: '',
          subject: 'project',
          message: '',
        })
      } else {
        setStatus({ type: 'error', message: t.form.errorMessage })
      }
    } catch {
      setStatus({ type: 'error', message: t.form.errorMessage })
    }
  }

  const statusStyles = {
    success: 'border-emerald-400/30 bg-emerald-400/5 text-emerald-300',
    info: 'border-cyan-400/30 bg-cyan-400/5 text-cyan-300',
    error: 'border-red-400/30 bg-red-400/5 text-red-300',
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/5 bg-[#05070A] py-24 sm:py-32"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 rounded-full bg-cyan-400/5 blur-[120px]" />

      <ScrollReveal className="relative mx-auto max-w-5xl px-6 lg:px-8">

        {/* Header */}
        <div className="text-center">

          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-cyan-400" />

            <p className="font-mono text-xs tracking-[0.25em] text-cyan-400 uppercase">
              {t.section}
            </p>

            <span className="h-px w-8 bg-cyan-400" />
          </div>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            {t.title}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-400">
            {t.intro}
          </p>

        </div>

        {/* Contact cards */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2">

          {t.contacts.map((contact, index) => {
            const isEmail = contact.label === 'Email'

            return (
              <SpotlightCard
                as="a"
                key={contact.label}
                href={contact.href}
                onClick={isEmail ? copyEmailToClipboard : undefined}
                target={isEmail ? undefined : '_blank'}
                rel={isEmail ? undefined : 'noopener noreferrer'}
                className={`group flex items-center gap-5 rounded-2xl border border-white/10 bg-[#0B0F14] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-[#10161D] hover:shadow-[0_0_35px_rgba(0,212,255,0.05)] ${
                  index === t.contacts.length - 1
                    ? 'sm:col-span-2 sm:mx-auto sm:w-[calc(50%-0.5rem)]'
                    : ''
                }`}
              >

                {/* Icon */}
                <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#05070A] text-cyan-400 transition duration-300 group-hover:border-cyan-400/30 group-hover:bg-cyan-400/[0.05]">
                  {CONTACT_ICONS[contact.label] ?? contact.icon}
                </div>

                {/* Info */}
                <div className="relative min-w-0">
                  <p className="font-mono text-[10px] tracking-[0.2em] text-gray-600 uppercase">
                    {contact.label}
                  </p>

                  <p className="mt-1 truncate text-sm text-gray-300 transition duration-300 group-hover:text-white">
                    {contact.value}
                  </p>
                </div>

                {/* Arrow or Copied badge */}
                {isEmail && copied ? (
                  <span className="relative ml-auto shrink-0 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1 font-mono text-[10px] text-cyan-400">
                    {t.copiedLabel}
                  </span>
                ) : (
                  <span className="relative ml-auto shrink-0 text-gray-600 transition duration-300 group-hover:translate-x-1 group-hover:text-cyan-400">
                    ↗
                  </span>
                )}

              </SpotlightCard>
            )
          })}

        </div>

        {/* Contact Form */}
        <div className="mt-16 rounded-2xl border border-cyan-400/15 bg-[#0B0F14] p-6 shadow-xl sm:p-10">

          <div className="text-center">
            <p className="font-mono text-xs tracking-[0.2em] text-cyan-400 uppercase">
              {t.ctaTitle}
            </p>

            <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-gray-400 sm:text-lg">
              {t.ctaText}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mx-auto mt-8 max-w-3xl space-y-5">

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[11px] tracking-[0.18em] text-gray-500 uppercase"
                >
                  {t.form.nameLabel}
                </label>

                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleFieldChange}
                  placeholder={t.form.namePlaceholder}
                  className="w-full rounded-xl border border-white/10 bg-[#05070A] px-4 py-3 text-sm text-white placeholder-gray-600 outline-none transition focus:border-cyan-400/50"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-[11px] tracking-[0.18em] text-gray-500 uppercase"
                >
                  {t.form.emailLabel}
                </label>

                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleFieldChange}
                  placeholder={t.form.emailPlaceholder}
                  className="w-full rounded-xl border border-white/10 bg-[#05070A] px-4 py-3 text-sm text-white placeholder-gray-600 outline-none transition focus:border-cyan-400/50"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="contact-subject"
                className="block font-mono text-[11px] tracking-[0.18em] text-gray-500 uppercase"
              >
                {t.form.subjectLabel}
              </label>

              <select
                id="contact-subject"
                name="subject"
                value={formData.subject}
                onChange={handleFieldChange}
                className="w-full rounded-xl border border-white/10 bg-[#05070A] px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400/50"
              >
                {t.form.subjects.map((subject) => (
                  <option key={subject.value} value={subject.value}>
                    {subject.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="contact-message"
                className="block font-mono text-[11px] tracking-[0.18em] text-gray-500 uppercase"
              >
                {t.form.messageLabel}
              </label>

              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={formData.message}
                onChange={handleFieldChange}
                placeholder={t.form.messagePlaceholder}
                className="w-full resize-y rounded-xl border border-white/10 bg-[#05070A] px-4 py-3 text-sm text-white placeholder-gray-600 outline-none transition focus:border-cyan-400/50"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={status.type === 'submitting'}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-cyan-400 px-6 py-3 text-sm font-semibold text-black transition duration-300 hover:-translate-y-0.5 hover:bg-cyan-300 hover:shadow-[0_0_25px_rgba(0,212,255,0.2)] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status.type === 'submitting'
                    ? t.form.sendingButton
                    : t.form.submitButton}
                  <span>→</span>
                </button>

                <button
                  type="button"
                  onClick={copyEmailToClipboard}
                  className="cursor-pointer rounded-lg border border-white/10 bg-[#05070A] px-4 py-3 font-mono text-xs text-gray-300 transition duration-300 hover:border-cyan-400/30 hover:text-cyan-400"
                >
                  {copied ? t.form.copiedButton : t.form.copyButton}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="/CV_Jonathan_Azandegbe.pdf"
                  download="CV_Jonathan_Azandegbe.pdf"
                  className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/25 bg-cyan-400/[0.04] px-4 py-3 font-mono text-xs text-cyan-300 transition duration-300 hover:border-cyan-400/50 hover:bg-cyan-400/10"
                >
                  <span>↓</span>
                  {t.downloadCv}
                </a>

                <a
                  href="#home"
                  className="rounded-lg border border-white/10 px-4 py-3 text-xs font-medium text-gray-400 transition duration-300 hover:border-cyan-400/30 hover:text-white"
                >
                  {t.topButton}
                </a>
              </div>
            </div>

            {status.type !== 'idle' && status.type !== 'submitting' && (
              <div
                role="status"
                className={`rounded-xl border px-4 py-3 text-sm ${statusStyles[status.type]}`}
              >
                {status.message}
              </div>
            )}

          </form>

        </div>

        {/* Closing message */}
        <div className="mt-16 text-center">

          <div className="mx-auto mb-6 h-px max-w-xs bg-white/10" />

          <p className="font-mono text-xs tracking-wide text-gray-600 sm:text-sm">
            {t.closing}
          </p>

        </div>

      </ScrollReveal>
    </section>
  )
}

export default Contact
