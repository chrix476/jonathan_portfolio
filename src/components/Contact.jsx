import ScrollReveal from './ScrollReveal'
import { useLanguage } from '../LanguageContext.jsx'

function Contact() {
  const { language } = useLanguage()

  const content = {
    en: {
      section: '07 / Contact',
      title: 'Contact me',
      intro:
        'Interested in cybersecurity, collaboration, or professional opportunities? Feel free to reach out.',

      contacts: [
        {
          label: 'Email',
          value: 'jodjiaz08@gmail.com',
          href: 'mailto:jodjiaz08@gmail.com',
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
          href: 'https://wa.me/+22872157549',
          icon: 'WA',
        },
      ],

      ctaTitle: "Let's build something meaningful",
      ctaText:
        "Whether it's a cybersecurity project, a technical challenge, or a professional opportunity, I'm always open to learning, building, and connecting.",

      emailButton: 'Send me an email',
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
          value: 'jodjiaz08@gmail.com',
          href: 'mailto:jodjiaz08@gmail.com',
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
          href: 'https://wa.me/TON_NUMERO',
          icon: 'WA',
        },
      ],

      ctaTitle: 'Construisons quelque chose de concret',
      ctaText:
        'Qu’il s’agisse d’un projet de cybersécurité, d’un challenge technique ou d’une opportunité professionnelle, je suis toujours ouvert à apprendre, construire et échanger.',

      emailButton: 'M’envoyer un email',
      topButton: 'Retour en haut ↑',

      closing:
        'Ouvert à apprendre. Ouvert à construire. Ouvert aux opportunités.',
    },
  }

  const t = content[language]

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

          {t.contacts.map((contact, index) => (
            <a
              key={contact.label}
              href={contact.href}
              target={contact.label === 'Email' ? undefined : '_blank'}
              rel={
                contact.label === 'Email'
                  ? undefined
                  : 'noopener noreferrer'
              }
              className={`group relative flex items-center gap-5 overflow-hidden rounded-2xl border border-white/10 bg-[#0B0F14] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-[#10161D] hover:shadow-[0_0_35px_rgba(0,212,255,0.05)] ${
                index === t.contacts.length - 1
                  ? 'sm:col-span-2 sm:mx-auto sm:w-[calc(50%-0.5rem)]'
                  : ''
              }`}
            >

              {/* Hover glow */}
              <div className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-cyan-400/5 opacity-0 blur-2xl transition duration-500 group-hover:opacity-100" />

              {/* Icon */}
              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#05070A] font-mono text-sm font-bold text-cyan-400 transition duration-300 group-hover:border-cyan-400/30 group-hover:bg-cyan-400/[0.05]">
                {contact.icon}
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

              {/* Arrow */}
              <span className="relative ml-auto shrink-0 text-gray-600 transition duration-300 group-hover:translate-x-1 group-hover:text-cyan-400">
                ↗
              </span>

            </a>
          ))}

        </div>

        {/* CTA */}
        <div className="mt-20 rounded-2xl border border-cyan-400/10 bg-cyan-400/[0.02] px-6 py-10 text-center sm:px-10">

          <p className="font-mono text-xs tracking-[0.2em] text-cyan-400 uppercase">
            {t.ctaTitle}
          </p>

          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-gray-400">
            {t.ctaText}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">

            <a
              href="mailto:jodjiaz08@gmail.com"
              className="rounded-lg bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-black transition duration-300 hover:-translate-y-0.5 hover:bg-cyan-300 hover:shadow-[0_0_25px_rgba(0,212,255,0.2)]"
            >
              {t.emailButton}
            </a>

            <a
              href="#home"
              className="rounded-lg border border-white/10 px-5 py-2.5 text-sm font-medium text-gray-300 transition duration-300 hover:-translate-y-0.5 hover:border-cyan-400/30 hover:text-white"
            >
              {t.topButton}
            </a>

          </div>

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
