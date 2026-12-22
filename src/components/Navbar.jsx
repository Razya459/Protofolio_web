import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 640) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled ? 'bg-[#ECEAE4]/95 backdrop-blur-sm border-b border-[#CBC7BE]' : 'bg-[#ECEAE4]'
      }`}
    >
      <div className="max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-16 h-[5rem] flex items-center justify-between">
        {/* Two small overlapping slate-and-charcoal circular dots */}
        <a
          href="#hero"
          aria-label={`${portfolioData.name} — Back to top`}
          className="inline-flex items-center group"
        >
          <span className="w-5 h-5 rounded-full bg-[#3D5E6B] block transition-transform duration-200 group-hover:-translate-x-0.5" />
          <span className="w-5 h-5 rounded-full bg-[#1E2022] -ml-1.5 block transition-transform duration-200 group-hover:translate-x-0.5" />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden sm:flex items-center gap-8 md:gap-11" aria-label="Main navigation">
          {portfolioData.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[15px] font-semibold text-[#5A5D60] hover:text-[#1E2022] transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2px] after:bg-[#3D5E6B] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="sm:hidden w-10 h-10 rounded-full border-[1.5px] border-[#1E2022] flex items-center justify-center text-[#1E2022] bg-[#F6F5F1]/80 hover:bg-[#3D5E6B] hover:border-[#3D5E6B] hover:text-[#F6F5F1] transition-colors"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="sm:hidden border-t border-[#CBC7BE] bg-[#ECEAE4] px-5 py-5"
        >
          <ul className="flex flex-col divide-y divide-[#D6D3CB]">
            {portfolioData.navLinks.map((link, idx) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between py-3.5 text-lg font-extrabold text-[#1E2022] hover:text-[#3D5E6B] transition-colors"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  <span>{link.label}</span>
                  <span className="text-xs font-semibold text-[#5A5D60] tracking-widest">
                    0{idx + 2}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
