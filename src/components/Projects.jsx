import ScrollReveal from './ScrollReveal'
import { useLanguage } from '../LanguageContext.jsx'

function Projects() {
  const { language } = useLanguage()

  const content = {
    en: {
      section: '05 / Projects',
      title: 'Projects & CTFs',
      intro:
        'Practical work, personal projects, and security challenges that help me turn knowledge into hands-on experience.',

      status: 'In Development',
      subtitle: 'Urban Waste Collection Management Platform',
      description:
        'A SaaS platform designed to manage urban waste collection. I contributed to the backend development, working with APIs, database management, and geospatial data.',

      roleLabel: 'My Role',
      role: 'Backend Developer',

      focusLabel: 'Focus',
      focus: 'API & Data',

      technologiesLabel: 'Technologies',
      github: 'View source on GitHub',

      backend: 'Backend / API',

      securityChallenges: 'Security Challenges',
      ctfExperience: 'CTF Experience',
      challenges: '03 challenges',
      ctfType: 'Capture The Flag',
    },

    fr: {
      section: '05 / Projets',
      title: 'Projets & CTFs',
      intro:
        'Travaux pratiques, projets personnels et challenges de sécurité qui me permettent de transformer mes connaissances en expérience concrète.',

      status: 'En développement',
      subtitle: 'Plateforme de gestion de la collecte des déchets urbains',
      description:
        'Une plateforme SaaS conçue pour gérer la collecte des déchets en milieu urbain. J’ai contribué au développement du backend, en travaillant sur les API, la gestion des données et les données géospatiales.',

      roleLabel: 'Mon rôle',
      role: 'Développeur Backend',

      focusLabel: 'Domaine',
      focus: 'API & Données',

      technologiesLabel: 'Technologies',
      github: 'Voir le code source sur GitHub',

      backend: 'Backend / API',

      securityChallenges: 'Challenges de sécurité',
      ctfExperience: 'Expérience CTF',
      challenges: '03 challenges',
      ctfType: 'Capture The Flag',
    },
  }

  const t = content[language]

  const technologies = [
    'NestJS',
    'Prisma',
    'PostgreSQL',
    'PostGIS',
    'REST API',
  ]

  const ctfs = [
    {
      name: 'ECOWAS CTF',
      type: t.ctfType,
    },
    {
      name: '404CTF',
      type: t.ctfType,
    },
    {
      name: 'Pioneers25CTF',
      type: t.ctfType,
    },
  ]

  return (
    <section
      id="projects"
      className="relative border-t border-white/5 bg-[#05070A] py-24 sm:py-32"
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

        {/* Featured project */}
        <article className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0B0F14] transition duration-500 hover:border-cyan-400/30 hover:shadow-[0_0_50px_rgba(0,212,255,0.06)]">

          <div className="grid lg:grid-cols-[1.3fr_0.7fr]">

            {/* Project content */}
            <div className="p-7 sm:p-10">

              {/* Badges */}
              <div className="flex flex-wrap items-center gap-3">

                <span className="rounded-full border border-cyan-400/20 bg-cyan-400/5 px-3 py-1 font-mono text-xs text-cyan-400">
                  SaaS
                </span>

                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-gray-500">
                  {t.status}
                </span>

              </div>

              {/* Title */}
              <h3 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                KLINZO
              </h3>

              <p className="mt-2 font-mono text-xs tracking-wide text-cyan-400/60">
                {t.subtitle}
              </p>

              {/* Description */}
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-gray-400 sm:text-lg">
                {t.description}
              </p>

              {/* Project details */}
              <div className="mt-10 grid gap-8 sm:grid-cols-2">

                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-gray-600 uppercase">
                    {t.roleLabel}
                  </p>

                  <p className="mt-2 font-medium text-white">
                    {t.role}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-gray-600 uppercase">
                    {t.focusLabel}
                  </p>

                  <p className="mt-2 font-medium text-white">
                    {t.focus}
                  </p>
                </div>

              </div>

              {/* Technologies */}
              <div className="mt-8">

                <p className="font-mono text-[10px] tracking-[0.2em] text-gray-600 uppercase">
                  {t.technologiesLabel}
                </p>

                <div className="mt-3 flex flex-wrap gap-2">

                  {technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-white/[0.02] px-3 py-1.5 font-mono text-xs text-gray-400 transition duration-300 group-hover:border-cyan-400/15 group-hover:text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}

                </div>

              </div>

              {/* GitHub */}
              <div className="mt-9">

                <a
                  href="https://github.com/Numerum-dev-center/klinzo-api"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link inline-flex items-center gap-2 rounded-lg border border-cyan-400/20 bg-cyan-400/[0.03] px-4 py-2.5 font-mono text-xs text-cyan-400 transition duration-300 hover:border-cyan-400/40 hover:bg-cyan-400/[0.07]"
                >
                  {t.github}

                  <span className="transition-transform duration-300 group-hover/link:translate-x-1">
                    ↗
                  </span>
                </a>

              </div>

            </div>

            {/* Visual */}
            <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden border-t border-white/10 bg-[#05070A] lg:border-l lg:border-t-0">

              {/* Grid */}
              <div className="absolute inset-0 opacity-20">
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: `
                      linear-gradient(rgba(0, 212, 255, 0.12) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(0, 212, 255, 0.12) 1px, transparent 1px)
                    `,
                    backgroundSize: '40px 40px',
                  }}
                />
              </div>

              {/* Glow */}
              <div className="absolute h-48 w-48 rounded-full bg-cyan-400/5 blur-3xl transition duration-500 group-hover:bg-cyan-400/10" />

              {/* Project mark */}
              <div className="relative text-center">

                <div className="font-mono text-7xl font-bold tracking-tighter text-cyan-400/80 transition duration-500 group-hover:text-cyan-400">
                  K
                </div>

                <div className="mx-auto mt-4 h-px w-12 bg-cyan-400/30" />

                <p className="mt-4 font-mono text-[10px] tracking-[0.3em] text-gray-600 uppercase">
                  {t.backend}
                </p>

              </div>

            </div>

          </div>
        </article>

        {/* CTF section */}
        <div className="mt-20">

          {/* CTF header */}
          <div className="mb-10">

            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-6 bg-purple-400" />

              <p className="font-mono text-xs tracking-[0.2em] text-purple-400 uppercase">
                {t.securityChallenges}
              </p>
            </div>

            <div className="flex flex-wrap items-end justify-between gap-4">

              <h3 className="text-3xl font-bold text-white">
                {t.ctfExperience}
              </h3>

              <span className="font-mono text-xs text-gray-600">
                {t.challenges}
              </span>

            </div>

          </div>

          {/* CTF cards */}
          <div className="grid gap-4 md:grid-cols-3">

            {ctfs.map((ctf, index) => (
              <div
                key={ctf.name}
                className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#0B0F14] p-6 transition duration-300 hover:-translate-y-1 hover:border-purple-400/30"
              >

                {/* Number */}
                <div className="flex items-center justify-between">

                  <span className="font-mono text-xs text-purple-400">
                    0{index + 1}
                  </span>

                  <span className="text-gray-600 transition duration-300 group-hover:translate-x-1 group-hover:text-purple-400">
                    ↗
                  </span>

                </div>

                {/* Name */}
                <h4 className="mt-7 text-xl font-semibold text-white transition group-hover:text-purple-50">
                  {ctf.name}
                </h4>

                <p className="mt-2 text-sm text-gray-500">
                  {ctf.type}
                </p>

                {/* Bottom line */}
                <div className="mt-6 h-px w-8 bg-white/10 transition-all duration-300 group-hover:w-16 group-hover:bg-purple-400/40" />

              </div>
            ))}

          </div>

        </div>

      </ScrollReveal>
    </section>
  )
}

export default Projects
