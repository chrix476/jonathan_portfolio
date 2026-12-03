import { useRef, useState } from 'react'
import { useLanguage } from '../LanguageContext.jsx'

function Hero() {
  const { language } = useLanguage()
  const [input, setInput] = useState('')
  const [entries, setEntries] = useState([])
  const [showBoot, setShowBoot] = useState(true)
  const inputRef = useRef(null)
  const outputRef = useRef(null)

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
      downloadCv: 'Download CV',
      focus: ['Cybersecurity', 'Ethical Hacking', 'Web Security', 'Web Development'],
      status: '● Always learning',
      terminalHint: 'Type "help" or click a command',
      placeholder: 'help',
      commands: {
        help: [
          'Available commands:',
          '  whoami   — identity & academic track',
          '  skills   — security & dev stack',
          '  projects — featured builds',
          '  ctf      — security competitions',
          '  contact  — reach out',
          '  clear    — reset terminal',
        ],
        whoami: [
          'AZANDEGBE Jonathan Djidoula (AJD)',
          '2nd Year CS Student — Cybersecurity @ UCAO-UUT',
        ],
        skills: [
          'Security : Kali Linux, TryHackMe, CTFs, Burp Suite, Nmap, Metasploit',
          'Dev      : PHP, Python, C, JavaScript, SQL, React, NestJS',
        ],
        projects: [
          'KLINZO — Urban waste management SaaS (NestJS, Prisma, PostgreSQL/PostGIS)',
          'Source : github.com/Numerum-dev-center/klinzo-api',
        ],
        ctf: [
          '404CTF (Solo · 0bl1v10) — 3rd | EsigCTF 2026 (Akatsuk1) — 10th',
          'Pioneers25CTF 2025 (Solo · Obl1v10) — 11th | NCTF 2026 (VOIDSH3LL) — 23rd',
          'ECOWAS CTF 2026 (Dark_Hnters) — 26th | Profile : root-me.org/chrix_476',
        ],
        contact: ['Email  : jodjiaz08@gmail.com', 'GitHub : github.com/chrix476'],
      },
      notFound: (cmd) => `command not found: ${cmd}. Try "help".`,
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
      downloadCv: 'Télécharger mon CV',
      focus: ['Cybersécurité', 'Hacking éthique', 'Sécurité web', 'Développement web'],
      status: '● Toujours en apprentissage',
      terminalHint: 'Tapez "help" ou cliquez sur une commande',
      placeholder: 'help',
      commands: {
        help: [
          'Commandes disponibles :',
          '  whoami   — identité & parcours',
          '  skills   — stack sécu & dev',
          '  projects — projets réalisés',
          '  ctf      — challenges de sécurité',
          '  contact  — me contacter',
          '  clear    — vider le terminal',
        ],
        whoami: [
          'AZANDEGBE Jonathan Djidoula (AJD)',
          'Licence 2 Informatique — Cybersécurité @ UCAO-UUT',
        ],
        skills: [
          'Sécu : Kali Linux, TryHackMe, CTFs, Burp Suite, Nmap, Metasploit',
          'Dev  : HTML, Java, PHP, Python, C, JavaScript, SQL, React, NestJS',
        ],
        projects: [
          'KLINZO — SaaS gestion des déchets urbains (NestJS, Prisma, PostgreSQL/PostGIS)',
          'Source : github.com/Numerum-dev-center/klinzo-api',
        ],
        ctf: [
          '404CTF (Solo · 0bl1v10) — 3e | EsigCTF 2026 (Akatsuk1) — 10e',
          'Pioneers25CTF 2025 (Solo · Obl1v10) — 11e | NCTF 2026 (VOIDSH3LL) — 23e',
          'ECOWAS CTF 2026 (Dark_Hnters) — 26e | Profil : root-me.org/chrix_476',
        ],
        contact: ['Email  : jodjiaz08@gmail.com', 'GitHub : github.com/chrix476'],
      },
      notFound: (cmd) => `commande introuvable : ${cmd}. Tapez "help".`,
    },
  }

  const t = content[language]
  const quickCommands = ['help', 'skills', 'projects', 'ctf', 'clear']

  const runCommand = (rawCommand) => {
    const cmd = rawCommand.trim().toLowerCase()
    if (!cmd) return

    if (cmd === 'clear') {
      setEntries([])
      setShowBoot(false)
      return
    }

    const matched = t.commands[cmd]
    const output = matched || [t.notFound(cmd)]

    setEntries((prev) => [
      ...prev,
      { id: `${Date.now()}-${prev.length}`, cmd, output, isError: !matched },
    ])

    requestAnimationFrame(() => {
      if (outputRef.current) {
        outputRef.current.scrollTop = outputRef.current.scrollHeight
      }
    })
  }

  const handleTerminalSubmit = (event) => {
    event.preventDefault()
    runCommand(input)
    setInput('')
  }

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[calc(100vh-5rem)] items-center overflow-hidden pt-20"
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

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-20">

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

            <a
              href="/CV_Jonathan_Azandegbe.pdf"
              download="CV_Jonathan_Azandegbe.pdf"
              className="group inline-flex items-center gap-2 rounded-lg border border-cyan-400/25 bg-cyan-400/[0.04] px-5 py-3 font-mono text-sm font-medium text-cyan-300 transition duration-300 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-200"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
              >
                <path d="M12 3v12" />
                <path d="m7 11 5 5 5-5" />
                <path d="M5 20h14" />
              </svg>
              {t.downloadCv}
            </a>

          </div>
        </div>

        {/* RIGHT — Interactive Terminal */}
        <div className="w-full">

          <div className="relative mx-auto max-w-lg">

            {/* Terminal */}
            <div
              onClick={() => inputRef.current?.focus()}
              className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B0F14]/90 shadow-2xl backdrop-blur-xl transition duration-500 hover:-translate-y-1 hover:border-cyan-400/25"
            >

              {/* Terminal header */}
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-400/80" />
                  <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
                  <span className="h-3 w-3 rounded-full bg-green-400/80" />

                  <span className="ml-3 font-mono text-xs text-gray-500">
                    security@jonathan:~
                  </span>
                </div>

                <span className="hidden font-mono text-[10px] text-gray-600 sm:inline">
                  interactive
                </span>
              </div>

              {/* Terminal content */}
              <div
                ref={outputRef}
                className="max-h-[340px] space-y-4 overflow-y-auto p-6 font-mono text-xs sm:text-sm"
              >
                {showBoot && (
                  <>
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
                  </>
                )}

                {entries.map((entry) => (
                  <div key={entry.id}>
                    <p className="text-gray-500">$ {entry.cmd}</p>
                    <div
                      className={`mt-1 space-y-0.5 whitespace-pre-wrap ${
                        entry.isError ? 'text-red-400' : 'text-gray-300'
                      }`}
                    >
                      {entry.output.map((line, idx) => (
                        <p key={idx}>{line}</p>
                      ))}
                    </div>
                  </div>
                ))}

                {/* Interactive prompt */}
                <form onSubmit={handleTerminalSubmit} className="flex items-center gap-2 pt-1">
                  <span className="text-cyan-400">$</span>
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    placeholder={t.placeholder}
                    aria-label={t.terminalHint}
                    spellCheck="false"
                    autoComplete="off"
                    className="w-full bg-transparent font-mono text-xs text-white placeholder-gray-600 outline-none sm:text-sm"
                  />
                </form>
              </div>

              {/* Quick command chips */}
              <div className="flex flex-wrap items-center gap-2 border-t border-white/5 bg-[#05070A]/60 px-5 py-3">
                <span className="mr-1 font-mono text-[10px] text-gray-600">
                  {t.terminalHint}:
                </span>
                {quickCommands.map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation()
                      runCommand(cmd)
                    }}
                    className="cursor-pointer rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-gray-400 transition hover:border-cyan-400/40 hover:text-cyan-400"
                  >
                    {cmd}
                  </button>
                ))}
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
