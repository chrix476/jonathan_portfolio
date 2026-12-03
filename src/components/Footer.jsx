import { useLanguage } from '../LanguageContext.jsx'

function Footer() {
  const { language } = useLanguage()

  const content = {
    en: {
      statementFirst: 'Curious about systems.',
      statementSecond: ' Focused on security.',
      statementThird: 'Always learning.',

      description:
        'Cybersecurity student, developer, and ethical hacking enthusiast building knowledge through projects, challenges, and continuous learning.',

      navigation: {
        about: 'About',
        focus: 'Cybersecurity',
        skills: 'Skills',
        projects: 'Projects',
        education: 'Education',
        contact: 'Contact',
      },

      backToTop: 'Back to top',

      builtWith: 'Built with React + Tailwind CSS',
    },

    fr: {
      statementFirst: 'Curieux de comprendre les systèmes.',
      statementSecond: ' Axé sur la sécurité.',
      statementThird: 'Toujours en apprentissage.',

      description:
        'Étudiant en cybersécurité, développeur et passionné de hacking éthique, je développe mes connaissances à travers des projets, des challenges et un apprentissage continu.',

      navigation: {
        about: 'À propos',
        focus: 'Cybersécurité',
        skills: 'Compétences',
        projects: 'Projets',
        education: 'Formation',
        contact: 'Contact',
      },

      backToTop: 'Retour en haut',

      builtWith: 'Créé avec React + Tailwind CSS',
    },
  }

  const t = content[language]

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#05070A]">

      {/* Decorative glow */}
      <div className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-cyan-500/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Main footer */}
        <div className="py-20 sm:py-24">

          {/* Logo */}
          <div className="text-center">

            <a
              href="#home"
              className="inline-block text-4xl font-bold tracking-[0.15em] text-white transition hover:text-cyan-400 sm:text-5xl"
            >
              AJD<span className="text-cyan-400">.</span>
            </a>

            {/* Main statement */}
            <h2 className="mx-auto mt-8 max-w-3xl text-2xl font-semibold leading-relaxed text-gray-200 sm:text-3xl">
              {t.statementFirst}
              <span className="text-cyan-400">
                {t.statementSecond}
              </span>
              <br />
              {t.statementThird}
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-gray-500">
              {t.description}
            </p>

          </div>

          {/* Navigation */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">

            <a
              href="#about"
              className="text-sm text-gray-500 transition hover:text-cyan-400"
            >
              {t.navigation.about}
            </a>

            <a
              href="#focus"
              className="text-sm text-gray-500 transition hover:text-cyan-400"
            >
              {t.navigation.focus}
            </a>

            <a
              href="#skills"
              className="text-sm text-gray-500 transition hover:text-cyan-400"
            >
              {t.navigation.skills}
            </a>

            <a
              href="#projects"
              className="text-sm text-gray-500 transition hover:text-cyan-400"
            >
              {t.navigation.projects}
            </a>

            <a
              href="#education"
              className="text-sm text-gray-500 transition hover:text-cyan-400"
            >
              {t.navigation.education}
            </a>

            <a
              href="#contact"
              className="text-sm text-gray-500 transition hover:text-cyan-400"
            >
              {t.navigation.contact}
            </a>

          </div>

          {/* Social links */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">

            <a
              href="https://github.com/chrix476"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-white/10 bg-[#0B0F14] px-4 py-2 font-mono text-xs text-gray-400 transition hover:border-cyan-400/30 hover:text-cyan-400"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/jonathan-djidoula-azandegbe-8889a9405/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-white/10 bg-[#0B0F14] px-4 py-2 font-mono text-xs text-gray-400 transition hover:border-cyan-400/30 hover:text-cyan-400"
            >
              LinkedIn
            </a>

            <a
              href="https://www.root-me.org/chrix_476?lang=fr"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-white/10 bg-[#0B0F14] px-4 py-2 font-mono text-xs text-gray-400 transition hover:border-cyan-400/30 hover:text-cyan-400"
            >
              Root-Me
            </a>

            <a
              href="https://wa.me/22872157549"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-white/10 bg-[#0B0F14] px-4 py-2 font-mono text-xs text-gray-400 transition hover:border-cyan-400/30 hover:text-cyan-400"
            >
              WhatsApp
            </a>

          </div>

        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-5 border-t border-white/5 py-6 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">

          <div>
            <p className="text-xs text-gray-600">
              © 2026 AZANDEGBE Jonathan Djidoula
            </p>

            <p className="mt-1 font-mono text-[10px] text-gray-700">
              {t.builtWith}
            </p>
          </div>

          {/* Back to top */}
          <a
            href="#home"
            className="group inline-flex items-center justify-center gap-2 font-mono text-xs text-gray-500 transition hover:text-cyan-400"
          >
            {t.backToTop}

            <span className="transition-transform group-hover:-translate-y-1">
              ↑
            </span>
          </a>

        </div>

      </div>
    </footer>
  )
}

export default Footer
