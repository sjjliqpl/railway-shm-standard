import { useState, useEffect } from 'react'

const navItems = [
  { id: 'overview', label: '标准概述' },
  { id: 'principles', label: '基本原则' },
  { id: 'monitoring', label: '监测内容' },
  { id: 'technical', label: '技术要求' },
  { id: 'implementation', label: '实施运维' },
]

export default function NavBar() {
  const [activeSection, setActiveSection] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60)
      const sections = navItems.map(item => document.getElementById(item.id))
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i] && sections[i].getBoundingClientRect().top <= 80) {
          setActiveSection(navItems[i].id)
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setMenuOpen(false)
  }

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <span className="navbar__badge">TB/T</span>
        <span className="navbar__title">10184-2021</span>
      </div>
      <button className="navbar__toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="菜单">
        <span></span><span></span><span></span>
      </button>
      <ul className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
        {navItems.map(item => (
          <li key={item.id}>
            <button
              className={`navbar__link ${activeSection === item.id ? 'navbar__link--active' : ''}`}
              onClick={() => scrollTo(item.id)}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
