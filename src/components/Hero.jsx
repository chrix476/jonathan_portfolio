import { useLanguage } from '../LanguageContext.jsx'

function Hero() {
  const { language } = useLanguage()

  const content = {
    en: {
      section: '01 / Introduction',
      identity: 'Cybersecurity Student',
      role: ['Cybersecurity Student', 'Ethical Hacking Enthusiast', 'Developer'],
      statements: [
        'Curious about how systems work.',
        'Obsessed with how they break.',
        'Focused on how to secure them.',
      ],
      signature: ['I learn.', ' I build.', ' I break.', ' I secure.'],
      explore: 'Explore my work',
      connect: "Let's connect",
      focus: ['Cybersecurity', 'Ethical Hacking', 'Web Security', 'Web Development'],
      status: '● Always learning',
    },

    fr: {
      section: '01 / Introduction',
      identity: 'Étudiant en cybersécurité',
      role: ['Étudiant en cybersécurité', 'Passionné de hacking éthique', 'Développeur'],
      statements: [
        'Curieux de comprendre comment les systèmes fonctionnent.',
        'Passionné par la découverte de leurs failles.',
        'Concentré sur la manière de les sécuriser.',
      ],
      signature: ['J’apprends.', ' Je construis.', ' Je casse.', ' Je sécurise.'],
      explore: 'Découvrir mes projets',
      connect: 'Me contacter',
      focus: ['Cybersécurité', 'Hacking éthique', 'Sécurité web', 'Développement web'],
      status: '● Toujours en apprentissage',
    },
  }

  const t = content[language]

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-[#05070A]">
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0, 212, 255, 0.15) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 212, 255, 0.15) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      {/* Glows */}
      <div className="absolute left-1/4 top-1/4 -z-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 -z-10 h-72 w-72 rounded-full bg-purple-600/10 blur-[120px]" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-2 lg:px-8">

        {/* LEFT */}
        <div className="animate-[fadeIn_0.8s_ease-out]">

          {/* Section label */}
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-cyan-400" />

            <p className="font-mono text-xs tracking-[0.25em] text-cyan-400 uppercase">
              {t.section}
            </p>
          </div>

          {/* Small identity */}
          <p className="mb-5 font-mono text-sm tracking-widest text-gray-500 uppercase">
            {t.identity}
          </p>

          {/* Name */}
          <h1 className="text-5xl font-bold leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
            AZANDEGBE
            <span className="mt-3 block text-gray-400">
              Jonathan Djidoula
            </span>
          </h1>

          {/* Role */}
          <p className="mt-7 text-base font-medium leading-relaxed text-gray-300 sm:text-lg">
            {t.role[0]}
            <span className="mx-2 text-cyan-400">·</span>
            {t.role[1]}
            <span className="mx-2 text-cyan-400">·</span>
            {t.role[2]}
          </p>

          {/* Main statement */}
          <div className="mt-8 max-w-2xl border-l border-cyan-400/30 pl-5 text-lg leading-relaxed text-gray-400 sm:text-xl">
            {t.statements.map((statement, index) => (
              <p key={index}>{statement}</p>
            ))}
          </div>

          {/* Signature */}
          <p className="mt-8 text-xl font-semibold text-white sm:text-2xl">
            {t.signature[0]}
            <span className="text-cyan-400">{t.signature[1]}</span>
            <span className="text-gray-400">{t.signature[2]}</span>
            <span className="text-purple-400">{t.signature[3]}</span>
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap gap-4">

            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-black transition duration-300 hover:-translate-y-0.5 hover:bg-cyan-300 hover:shadow-[0_0_30px_rgba(0,212,255,0.25)]"
            >
              {t.explore}
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>

            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-lg border border-white/15 px-6 py-3 font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-white/5"
            >
              {t.connect}
              <span className="text-gray-500 transition group-hover:text-cyan-400">
                ↗
              </span>
            </a>

          </div>
        </div>

        {/* RIGHT */}
        <div className="hidden lg:block">

          <div className="relative mx-auto max-w-md">

            {/* Terminal */}
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B0F14]/90 shadow-2xl backdrop-blur-xl transition duration-500 hover:-translate-y-1 hover:border-cyan-400/20">

              {/* Terminal header */}
              <div className="flex items-center gap-2 border-b border-white/10 px-5 py-4">

                <span className="h-3 w-3 rounded-full bg-red-400/80" />
                <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
                <span className="h-3 w-3 rounded-full bg-green-400/80" />

                <span className="ml-3 font-mono text-xs text-gray-500">
                  security@jonathan:~
                </span>

              </div>

              {/* Terminal content */}
              <div className="space-y-5 p-6 font-mono text-sm">

                <div>
                  <p className="text-gray-500">$ whoami</p>
                  <p className="mt-1 text-cyan-400">
                    AZANDEGBE Jonathan Djidoula
                  </p>
                </div>

                <div>
                  <p className="text-gray-500">$ focus</p>

                  <div className="mt-1 space-y-0.5 text-gray-300">
                    {t.focus.map((item, index) => (
                      <p key={index}>{item}</p>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-gray-500">$ tools</p>

                  <p className="mt-1 text-gray-300">
                    Kali Linux · Burp Suite · Nmap · Steganography
                  </p>
                </div>

                <div>
                  <p className="text-gray-500">$ status</p>

                  <p className="mt-1 text-green-400">
                    {t.status}
                  </p>
                </div>

                {/* Cursor */}
                <div className="pt-2">
                  <span className="text-cyan-400">$</span>

                  <span className="ml-2 inline-block h-4 w-2 animate-pulse bg-cyan-400 align-middle" />
                </div>

              </div>
            </div>

            {/* Decorative circles */}
            <div className="absolute -bottom-6 -left-6 -z-10 h-32 w-32 rounded-full border border-cyan-400/10" />

            <div className="absolute -right-8 -top-8 -z-10 h-40 w-40 rounded-full border border-purple-500/10" />

          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero
