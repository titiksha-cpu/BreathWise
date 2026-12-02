import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onCheckAirQualityClick: () => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'air-quality', label: 'Air Quality' },
  { id: 'health-guide', label: 'Health Guide' },
  { id: 'about', label: 'About' },
];

export const Navbar: React.FC<NavbarProps> = ({ onCheckAirQualityClick }) => {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + 120;
      let current = 'home';

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollY) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCtaClick = () => {
    setMobileMenuOpen(false);
    onCheckAirQualityClick();
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0]">
      <nav
        aria-label="Primary Navigation"
        className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4"
      >
        {/* Left: Brand Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="flex items-center gap-3 shrink-0 group rounded-lg focus-visible:outline-none"
        >
          <span className="w-10 h-10 rounded-xl bg-[#EAF7F3] border border-[#159A91]/25 flex items-center justify-center shadow-sm group-hover:bg-[#159A91]/15 transition-colors">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M19.5 4.5C12.5 4.5 6.5 8.5 5.5 16.5C8.5 14 12.5 12.5 16.5 12.5C13.5 14 10 16 7 19.5C13 20 19.5 16 19.5 4.5Z"
                fill="#159A91"
              />
              <path
                d="M4 13.5C6.5 11.5 9.5 10.5 12.5 10.5"
                stroke="#16324F"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
              <path
                d="M3.5 17C5 15.8 7 15 9.5 15"
                stroke="#107C73"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-heading text-lg font-extrabold tracking-tight text-[#16324F]">
              BreatheWise
            </span>
            <span className="text-[11px] font-medium text-[#64748B] tracking-wide">
              Personalized Air Health
            </span>
          </span>
        </a>

        {/* Right: Desktop Links & CTA */}
        <div className="hidden md:flex items-center gap-7">
          <ul className="flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`relative py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-[#159A91] font-semibold'
                        : 'text-[#172B3A] hover:text-[#159A91]'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-[#159A91]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            onClick={handleCtaClick}
            className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-[#16324F] hover:bg-[#24445F] text-white text-sm font-semibold shadow-sm transition-all duration-200 hover:-translate-y-0.5"
          >
            Check Air Quality
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#E2E8F0] text-[#16324F] hover:bg-[#F5F8FA] transition-colors"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden bg-white border-b border-[#E2E8F0] px-4 pb-5 pt-2 shadow-card"
        >
          <ul className="flex flex-col gap-1 mb-4">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`block px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#EAF7F3] text-[#107C73] font-semibold'
                        : 'text-[#172B3A] hover:bg-[#F5F8FA]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            onClick={handleCtaClick}
            className="w-full py-3 px-4 rounded-xl bg-[#16324F] hover:bg-[#24445F] text-white text-sm font-semibold transition-colors"
          >
            Check Air Quality
          </button>
        </div>
      )}
    </header>
  );
};
