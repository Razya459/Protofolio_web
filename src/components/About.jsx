import React from 'react';
import { AtSign, Globe, Mail, Phone } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { sanitizeHref } from '../utils/videoUtils';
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
      className="relative inline-block text-lg font-extrabold text-[#1E2022] mb-4"
      style={{ fontFamily: 'var(--font-display)' }}
    >
      <span className="relative z-10">{children}</span>
      <span
        className="absolute left-0 right-0 bottom-0.5 h-2 bg-[#3D5E6B]/22 -z-0 rounded-full"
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
      {/* Faint rounded square outline */}
      <div
        className="hidden lg:block absolute right-[-3rem] top-24 w-56 h-56 rounded-[36px] border border-[#1E2022]/8 pointer-events-none z-0"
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
          <div className="lg:col-span-5 flex flex-col gap-9">
            {/* Portrait with calm stone backdrop & subtle slate detail */}
            <div
              data-anim="about-portrait"
              className="relative bg-[#E1DFD8] border border-[#CBC7BE]/70 rounded-[28px] p-5 sm:p-7 overflow-hidden"
            >
              <span
                className="w-20 h-20 rounded-full bg-[#3D5E6B]/18 absolute -top-6 -left-6"
                aria-hidden="true"
              />
              <span
                className="w-16 h-1.5 rounded-full bg-[#3D5E6B] absolute top-4 right-6"
                aria-hidden="true"
              />
              <div className="relative z-10 aspect-[3/3.75] w-[86%] mx-auto rounded-[22px] overflow-hidden bg-[#36393C]">
                <PortraitPlaceholder
                  src={portfolioData.portraitImage}
                  alt={`About portrait of ${portfolioData.fullName}`}
                  caption="B&W cutout portrait"
                />
              </div>
            </div>

            {/* Let's Work Together + QR + Contact Rows */}
            <div data-anim="about-contact">
              <h3
                className="text-lg font-extrabold text-[#1E2022] mb-4"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Let&apos;s Work Together:
              </h3>
              <div className="flex flex-wrap items-center gap-5">
                <QrPlaceholder />

                <ul className="flex flex-col gap-2.5 text-sm text-[#5A5D60]">
                  {contactItems.map(({ icon: Icon, label, href }) => (
                    <li key={label} className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-full border-[1.5px] border-[#1E2022] flex items-center justify-center text-[#1E2022] shrink-0">
                        <Icon className="w-3.5 h-3.5" strokeWidth={1.9} />
                      </span>
                      {href ? (
                        <a
                          href={href}
                          target={href.startsWith('http') ? '_blank' : undefined}
                          rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="font-medium hover:text-[#3D5E6B] hover:underline underline-offset-2 break-all transition-colors"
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
          <div className="lg:col-span-7 flex flex-col gap-9">
            <div data-anim="about-reveal">
              <div className="flex items-center justify-between gap-4 mb-5">
                <h2
                  id="about-heading"
                  className="inline-flex items-start font-black text-[#1E2022] tracking-[-0.025em] leading-[0.95] text-[3.1rem] sm:text-[4.2rem] md:text-[5rem] xl:text-[5.5rem]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  <QuoteMark className="text-[0.65em] mr-2 mt-1" />
                  <span>
                    HELLO
                    <AmberDot />
                  </span>
                </h2>
                <DoodleCamera className="opacity-80 shrink-0 scale-110" />
              </div>

              <div className="space-y-4 text-[#5A5D60] text-base lg:text-[1.06rem] leading-relaxed max-w-2xl">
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
                    <li key={idx} className="grid grid-cols-[5.6rem_1fr] gap-3 items-baseline">
                      <span className="text-xs font-bold text-[#3D5E6B] whitespace-nowrap">
                        {edu.period}
                      </span>
                      <div>
                        <p className="text-sm font-bold text-[#1E2022] leading-snug">
                          {edu.degree}
                        </p>
                        <p className="text-xs text-[#5A5D60] mt-0.5">{edu.school}</p>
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
                      className="aspect-square rounded-2xl bg-[#E1DFD8] border border-[#CBC7BE] text-[#1E2022] flex items-center justify-center font-extrabold text-base sm:text-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#3D5E6B] hover:border-[#3D5E6B] hover:text-[#F6F5F1]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {skill.code}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Working Experience (2-column typographic timeline) */}
            <div data-anim="about-reveal" className="pt-6 border-t border-[#CBC7BE]">
              <ResumeHeading>Working Experience</ResumeHeading>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
                {portfolioData.experience.map((exp, idx) => (
                  <div key={idx} className="space-y-0.5">
                    <p className="text-sm font-bold text-[#1E2022]">{exp.role}</p>
                    <p className="text-xs text-[#5A5D60]">{exp.company}</p>
                    <p className="text-xs font-semibold text-[#3D5E6B]">{exp.period}</p>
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
