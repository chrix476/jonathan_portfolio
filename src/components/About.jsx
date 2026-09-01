import ScrollReveal from './ScrollReveal'
import { useLanguage } from '../LanguageContext.jsx'

function About() {
  const { language } = useLanguage()

  const content = {
    en: {
      section: '02 / About',
      title: 'About Me',
      intro:
        'A curious mind building a foundation in cybersecurity through practice, experimentation, and continuous learning.',

      paragraphs: [
        "I'm a second-year Computer Science student specializing in cybersecurity, with a strong interest in ethical hacking, web security, and data protection.",

        "I've been fascinated by computers since I was young, and that curiosity gradually led me toward cybersecurity. I enjoy understanding how systems work, identifying their weaknesses, and learning how to make them more secure. In addition, this curiosity drives me to explore application development and learn new programming languages.",

        "Through CTFs, hands-on challenges, and personal projects, I'm continuously developing my technical skills and exploring different areas of cybersecurity.",
      ],

      philosophyLabel: '// Learning philosophy',
      philosophy: ['Understand.', ' Experiment.', ' Improve.'],

      focusTitle: 'Current Focus',
      focusSubtitle: "What I'm working on",

      focusItems: [
        {
          label: 'Primary field',
          value: 'Cybersecurity',
        },
        {
          label: 'Main interest',
          value: 'Ethical Hacking',
        },
        {
          label: 'Currently exploring',
          value: 'Web Security',
        },
        {
          label: 'Approach',
          value: 'Learn by doing',
        },
      ],

      statusLabel: 'Status:',
      status: 'Always learning',
    },

    fr: {
      section: '02 / À propos',
      title: 'À propos de moi',
      intro:
        'Un esprit curieux qui construit ses bases en cybersécurité à travers la pratique, l’expérimentation et l’apprentissage continu.',

      paragraphs: [
        'Je suis étudiant en deuxième année de licence en informatique, spécialisé en cybersécurité, avec un fort intérêt pour le hacking éthique, la sécurité web et la protection des données.',

        "Je suis passionné par l'informatique depuis mon enfance, et cette curiosité m'a progressivement orienté vers la cybersécurité. J'aime comprendre le fonctionnement des systèmes, identifier leurs failles et apprendre à les rendre plus sécurisés. Cette curiosité me pousse également à explorer le développement d'applications et à apprendre de nouveaux langages de programmation.",

        'À travers les CTF, les challenges pratiques et mes projets personnels, je développe continuellement mes compétences techniques et j’explore différents domaines de la cybersécurité.',
      ],

      philosophyLabel: '// Ma philosophie d’apprentissage',
      philosophy: ['Comprendre.', ' Expérimenter.', ' Progresser.'],

      focusTitle: 'Focus actuel',
      focusSubtitle: 'Ce sur quoi je travaille',

      focusItems: [
        {
          label: 'Domaine principal',
          value: 'Cybersécurité',
        },
        {
          label: 'Centre d’intérêt',
          value: 'Hacking éthique',
        },
        {
          label: 'Actuellement exploré',
          value: 'Sécurité web',
        },
        {
          label: 'Approche',
          value: 'Apprendre par la pratique',
        },
      ],

      statusLabel: 'Statut :',
      status: 'Toujours en apprentissage',
    },
  }

  const t = content[language]

  return (
    <section
      id="about"
      className="relative border-t border-white/5 bg-[#0B0F14] py-24 sm:py-32"
    >
      <ScrollReveal className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section header */}
        <div className="mb-16">

          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-cyan-400" />

            <p className="font-mono text-xs tracking-[0.25em] text-cyan-400 uppercase">
              {t.section}
            </p>
          </div>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            {t.title}
          </h2>

          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-500">
            {t.intro}
          </p>

        </div>

        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.6fr] lg:items-start">

          {/* Main text */}
          <div className="space-y-8 text-lg leading-relaxed text-gray-400">

            <div className="relative pl-5">
              <div className="absolute left-0 top-2 h-[calc(100%-8px)] w-px bg-cyan-400/30" />

              <p>
                {t.paragraphs[0]}
              </p>
            </div>

            <p>
              {t.paragraphs[1]}
            </p>

            <p>
              {t.paragraphs[2]}
            </p>

            {/* Learning philosophy */}
            <div className="pt-2">

              <p className="font-mono text-sm text-cyan-400">
                {t.philosophyLabel}
              </p>

              <p className="mt-3 text-xl font-medium text-white sm:text-2xl">
                {t.philosophy[0]}
                <span className="text-cyan-400">
                  {t.philosophy[1]}
                </span>
                <span className="text-gray-400">
                  {t.philosophy[2]}
                </span>
              </p>

            </div>

          </div>

          {/* Focus card */}
          <div className="group rounded-2xl border border-white/10 bg-[#05070A] p-6 shadow-xl transition duration-300 hover:border-cyan-400/20">

            {/* Card header */}
            <div className="mb-7 flex items-center justify-between">

              <div>

                <p className="font-mono text-xs tracking-widest text-gray-500 uppercase">
                  {t.focusTitle}
                </p>

                <p className="mt-1 text-sm text-gray-600">
                  {t.focusSubtitle}
                </p>

              </div>

              <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_14px_rgba(0,212,255,0.8)]" />

            </div>

            {/* Focus items */}
            <div className="space-y-0">

              {t.focusItems.map((item, index) => (
                <div
                  key={item.label}
                  className={`py-5 ${
                    index !== t.focusItems.length - 1
                      ? 'border-b border-white/5'
                      : ''
                  }`}
                >

                  <p className="font-mono text-[11px] tracking-wider text-gray-600 uppercase">
                    {item.label}
                  </p>

                  <p className="mt-2 font-medium text-white transition group-hover:text-cyan-50">
                    {item.value}
                  </p>

                </div>
              ))}

            </div>

            {/* Status */}
            <div className="mt-6 flex items-center gap-2 rounded-lg border border-cyan-400/10 bg-cyan-400/[0.03] px-4 py-3">

              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />

              <span className="font-mono text-xs text-gray-500">
                {t.statusLabel}
              </span>

              <span className="font-mono text-xs text-cyan-400">
                {t.status}
              </span>

            </div>

          </div>

        </div>
      </ScrollReveal>
    </section>
  )
}

export default About

