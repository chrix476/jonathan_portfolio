import ScrollReveal from './ScrollReveal'
import { useLanguage } from '../LanguageContext.jsx'

function Education() {
  const { language } = useLanguage()

  const content = {
    en: {
      section: '06 / Education',
      title: 'Education',
      intro:
        'My academic background and current path toward a career in cybersecurity.',

      year: '2026 — 2027',
      university: 'Catholic University of West Africa',
      campus: 'University Unity of Togo (UCAO-UUT)',
      yearBadge: '2nd Year',

      degreeLabel: 'Degree',
      degree:
        "Bachelor's Degree in Computer Science — Cybersecurity",

      fieldLabel: 'Field',
      field: 'Computer Science',

      specializationLabel: 'Specialization',
      specialization: 'Cybersecurity',

      status: 'Currently studying',

      previousEducation: 'Previous Education',
      bac: 'Baccalauréat — Série D',
      diploma: 'Secondary School Diploma',
      bacYear: '2025',
    },

    fr: {
      section: '06 / Formation',
      title: 'Formation',
      intro:
        'Mon parcours académique actuel et mon orientation vers une carrière en cybersécurité.',

      year: '2026 — 2027',
      university: "Université Catholique de l'Afrique de l'Ouest",
      campus: 'Unité Universitaire du Togo (UCAO-UUT)',
      yearBadge: '2e année',

      degreeLabel: 'Diplôme',
      degree:
        'Licence en Informatique — Cybersécurité',

      fieldLabel: 'Domaine',
      field: 'Informatique',

      specializationLabel: 'Spécialisation',
      specialization: 'Cybersécurité',

      status: 'Études en cours',

      previousEducation: 'Formation précédente',
      bac: 'Baccalauréat — Série D',
      diploma: 'Diplôme de fin d’études secondaires',
      bacYear: '2025',
    },
  }

  const t = content[language]

  return (
    <section
      id="education"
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

        {/* Education timeline */}
        <div className="relative">

          {/* Timeline line */}
          <div className="absolute left-[7px] top-2 hidden h-[calc(100%-8px)] w-px bg-white/10 sm:block" />

          {/* Current education */}
          <div className="relative flex gap-6 sm:gap-10">

            {/* Timeline point */}
            <div className="relative z-10 mt-2 hidden h-4 w-4 shrink-0 rounded-full border-2 border-cyan-400 bg-[#0B0F14] shadow-[0_0_15px_rgba(0,212,255,0.5)] sm:block" />

            {/* Content */}
            <article className="group w-full rounded-2xl border border-cyan-400/15 bg-[#05070A] p-7 transition duration-300 hover:border-cyan-400/30 hover:shadow-[0_0_45px_rgba(0,212,255,0.05)] sm:p-10">

              {/* Top */}
              <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">

                <div>
                  <p className="font-mono text-sm text-cyan-400">
                    {t.year}
                  </p>

                  <h3 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {t.university}
                  </h3>

                  <p className="mt-2 text-gray-500">
                    {t.campus}
                  </p>
                </div>

                {/* Year badge */}
                <span className="w-fit shrink-0 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-5 py-2.5 font-mono text-sm font-medium text-cyan-400">
                  {t.yearBadge}
                </span>

              </div>

              {/* Degree */}
              <div className="mt-10 border-t border-white/5 pt-8">

                <p className="font-mono text-[10px] tracking-[0.2em] text-gray-600 uppercase">
                  {t.degreeLabel}
                </p>

                <p className="mt-3 text-lg font-medium leading-relaxed text-white sm:text-xl">
                  {t.degree}
                </p>

              </div>

              {/* Details */}
              <div className="mt-8 grid gap-6 sm:grid-cols-2">

                <div className="rounded-xl border border-white/5 bg-white/[0.02] p-5">
                  <p className="font-mono text-[10px] tracking-[0.2em] text-gray-600 uppercase">
                    {t.fieldLabel}
                  </p>

                  <p className="mt-3 font-medium text-gray-300">
                    {t.field}
                  </p>
                </div>

                <div className="rounded-xl border border-white/5 bg-white/[0.02] p-5">
                  <p className="font-mono text-[10px] tracking-[0.2em] text-gray-600 uppercase">
                    {t.specializationLabel}
                  </p>

                  <p className="mt-3 font-medium text-cyan-400">
                    {t.specialization}
                  </p>
                </div>

              </div>

              {/* Status */}
              <div className="mt-8 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(0,212,255,0.7)]" />

                <span className="font-mono text-xs text-gray-600">
                  {t.status}
                </span>
              </div>

            </article>
          </div>

          {/* Previous education */}
          <div className="relative mt-8 flex gap-6 sm:gap-10">

            {/* Timeline point */}
            <div className="relative z-10 mt-2 hidden h-4 w-4 shrink-0 rounded-full border-2 border-purple-400 bg-[#0B0F14] shadow-[0_0_15px_rgba(124,58,237,0.4)] sm:block" />

            {/* Content */}
            <article className="w-full rounded-2xl border border-white/10 bg-[#05070A] p-7 transition duration-300 hover:border-purple-400/25 sm:p-8">

              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">

                <div>
                  <p className="font-mono text-xs tracking-[0.15em] text-purple-400 uppercase">
                    {t.previousEducation}
                  </p>

                  <h3 className="mt-3 text-xl font-semibold text-white sm:text-2xl">
                    {t.bac}
                  </h3>

                  <p className="mt-2 text-gray-500">
                    {t.diploma}
                  </p>
                </div>

                <span className="w-fit rounded-full border border-purple-400/20 bg-purple-400/5 px-4 py-2 font-mono text-sm text-purple-400">
                  {t.bacYear}
                </span>

              </div>

            </article>
          </div>

        </div>

      </ScrollReveal>
    </section>
  )
}

export default Education
