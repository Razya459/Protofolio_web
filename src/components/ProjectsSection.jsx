import React from 'react';
import { Plus } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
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
  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="relative overflow-x-clip py-20 md:py-28"
      aria-labelledby="projects-heading"
    >
      {/* Faint circle outline right side */}
      <div
        className="hidden md:block absolute right-[-5rem] top-20 w-80 h-80 rounded-full border border-[#1E2022]/8 pointer-events-none z-0"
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
            className="inline-flex items-start font-black uppercase text-[#1E2022] tracking-[-0.025em] leading-[0.98] text-[2.4rem] sm:text-[3.6rem] md:text-[4.4rem] xl:text-[5rem]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <QuoteMark className="text-[0.6em] mr-2 mt-1" />
            <span>
              MOTION &amp; EDIT
              <AmberDot />
            </span>
          </h2>

          <div className="hidden md:flex items-center gap-6 pr-8">
            <DoodleClapper className="opacity-75 -rotate-6" />
            <DoodleCamera className="opacity-75 translate-y-2" />
            <DoodleTimeline className="opacity-70 -translate-y-1" />
          </div>
        </div>

        {/* Category Filter Pills + Subtle Manage Mode Toggle Switch */}
        <div
          data-anim="projects-header"
          className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-9"
        >
          <div
            className="flex flex-wrap items-center gap-2"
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
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors border ${
                    isActive
                      ? 'bg-[#3D5E6B] text-[#F6F5F1] border-[#3D5E6B]'
                      : 'bg-transparent text-[#5A5D60] border-[#CBC7BE] hover:border-[#1E2022] hover:text-[#1E2022]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Manage Mode Toggle Switch */}
          <label className="inline-flex items-center gap-3 cursor-pointer select-none self-start md:self-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-[#5A5D60]">
              Manage Mode
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={manageMode}
              onClick={onToggleManageMode}
              className={`relative w-11 h-6 rounded-full transition-colors duration-200 border ${
                manageMode
                  ? 'bg-[#3D5E6B] border-[#3D5E6B]'
                  : 'bg-[#D7D4CC] border-[#BFBBB2]'
              }`}
            >
              <span
                className={`block w-4 h-4 rounded-full transition-transform duration-200 mx-0.5 ${
                  manageMode ? 'translate-x-5 bg-[#F6F5F1]' : 'translate-x-0 bg-[#5A5D60]'
                }`}
              />
            </button>
          </label>
        </div>

        {/* 3-Column Grid Track on Desktop (keeps clean open whitespace on the right when starting with 1 card + 1 Add card) */}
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

          {/* Dashed "+ Add Project" Trigger Card (only visible when Manage Mode is ON) */}
          {manageMode && (
            <button
              type="button"
              data-anim="project-card"
              onClick={onOpenAdd}
              className="add-card-dashed group rounded-[24px] min-h-[22rem] h-full px-6 py-12 flex flex-col items-center justify-center text-center gap-3.5 bg-transparent hover:bg-[#F6F5F1]/60 transition-colors focus-visible:outline-2 focus-visible:outline-[#3D5E6B] focus-visible:outline-offset-2"
            >
              <span className="w-16 h-16 rounded-full bg-[#3D5E6B] text-[#F6F5F1] flex items-center justify-center transition-transform duration-200 group-hover:scale-105 group-hover:rotate-90 group-hover:bg-[#2E4954]">
                <Plus className="w-8 h-8" strokeWidth={2.2} />
              </span>
              <span
                className="text-xl font-extrabold text-[#1E2022]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Add Project
              </span>
              <span className="text-sm text-[#5A5D60] max-w-[18rem]">
                Add video link, reel, or motion work
              </span>
            </button>
          )}
        </div>

        {/* Clean empty notice when filter returns 0 items and Manage Mode is OFF */}
        {filteredProjects.length === 0 && !manageMode && (
          <div className="mt-2 rounded-[24px] border border-dashed border-[#C0BCB3] py-12 px-6 text-center">
            <p className="text-sm font-semibold text-[#5A5D60]">
              No projects published in &ldquo;{activeCategory}&rdquo; yet.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
