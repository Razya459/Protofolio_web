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
      className="fixed inset-0 z-50 bg-viewport/85 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`bg-surface rounded-[24px] overflow-hidden border border-rule w-full flex flex-col max-h-[92svh] ${
          isVertical ? 'max-w-sm' : 'max-w-4xl'
        }`}
      >
        {/* Top bar */}
        <div className="px-5 py-3.5 bg-surface-subtle border-b border-rule flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h3
              id="lightbox-title"
              className="font-extrabold text-charcoal text-base sm:text-lg truncate"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {project.title}
            </h3>
            <div className="flex items-center gap-2 mt-0.5 text-xs text-slate">
              <span className="inline-flex items-center gap-1.5 font-bold text-charcoal">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
                {project.category}
              </span>
              {project.software && <span>&bull; {project.software}</span>}
              {project.duration && <span>&bull; {project.duration}</span>}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close video player"
            className="w-9 h-9 rounded-full border border-rule bg-surface flex items-center justify-center text-charcoal hover:bg-accent hover:border-accent hover:text-viewport transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Video Frame */}
        <div
          className={`w-full bg-viewport relative ${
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
            <div className="w-full h-full flex flex-col items-center justify-center text-center px-6 text-charcoal gap-3">
              <p className="text-sm font-semibold text-charcoal/90">
                {parsed.type === 'external'
                  ? 'This video link cannot be embedded directly.'
                  : 'No playable video URL provided for this project.'}
              </p>
              {parsed.type === 'external' && (
                <a
                  href={parsed.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent text-viewport text-xs font-bold hover:bg-accent-hover transition-colors"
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
          <div className="px-5 py-3.5 bg-surface border-t border-rule">
            <p className="text-sm text-slate leading-relaxed">{project.description}</p>
          </div>
        )}
      </div>
    </div>
  );
}
