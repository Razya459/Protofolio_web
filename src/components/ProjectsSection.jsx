import React, { useLayoutEffect, useRef, useState } from 'react';
import { Plus } from 'lucide-react';
import gsap from 'gsap';
import { portfolioData } from '../data/portfolioData';
import BackgroundDecor from './BackgroundDecor';
import {
  AmberDot,
  DoodleCamera,
  DoodleClapper,
  DoodleTimeline,
  HollowWatermark,
  QuoteMark,
  SectionDivider,
} from './Decorations';
import ProjectCard from './ProjectCard';

export default function ProjectsSection({
  projects,
  activeCategory,
  onSelectCategory,
  manageMode,
  onToggleManageMode,
  onOpenAdd,
  onOpenEdit,
  onDeleteProject,
  onPlayProject,
}) {
  const [showAddCard, setShowAddCard] = useState(manageMode);
  const addCardRef = useRef(null);
  const exitTweenRef = useRef(null);

  useLayoutEffect(() => {
    const card = addCardRef.current;

    if (manageMode) {
      if (exitTweenRef.current) {
        exitTweenRef.current.kill();
        exitTweenRef.current = null;
      }
      if (card) {
        gsap.set(card, { clearProps: 'transform,opacity,scale,rotation' });
        card.style.pointerEvents = '';
        delete card.dataset.exiting;
      }
      setShowAddCard(true);

      // Play the entrance bounce once per activation, after the card is in the DOM.
      if (card && !card.dataset.entered) {
        const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced) {
          card.dataset.entered = 'true';
          return;
        }
        card.dataset.entered = 'true';
        gsap.fromTo(
          card,
          { opacity: 0, y: 34, scale: 0.86, rotation: -4 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotation: 0,
            duration: 0.72,
            ease: 'back.out(1.9)',
            clearProps: 'transform,opacity,scale,rotation',
            overwrite: 'auto',
          }
        );
      }
      return;
    }

    if (!showAddCard || !card || card.dataset.exiting) return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setShowAddCard(false);
      return;
    }

    delete card.dataset.entered;
    card.dataset.exiting = 'true';
    card.style.pointerEvents = 'none';
    exitTweenRef.current = gsap
      .timeline({
        onComplete: () => {
          delete card.dataset.exiting;
          card.style.pointerEvents = '';
          exitTweenRef.current = null;
          setShowAddCard(false);
        },
      })
      .to(card, {
        scale: 0.62,
        y: 16,
        rotation: 2,
        duration: 0.36,
        ease: 'back.in(1.5)',
        overwrite: 'auto',
      })
      .to(card, {
        opacity: 0,
        scale: 0.48,
        duration: 0.14,
        ease: 'power2.in',
        overwrite: 'auto',
      });

    return () => {
      if (exitTweenRef.current) {
        exitTweenRef.current.kill();
        exitTweenRef.current = null;
      }
    };
  }, [manageMode, showAddCard]);

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="relative overflow-x-clip py-24 md:py-32"
      aria-labelledby="projects-heading"
    >
      <BackgroundDecor variant="projects" />

      {/* Faint circle outline right side */}
      <div
        data-anim="decor-shape"
        className="hidden md:block absolute right-[-5rem] top-20 w-80 h-80 rounded-full border border-charcoal/10 pointer-events-none z-0"
        aria-hidden="true"
      />

      {/* Giant hollow outlined watermark 04 */}
      <HollowWatermark
        number="04"
        className="bottom-[-0.18em] left-2 md:left-10 text-[10rem] sm:text-[15rem] md:text-[19rem] xl:text-[22rem]"
      />

      <div className="relative z-10 w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-16">
        <SectionDivider label="Selected Works" nextHref="#contact" />

        {/* Heading Row + Doodles */}
        <div data-anim="projects-header" className="flex items-center justify-between gap-4 mb-8">
          <h2
            id="projects-heading"
            className="inline-flex items-start font-black uppercase text-charcoal tracking-[-0.025em] leading-[0.98] text-[2.4rem] sm:text-[3.6rem] md:text-[4.4rem] xl:text-[5rem]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <QuoteMark className="text-[0.6em] mr-2 mt-1" />
            <span data-scroll-heading className="inline-block">
              MOTION &amp; EDIT
              <AmberDot />
            </span>
          </h2>

          <div className="hidden md:flex items-center gap-6 pr-8">
            <span data-anim="idle-doodle" className="inline-flex"><DoodleClapper className="opacity-60 -rotate-6" /></span>
            <span data-anim="idle-doodle" className="inline-flex"><DoodleCamera className="opacity-60 translate-y-2" /></span>
            <span data-anim="idle-doodle" className="inline-flex"><DoodleTimeline className="opacity-55 -translate-y-1" /></span>
          </div>
        </div>

        {/* Category Filter Pills + Subtle Manage Mode Toggle Switch */}
        <div
          data-anim="projects-header"
          className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-10"
        >
          <div
            className="flex flex-wrap items-center gap-2.5"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {portfolioData.projectCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(category)}
                  className={`px-4 py-2 text-xs sm:text-[13px] font-bold transition-colors border-2 ${
                    isActive
                      ? 'bg-accent text-viewport border-viewport shadow-[3px_3px_0_0_#F1F0EC]'
                      : 'bg-transparent text-slate border-rule hover:border-charcoal/60 hover:text-charcoal'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Manage Mode Toggle Switch */}
          <label className="inline-flex items-center gap-3 cursor-pointer select-none self-start md:self-auto">
            <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate/90">
              Manage Mode
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={manageMode}
              onClick={onToggleManageMode}
              className={`relative w-11 h-6 transition-colors duration-200 border-2 ${
                manageMode
                  ? 'bg-accent border-viewport'
                  : 'bg-surface-muted border-rule'
              }`}
            >
              <span
                className={`block w-4 h-4 transition-transform duration-200 mx-0.5 ${
                  manageMode ? 'translate-x-5 bg-viewport' : 'translate-x-0 bg-slate'
                }`}
              />
            </button>
          </label>
        </div>

        {/* 3-Column Grid Track on Desktop */}
        <div data-anim="projects-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              manageMode={manageMode}
              onPlay={onPlayProject}
              onEdit={onOpenEdit}
              onDelete={onDeleteProject}
            />
          ))}

          {/* Dashed "+ Add Project" Trigger Card (stays mounted briefly for exit bounce) */}
          {showAddCard && (
            <button
              ref={addCardRef}
              type="button"
              data-anim="project-card"
              data-anim-add-card
              onClick={onOpenAdd}
              className="add-card-dashed group rounded-[24px] min-h-[22rem] h-full px-6 py-12 flex flex-col items-center justify-center text-center gap-3.5 bg-transparent hover:bg-surface/70 transition-colors focus-visible:outline-2 focus-visible:outline-charcoal focus-visible:outline-offset-2"
            >
              <span className="w-16 h-16 bg-accent text-viewport border-2 border-viewport flex items-center justify-center transition-transform duration-200 group-hover:scale-105 group-hover:rotate-90 group-hover:bg-accent-hover">
                <Plus className="w-8 h-8" strokeWidth={2.2} />
              </span>
              <span
                className="text-xl font-extrabold text-charcoal"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Add Project
              </span>
              <span className="text-sm text-slate max-w-[18rem]">
                Add video link, reel, or motion work
              </span>
            </button>
          )}
        </div>

        {/* Clean empty notice when filter returns 0 items and Manage Mode is OFF */}
        {filteredProjects.length === 0 && !manageMode && (
          <div className="mt-2 rounded-[24px] border border-dashed border-rule py-12 px-6 text-center">
            <p className="text-sm font-semibold text-slate">
              No projects published in &ldquo;{activeCategory}&rdquo; yet.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
