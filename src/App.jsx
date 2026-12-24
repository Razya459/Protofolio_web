import React, { useEffect, useState } from 'react';
import { portfolioData } from './data/portfolioData';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import ProjectsSection from './components/ProjectsSection';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import VideoLightboxModal from './components/VideoLightboxModal';
import IntroOverlay from './components/IntroOverlay';
import CustomCursor from './components/CustomCursor';
import { usePortfolioAnimations } from './hooks/usePortfolioAnimations';

const STORAGE_KEY = 'creative-portfolio-video-projects-v1';

function loadInitialProjects() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return portfolioData.defaultProjects;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Fallback gracefully to default sample project
  }
  return portfolioData.defaultProjects;
}

export default function App() {
  const [projects, setProjects] = useState(loadInitialProjects);
  const [activeCategory, setActiveCategory] = useState('All');
  const [manageMode, setManageMode] = useState(false);
  const [introDone, setIntroDone] = useState(false);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [activeVideoProject, setActiveVideoProject] = useState(null);

  usePortfolioAnimations({
    activeCategory,
    manageMode,
    projectsCount: projects.length,
    introReady: introDone,
  });

  // Persist projects to localStorage on every change
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    } catch {
      // Ignore quota errors (e.g. very large base64 thumbnail)
    }
  }, [projects]);

  const handleOpenAdd = () => {
    setEditingProject(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (project) => {
    setEditingProject(project);
    setIsFormOpen(true);
  };

  const handleSaveProject = (saved) => {
    setProjects((prev) => {
      const exists = prev.some((item) => item.id === saved.id);
      if (exists) {
        return prev.map((item) => (item.id === saved.id ? saved : item));
      }
      return [...prev, saved];
    });
    setIsFormOpen(false);
    setEditingProject(null);
  };

  const handleDeleteProject = (project) => {
    const confirmed = window.confirm(`Delete "${project.title}" from your portfolio?`);
    if (!confirmed) return;
    setProjects((prev) => prev.filter((item) => item.id !== project.id));
    if (activeVideoProject?.id === project.id) {
      setActiveVideoProject(null);
    }
  };

  return (
    <div className="min-h-svh bg-canvas text-charcoal relative overflow-x-clip">
      {!introDone && <IntroOverlay onDone={() => setIntroDone(true)} />}
      <CustomCursor />

      {/* Top Scroll Progress Bar (GSAP scrub) */}
      <div
        data-anim="scroll-progress"
        className="fixed top-0 left-0 right-0 h-[3px] bg-accent z-50 origin-left scale-x-0 pointer-events-none"
        aria-hidden="true"
      />

      {/* Quiet animated dot texture across the whole canvas */}
      <div
        data-anim="bg-decor"
        data-bg-grid
        className="editorial-dot-grid fixed inset-[-8%] z-0 pointer-events-none"
        aria-hidden="true"
      />

      {/* Subtle vertical rotated watermark fixed along the far right margin on desktop */}
      <div
        className="edge-watermark-text hidden xl:block fixed right-3 top-1/2 -translate-y-1/2 z-30 text-[10px] font-bold tracking-[0.2em] text-charcoal/45 select-none pointer-events-none"
        aria-hidden="true"
      >
        {portfolioData.copyrightLabel}
      </div>

      <Navbar />

      <main>
        <Hero />
        <About />
        <Services onSelectCategory={setActiveCategory} />
        <ProjectsSection
          projects={projects}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          manageMode={manageMode}
          onToggleManageMode={() => setManageMode((prev) => !prev)}
          onOpenAdd={handleOpenAdd}
          onOpenEdit={handleOpenEdit}
          onDeleteProject={handleDeleteProject}
          onPlayProject={setActiveVideoProject}
        />
      </main>

      <Footer />

      <ProjectModal
        isOpen={isFormOpen}
        editingProject={editingProject}
        onClose={() => {
          setIsFormOpen(false);
          setEditingProject(null);
        }}
        onSave={handleSaveProject}
      />

      <VideoLightboxModal
        project={activeVideoProject}
        onClose={() => setActiveVideoProject(null)}
      />
    </div>
  );
}
