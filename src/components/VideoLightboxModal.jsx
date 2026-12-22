import React, { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { parseVideoSource } from '../utils/videoUtils';

export default function VideoLightboxModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const parsed = parseVideoSource(project.videoUrl);
  const isVertical = project.aspectRatio === '9:16';

  return (
    <div
      className="fixed inset-0 z-50 bg-[#141618]/80 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`bg-[#F6F5F1] rounded-[24px] overflow-hidden border border-[#CBC7BE] w-full flex flex-col max-h-[92svh] ${
          isVertical ? 'max-w-sm' : 'max-w-4xl'
        }`}
      >
        {/* Top bar */}
        <div className="px-5 py-3.5 bg-[#EAE8E2] border-b border-[#CBC7BE] flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h3
              id="lightbox-title"
              className="font-extrabold text-[#1E2022] text-base sm:text-lg truncate"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {project.title}
            </h3>
            <div className="flex items-center gap-2 mt-0.5 text-xs text-[#5A5D60]">
              <span className="font-bold text-[#3D5E6B]">{project.category}</span>
              {project.software && <span>&bull; {project.software}</span>}
              {project.duration && <span>&bull; {project.duration}</span>}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close video player"
            className="w-9 h-9 rounded-full border border-[#CBC7BE] bg-[#F6F5F1] flex items-center justify-center text-[#1E2022] hover:bg-[#3D5E6B] hover:border-[#3D5E6B] hover:text-[#F6F5F1] transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Video Frame */}
        <div
          className={`w-full bg-[#141618] relative ${
            isVertical ? 'aspect-[9/16] max-h-[68svh] mx-auto' : 'aspect-video'
          }`}
        >
          {parsed.type === 'iframe' && (
            <iframe
              src={parsed.src}
              title={project.title}
              className="w-full h-full border-0"
              allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
              allowFullScreen
            />
          )}

          {parsed.type === 'video' && (
            <video
              src={parsed.src}
              controls
              autoPlay
              playsInline
              className="w-full h-full object-contain bg-black"
            />
          )}

          {(parsed.type === 'external' || parsed.type === 'none' || parsed.type === 'invalid') && (
            <div className="w-full h-full flex flex-col items-center justify-center text-center px-6 text-[#F6F5F1] gap-3">
              <p className="text-sm font-semibold text-[#F6F5F1]/90">
                {parsed.type === 'external'
                  ? 'This video link cannot be embedded directly.'
                  : 'No playable video URL provided for this project.'}
              </p>
              {parsed.type === 'external' && (
                <a
                  href={parsed.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#3D5E6B] text-[#F6F5F1] text-xs font-bold hover:bg-[#2E4954] transition-colors"
                >
                  <span>Open Video Link</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          )}
        </div>

        {/* Caption */}
        {project.description && (
          <div className="px-5 py-3.5 bg-[#F6F5F1] border-t border-[#D8D5CE]">
            <p className="text-sm text-[#5A5D60] leading-relaxed">{project.description}</p>
          </div>
        )}
      </div>
    </div>
  );
}
