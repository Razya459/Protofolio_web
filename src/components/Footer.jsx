import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { sanitizeHref } from '../utils/videoUtils';
import BackgroundDecor from './BackgroundDecor';
import { AmberDot, QuoteMark } from './Decorations';

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative overflow-x-clip border-t border-rule py-16 md:py-24"
    >
      <BackgroundDecor variant="footer" />

      {/* Faint rounded square outline */}
      <div
        data-anim="decor-shape"
        className="hidden md:block absolute -right-10 top-10 w-44 h-44 rounded-[28px] border-[1.5px] border-charcoal/20 pointer-events-none z-0"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-16 flex flex-col items-center text-center gap-8">
        <h2
          data-anim="footer-reveal"
          className="inline-flex items-start font-black uppercase text-charcoal tracking-[-0.02em] leading-[1.02] text-[2.2rem] sm:text-[3.5rem] md:text-[4.5rem] xl:text-[5.2rem]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <QuoteMark className="text-[0.55em] mr-2 mt-1" />
          <span data-scroll-heading className="inline-block">
            LET&apos;S COLLABORATE
            <AmberDot />
          </span>
        </h2>

        <a
          data-anim="footer-reveal"
          data-scroll-cta="true"
          href={`mailto:${portfolioData.contact.email}`}
          className="inline-flex items-center justify-center px-12 py-4 rounded-full bg-accent text-viewport text-base sm:text-lg font-bold transition-colors hover:bg-accent-hover"
        >
          Get in Touch
        </a>

        <nav
          data-anim="footer-reveal"
          aria-label="Social links"
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 mt-2"
        >
          {portfolioData.socials.map((social, idx) => {
            const href = sanitizeHref(social.href);
            return (
              <React.Fragment key={social.label}>
                {idx > 0 && (
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                )}
                <a
                  href={href || '#contact'}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="text-sm font-bold text-charcoal hover:underline decoration-accent decoration-2 underline-offset-4 transition-colors"
                >
                  {social.label}
                </a>
              </React.Fragment>
            );
          })}
        </nav>

        <p className="text-xs text-slate mt-3">
          &copy; 2026 {portfolioData.fullName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
