import { useState, useEffect } from 'react';

const navLinks = ['Home', 'Work', 'Resume'];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('Home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);

      const sections = ['hero', 'work', 'experience'];
      const sectionNames = ['Home', 'Work', 'Resume'];

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200) {
            setActiveSection(sectionNames[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (link: string) => {
    const sectionMap: Record<string, string> = {
      Home: 'hero',
      Work: 'work',
      Resume: 'experience',
    };
    const el = document.getElementById(sectionMap[link]);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4">
      <div className={`nav-pill ${scrolled ? 'scrolled' : ''}`}>
        {/* ─── Logo: gradient ring + inner circle with "GT" ─── */}
        <button
          onClick={() => handleNavClick('Home')}
          className="logo-btn relative w-9 h-9 rounded-full flex items-center justify-center shrink-0 cursor-pointer transition-transform duration-300 hover:scale-110"
        >
          {/* Gradient border ring */}
          <span className="logo-ring absolute inset-0 rounded-full transition-all duration-500" />
          {/* Inner circle */}
          <span className="absolute inset-[2px] rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--color-bg)' }}>
            <span className="font-display italic text-[13px] leading-none" style={{ color: 'var(--color-foreground)' }}>
              GT
            </span>
          </span>
        </button>

        {/* ─── Divider ─── */}
        <span className="hidden sm:block nav-divider" />

        {/* ─── Nav Links ─── */}
        <div className="flex items-center">
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => handleNavClick(link)}
              className={`nav-link ${activeSection === link ? 'active' : ''}`}
            >
              {link}
            </button>
          ))}
        </div>

        {/* ─── Divider ─── */}
        <span className="hidden sm:block nav-divider" />

        {/* ─── "Say hi" Button ─── */}
        <button
          onClick={() => {
            const el = document.getElementById('contact');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          className="say-hi-btn"
        >
          {/* Gradient border on hover — absolute behind */}
          <span className="gradient-bg" />
          {/* Inner pill */}
          <span className="say-hi-inner">
            <span className="label">Say hi</span>
            <span className="arrow">↗</span>
          </span>
        </button>
      </div>
    </nav>
  );
}
