import React from 'react';
import { AtSign, Globe, Mail, Phone } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { sanitizeHref } from '../utils/videoUtils';
import BackgroundDecor from './BackgroundDecor';
import {
  AmberDot,
  DoodleCamera,
  HollowWatermark,
  PortraitPlaceholder,
  QrPlaceholder,
  QuoteMark,
  SectionDivider,
} from './Decorations';

function ResumeHeading({ children }) {
  return (
    <h3
      className="relative inline-block text-lg font-extrabold text-charcoal mb-4"
      style={{ fontFamily: 'var(--font-display)' }}
    >
      <span className="relative z-10">{children}</span>
      <span
        className="absolute left-0 right-0 bottom-0.5 h-2 bg-accent/55 -z-0 rounded-full"
        aria-hidden="true"
      />
    </h3>
  );
}

export default function About() {
  const { contact } = portfolioData;

  const contactItems = [
    { icon: Mail, label: contact.email, href: `mailto:${contact.email}` },
    { icon: Phone, label: contact.whatsapp, href: sanitizeHref(contact.whatsappHref) },
    { icon: AtSign, label: contact.instagram, href: sanitizeHref(contact.instagramHref) },
    { icon: Globe, label: contact.portfolioLabel, href: sanitizeHref(contact.portfolioHref) },
  ];

  return (
    <section
      id="about"
      className="relative overflow-x-clip py-20 md:py-28"
      aria-labelledby="about-heading"
    >
      <BackgroundDecor variant="about" />

      {/* Faint rounded square outline */}
      <div
        data-anim="decor-shape"
        className="hidden lg:block absolute right-[-3rem] top-24 w-56 h-56 rounded-[36px] border-[1.5px] border-charcoal/20 pointer-events-none z-0"
        aria-hidden="true"
      />

      {/* Giant hollow outlined watermark 02 */}
      <HollowWatermark
        number="02"
        className="bottom-[-0.18em] left-2 md:left-10 text-[10rem] sm:text-[15rem] md:text-[19rem] xl:text-[22rem]"
      />

      <div className="relative z-10 w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-16">
        <SectionDivider label="About" nextHref="#services" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 xl:gap-20 items-start">
          {/* Left Column: Portrait + Let's Work Together */}
          <div data-scroll-col className="lg:col-span-5 flex flex-col gap-9">
            {/* Portrait with soft neutral backdrop & flat amber detail */}
            <div
              data-anim="about-portrait"
              className="relative bg-surface border border-rule rounded-[28px] p-5 sm:p-7 overflow-hidden"
            >
              <span
                className="w-20 h-20 rounded-full bg-accent/45 absolute -top-6 -left-6"
                aria-hidden="true"
              />
              <span
                className="w-16 h-1.5 rounded-full bg-accent absolute top-4 right-6"
                aria-hidden="true"
              />
              <div className="relative z-10 aspect-[3/3.75] w-[86%] mx-auto rounded-[22px] overflow-hidden bg-surface-subtle border border-rule/60">
                <PortraitPlaceholder
                  src={portfolioData.portraitImage}
                  alt={`About portrait of ${portfolioData.fullName}`}
                />
              </div>
            </div>

            {/* Let's Work Together + QR + Contact Rows */}
            <div data-anim="about-contact">
              <h3
                className="text-lg font-extrabold text-charcoal mb-4"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Let&apos;s Work Together:
              </h3>
              <div className="flex flex-wrap items-center gap-5">
                <QrPlaceholder />

                <ul className="flex flex-col gap-2.5 text-sm text-slate">
                  {contactItems.map(({ icon: Icon, label, href }) => (
                    <li key={label} className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-full border-[1.5px] border-charcoal flex items-center justify-center text-charcoal shrink-0">
                        <Icon className="w-3.5 h-3.5" strokeWidth={1.9} />
                      </span>
                      {href ? (
                        <a
                          href={href}
                          target={href.startsWith('http') ? '_blank' : undefined}
                          rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="font-medium hover:text-charcoal hover:underline decoration-accent decoration-2 underline-offset-2 break-all transition-colors"
                        >
                          {label}
                        </a>
                      ) : (
                        <span className="font-medium">{label}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: HELLO. + Bio + Education + Software Skills + Working Experience */}
          <div data-scroll-col className="lg:col-span-7 flex flex-col gap-9">
            <div data-anim="about-reveal">
              <div className="flex items-center justify-between gap-4 mb-5">
                <h2
                  id="about-heading"
                  className="inline-flex items-start font-black text-charcoal tracking-[-0.025em] leading-[0.95] text-[3.1rem] sm:text-[4.2rem] md:text-[5rem] xl:text-[5.5rem]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  <QuoteMark className="text-[0.65em] mr-2 mt-1" />
                  <span data-scroll-heading className="inline-block">
                    HELLO
                    <AmberDot />
                  </span>
                </h2>
                <span data-anim="idle-doodle" className="inline-flex shrink-0">
                  <DoodleCamera className="opacity-80 scale-110" />
                </span>
              </div>

              <div data-anim="bio-copy" className="space-y-4 text-slate text-base lg:text-[1.06rem] leading-relaxed max-w-2xl">
                {portfolioData.aboutParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            {/* Education & Software Skills */}
            <div data-anim="about-reveal" className="grid grid-cols-1 sm:grid-cols-12 gap-8">
              <div className="sm:col-span-7">
                <ResumeHeading>Education</ResumeHeading>
                <ul className="space-y-4">
                  {portfolioData.education.map((edu, idx) => (
                    <li key={idx} data-anim="resume-row" className="grid grid-cols-[5.6rem_1fr] gap-3 items-baseline">
                      <span className="text-xs font-bold text-charcoal bg-accent-soft px-1.5 py-0.5 rounded-md w-fit whitespace-nowrap">
                        {edu.period}
                      </span>
                      <div>
                        <p className="text-sm font-bold text-charcoal leading-snug">
                          {edu.degree}
                        </p>
                        <p className="text-xs text-slate mt-0.5">{edu.school}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="sm:col-span-5">
                <ResumeHeading>Software Skills</ResumeHeading>
                <ul
                  data-anim="skill-grid"
                  className="grid grid-cols-4 gap-3 max-w-[20rem]"
                  aria-label="Software skills"
                >
                  {portfolioData.softwareSkills.map((skill) => (
                    <li
                      key={skill.code}
                      data-anim="skill-tile"
                      title={skill.name}
                      className="aspect-square rounded-2xl bg-surface border border-rule text-charcoal flex items-center justify-center font-extrabold text-base sm:text-lg transition-colors duration-200 hover:bg-accent hover:border-accent hover:text-viewport"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      <span className="inline-block" data-scroll-lift>{skill.code}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Working Experience (2-column typographic timeline) */}
            <div data-anim="about-reveal" className="pt-6 border-t border-rule">
              <ResumeHeading>Working Experience</ResumeHeading>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
                {portfolioData.experience.map((exp, idx) => (
                  <div key={idx} data-anim="resume-row" className="space-y-0.5">
                    <p className="text-sm font-bold text-charcoal">{exp.role}</p>
                    <p className="text-xs text-slate">{exp.company}</p>
                    <p className="text-xs font-bold text-slate inline-flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
                      {exp.period}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
