import { useEffect, useState } from 'react'
import { useLanguage } from '../LanguageContext.jsx'

function Navbar() {
  const { language, setLanguage } = useLanguage()

  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  const content = {
    en: {
      nav: [
        { label: 'About', id: 'about' },
        { label: 'Skills', id: 'skills' },
        { label: 'Projects', id: 'projects' },
        { label: 'Education', id: 'education' },
        { label: 'Contacts', id: 'contact' },
      ],
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },

    fr: {
      nav: [
        { label: 'À propos', id: 'about' },
        { label: 'Compétences', id: 'skills' },
        { label: 'Projets', id: 'projects' },
        { label: 'Formation', id: 'education' },
        { label: 'Contacts', id: 'contact' },
      ],
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
    },
  }

  const t = content[language]
  const navItems = t.nav

  const closeMenu = () => {
    setMenuOpen(false)
  }

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]')

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id)
        }
      },
      {
        rootMargin: '-20% 0px -65% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  return (
    <nav className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#05070A]/80 backdrop-blur-xl">

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">

        {/* Logo */}
        <a
          href="#home"
          onClick={closeMenu}
          className="text-xl font-bold tracking-wider text-white transition hover:text-cyan-400"
        >
          AJD<span className="text-cyan-400">.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 md:flex">

          {navItems.map((item) => {
            const isActive = activeSection === item.id

            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative py-2 text-sm transition duration-300 ${
                  isActive
                    ? 'text-cyan-400'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {item.label}

                {/* Active indicator */}
                <span
                  className={`absolute bottom-0 left-1/2 h-px -translate-x-1/2 bg-cyan-400 transition-all duration-300 ${
                    isActive
                      ? 'w-full opacity-100'
                      : 'w-0 opacity-0'
                  }`}
                />
              </a>
            )
          })}

        </div>

        {/* Language + Mobile button */}
        <div className="flex items-center gap-5">

          {/* Language */}
          <div className="flex items-center gap-2 text-xs sm:text-sm">

            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`transition duration-300 ${
                language === 'en'
                  ? 'font-medium text-cyan-400'
                  : 'text-gray-500 hover:text-white'
              }`}
            >
              EN
            </button>

            <span className="text-gray-600">|</span>

            <button
              type="button"
              onClick={() => setLanguage('fr')}
              aria-pressed={language === 'fr'}
              className={`transition duration-300 ${
                language === 'fr'
                  ? 'font-medium text-cyan-400'
                  : 'text-gray-500 hover:text-white'
              }`}
            >
              FR
            </button>

          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-gray-300 transition hover:text-cyan-400 md:hidden"
            aria-label={menuOpen ? t.closeMenu : t.openMenu}
            aria-expanded={menuOpen}
          >
            {menuOpen ? '✕' : '☰'}
          </button>

        </div>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-white/10 bg-[#05070A]/95 px-6 py-6 backdrop-blur-xl md:hidden">

          <div className="flex flex-col gap-2">

            {navItems.map((item) => {
              const isActive = activeSection === item.id

              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={closeMenu}
                  className={`rounded-lg px-3 py-3 text-sm transition duration-300 ${
                    isActive
                      ? 'bg-cyan-400/[0.05] text-cyan-400'
                      : 'text-gray-400 hover:bg-white/[0.03] hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              )
            })}

          </div>

        </div>
      )}

    </nav>
  )
}

export default Navbar
