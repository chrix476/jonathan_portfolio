import ScrollReveal from './ScrollReveal'
import SpotlightCard from './SpotlightCard'
import { useLanguage } from '../LanguageContext.jsx'

function CybersecurityFocus() {
  const { language } = useLanguage()

  const content = {
    en: {
      section: '03 / Cybersecurity',
      title: "What I'm Exploring",
      intro:
        'My current learning journey focuses on understanding how systems, applications, and networks can be attacked — and how they can be better protected.',
      current: 'Currently learning',
      exploring: 'Exploring',
      learning: 'Learning through practice',

      areas: [
        {
          number: '01',
          title: 'Ethical Hacking',
          subtitle: 'Offensive Security',
          description:
            'Learning how to identify vulnerabilities, understand attack techniques, and improve system security.',
          tags: ['Pentesting', 'CTFs', 'Reconnaissance'],
        },
        {
          number: '02',
          title: 'Web Security',
          subtitle: 'Application Security',
          description:
            'Exploring common web vulnerabilities and learning how to analyze and secure web applications.',
          tags: ['OWASP', 'Burp Suite', 'Web Pentesting'],
        },
        {
          number: '03',
          title: 'Linux & Networking',
          subtitle: 'Systems & Infrastructure',
          description:
            'Building a strong foundation in Linux, command-line tools, networking, and system administration.',
          tags: ['Kali Linux', 'Linux CLI', 'Networking'],
        },
        {
          number: '04',
          title: 'Security Research',
          subtitle: 'Analysis & Problem Solving',
          description:
            'Exploring cryptography, steganography, data protection, and different approaches to solving security challenges.',
          tags: ['Cryptography', 'Steganography', 'Research'],
        },
      ],
    },

    fr: {
      section: '03 / Cybersécurité',
      title: 'Ce que j’explore',
      intro:
        'Mon parcours d’apprentissage actuel se concentre sur la compréhension des attaques visant les systèmes, les applications et les réseaux, ainsi que sur les moyens de mieux les protéger.',
      current: 'En cours d’apprentissage',
      exploring: 'Exploration',
      learning: 'Apprendre par la pratique',

      areas: [
        {
          number: '01',
          title: 'Hacking éthique',
          subtitle: 'Sécurité offensive',
          description:
            'Apprendre à identifier les vulnérabilités, comprendre les techniques d’attaque et améliorer la sécurité des systèmes.',
          tags: ['Pentesting', 'CTFs', 'Reconnaissance'],
        },
        {
          number: '02',
          title: 'Sécurité web',
          subtitle: 'Sécurité des applications',
          description:
            'Explorer les vulnérabilités web courantes et apprendre à analyser et sécuriser les applications web.',
          tags: ['OWASP', 'Burp Suite', 'Pentesting web'],
        },
        {
          number: '03',
          title: 'Linux & Réseaux',
          subtitle: 'Systèmes & Infrastructure',
          description:
            'Construire de solides bases en Linux, outils en ligne de commande, réseaux et administration système.',
          tags: ['Kali Linux', 'Linux CLI', 'Réseaux'],
        },
        {
          number: '04',
          title: 'Recherche en sécurité',
          subtitle: 'Analyse & Résolution de problèmes',
          description:
            'Explorer la cryptographie, la stéganographie, la protection des données et différentes approches pour résoudre des challenges de sécurité.',
          tags: ['Cryptographie', 'Stéganographie', 'Recherche'],
        },
      ],
    },
  }

  const t = content[language]

  return (
    <section
      id="focus"
      className="relative border-t border-white/5 bg-[#05070A] py-24 sm:py-32"
    >
      <ScrollReveal className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section header */}
        <div className="mb-16 max-w-3xl">

          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-cyan-400" />

            <p className="font-mono text-xs tracking-[0.25em] text-cyan-400 uppercase">
              {t.section}
            </p>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-6">

            <div>
              <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
                {t.title}
              </h2>

              <p className="mt-6 text-lg leading-relaxed text-gray-400">
                {t.intro}
              </p>
            </div>

            {/* Status */}
            <div className="flex shrink-0 items-center gap-2 rounded-full border border-cyan-400/10 bg-cyan-400/[0.03] px-4 py-2">

              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(0,212,255,0.8)]" />

              <span className="font-mono text-[10px] tracking-wider text-gray-500 uppercase">
                {t.current}
              </span>

            </div>

          </div>
        </div>

        {/* Areas */}
        <div className="grid gap-5 md:grid-cols-2">

          {t.areas.map((area) => (
            <SpotlightCard
              as="article"
              key={area.number}
              className="group rounded-2xl border border-white/10 bg-[#0B0F14] p-7 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:shadow-[0_0_45px_rgba(0,212,255,0.07)]"
            >

              {/* Hover glow */}
              <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-cyan-400/5 opacity-0 blur-3xl transition duration-500 group-hover:opacity-100" />

              <div className="relative">

                {/* Top row */}
                <div className="mb-8 flex items-center justify-between">

                  <div className="flex items-center gap-3">

                    <span className="font-mono text-sm font-medium text-cyan-400">
                      {area.number}
                    </span>

                    <span className="h-px w-10 bg-white/10 transition-all duration-300 group-hover:w-16 group-hover:bg-cyan-400/30" />

                  </div>

                  <span className="font-mono text-[10px] tracking-wider text-gray-600 uppercase">
                    {t.exploring}
                  </span>

                </div>

                {/* Title */}
                <h3 className="text-2xl font-semibold text-white transition duration-300 group-hover:text-cyan-50">
                  {area.title}
                </h3>

                {/* Subtitle */}
                <p className="mt-1 font-mono text-xs tracking-wide text-cyan-400/60">
                  {area.subtitle}
                </p>

                {/* Description */}
                <p className="mt-5 max-w-xl leading-relaxed text-gray-400">
                  {area.description}
                </p>

                {/* Tags */}
                <div className="mt-7 flex flex-wrap gap-2">

                  {area.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-gray-500 transition duration-300 group-hover:border-cyan-400/20 group-hover:text-gray-300"
                    >
                      {tag}
                    </span>
                  ))}

                </div>

                {/* Bottom status */}
                <div className="mt-8 flex items-center justify-between border-t border-white/5 pt-5">

                  <span className="font-mono text-[10px] tracking-wider text-gray-600 uppercase">
                    {t.learning}
                  </span>

                  <span className="text-gray-600 transition duration-300 group-hover:translate-x-1 group-hover:text-cyan-400">
                    →
                  </span>

                </div>

              </div>
            </SpotlightCard>
          ))}

        </div>

      </ScrollReveal>
    </section>
  )
}

export default CybersecurityFocus
