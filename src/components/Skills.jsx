import ScrollReveal from './ScrollReveal'
import { useLanguage } from '../LanguageContext.jsx'

function Skills() {
  const { language } = useLanguage()

  const content = {
    en: {
      section: '04 / Skills',
      title: 'Technical Skills',
      intro:
        'A growing toolkit developed through coursework, hands-on practice, personal projects, and security challenges.',

      primaryField: 'Primary field',
      secondaryField: 'Secondary field',
      cybersecurity: 'Cybersecurity',
      development: 'Development',

      skillCount: 'skills',

      levelLabel: 'Skill level:',
      levels: {
        Advanced: 'Advanced',
        Intermediate: 'Intermediate',
        Beginner: 'Beginner',
      },

      cybersecuritySkills: [
        { name: 'Kali Linux', level: 'Intermediate' },
        { name: 'TryHackMe', level: 'Intermediate' },
        { name: 'CTFs', level: 'Intermediate' },
        { name: 'Linux CLI', level: 'Intermediate' },
        { name: 'Burp Suite', level: 'Beginner' },
        { name: 'Metasploit', level: 'Beginner' },
        { name: 'Nmap', level: 'Beginner' },
        { name: 'Networking', level: 'Beginner' },
        { name: 'Web Security', level: 'Beginner' },
        { name: 'Python Scripting', level: 'Beginner' },
      ],

      developmentSkills: [
        { name: 'HTML / CSS', level: 'Advanced' },
        { name: 'PHP', level: 'Advanced' },
        { name: 'Python', level: 'Intermediate' },
        { name: 'C', level: 'Intermediate' },
        { name: 'JavaScript', level: 'Intermediate' },
        { name: 'SQL', level: 'Intermediate' },
        { name: 'Git / GitHub', level: 'Intermediate' },
        { name: 'React', level: 'Beginner' },
        { name: 'NestJS', level: 'Beginner' },
      ],
    },

    fr: {
      section: '04 / Compétences',
      title: 'Compétences techniques',
      intro:
        'Un ensemble de compétences en développement qui évolue grâce aux cours, à la pratique, aux projets personnels et aux challenges de cybersécurité.',

      primaryField: 'Domaine principal',
      secondaryField: 'Domaine secondaire',
      cybersecurity: 'Cybersécurité',
      development: 'Développement',

      skillCount: 'compétences',

      levelLabel: 'Niveau :',
      levels: {
        Advanced: 'Avancé',
        Intermediate: 'Intermédiaire',
        Beginner: 'Débutant',
      },

      cybersecuritySkills: [
        { name: 'Kali Linux', level: 'Intermediate' },
        { name: 'TryHackMe', level: 'Intermediate' },
        { name: 'CTFs', level: 'Intermediate' },
        { name: 'Linux CLI', level: 'Intermediate' },
        { name: 'Burp Suite', level: 'Beginner' },
        { name: 'Metasploit', level: 'Beginner' },
        { name: 'Nmap', level: 'Beginner' },
        { name: 'Networking', level: 'Beginner' },
        { name: 'Web Security', level: 'Beginner' },
        { name: 'Python Scripting', level: 'Beginner' },
      ],

      developmentSkills: [
        { name: 'HTML / CSS', level: 'Advanced' },
        { name: 'PHP', level: 'Advanced' },
        { name: 'Python', level: 'Intermediate' },
        { name: 'C', level: 'Intermediate' },
        { name: 'JavaScript', level: 'Intermediate' },
        { name: 'SQL', level: 'Intermediate' },
        { name: 'Git / GitHub', level: 'Intermediate' },
        { name: 'React', level: 'Beginner' },
        { name: 'NestJS', level: 'Beginner' },
      ],
    },
  }

  const t = content[language]

  const SkillCard = ({ skill }) => {
    const levelStyle =
      skill.level === 'Advanced'
        ? 'border-cyan-400/20 bg-cyan-400/10 text-cyan-400'
        : skill.level === 'Intermediate'
          ? 'border-purple-400/20 bg-purple-400/10 text-purple-400'
          : 'border-white/10 bg-white/[0.03] text-gray-500'

    return (
      <div className="group flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#10161D] px-4 py-3.5 transition duration-300 hover:-translate-y-0.5 hover:border-cyan-400/30 hover:bg-[#131B23]">

        <div className="flex min-w-0 items-center gap-3">

          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gray-700 transition group-hover:bg-cyan-400 group-hover:shadow-[0_0_8px_rgba(0,212,255,0.7)]" />

          <span className="truncate text-sm font-medium text-gray-200">
            {skill.name}
          </span>

        </div>

        <span
          className={`shrink-0 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider ${levelStyle}`}
        >
          {t.levels[skill.level]}
        </span>

      </div>
    )
  }

  return (
    <section
      id="skills"
      className="relative border-t border-white/5 bg-[#0B0F14] py-24 sm:py-32"
    >
      <ScrollReveal className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Header */}
        <div className="mb-16 max-w-3xl">

          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-cyan-400" />

            <p className="font-mono text-xs tracking-[0.25em] text-cyan-400 uppercase">
              {t.section}
            </p>
          </div>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            {t.title}
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-gray-400">
            {t.intro}
          </p>

        </div>

        {/* Skills columns */}
        <div className="grid gap-6 lg:grid-cols-2">

          {/* Cybersecurity */}
          <div className="relative overflow-hidden rounded-2xl border border-cyan-400/20 bg-[#05070A] p-7">

            {/* Accent */}
            <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-cyan-400/5 blur-3xl" />

            <div className="relative">

              {/* Header */}
              <div className="mb-8 flex items-start justify-between">

                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-cyan-400 uppercase">
                    {t.primaryField}
                  </p>

                  <h3 className="mt-2 text-2xl font-semibold text-white">
                    {t.cybersecurity}
                  </h3>
                </div>

                <span className="rounded-full border border-cyan-400/10 bg-cyan-400/[0.03] px-3 py-1.5 font-mono text-[10px] text-cyan-400">
                  {t.cybersecuritySkills.length} {t.skillCount}
                </span>

              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {t.cybersecuritySkills.map((skill) => (
                  <SkillCard key={skill.name} skill={skill} />
                ))}
              </div>

            </div>
          </div>

          {/* Development */}
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#05070A] p-7">

            {/* Accent */}
            <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-purple-500/5 blur-3xl" />

            <div className="relative">

              {/* Header */}
              <div className="mb-8 flex items-start justify-between">

                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-purple-400 uppercase">
                    {t.secondaryField}
                  </p>

                  <h3 className="mt-2 text-2xl font-semibold text-white">
                    {t.development}
                  </h3>
                </div>

                <span className="rounded-full border border-purple-400/10 bg-purple-400/[0.03] px-3 py-1.5 font-mono text-[10px] text-purple-400">
                  {t.developmentSkills.length} {t.skillCount}
                </span>

              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {t.developmentSkills.map((skill) => (
                  <SkillCard key={skill.name} skill={skill} />
                ))}
              </div>

            </div>
          </div>

        </div>

        {/* Level legend */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-5 text-xs text-gray-600">

          <span className="font-mono uppercase tracking-wider">
            {t.levelLabel}
          </span>

          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
            {t.levels.Advanced}
          </span>

          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
            {t.levels.Intermediate}
          </span>

          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-gray-600" />
            {t.levels.Beginner}
          </span>

        </div>

      </ScrollReveal>
    </section>
  )
}

export default Skills
