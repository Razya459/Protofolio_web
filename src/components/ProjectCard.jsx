import React, { useEffect, useState } from 'react';
import { Pencil, Play, Trash2 } from 'lucide-react';
import { sanitizeImageSrc } from '../utils/videoUtils';

export default function ProjectCard({
  project,
  manageMode,
  onPlay,
  onEdit,
  onDelete,
}) {
  const [imgError, setImgError] = useState(false);
  useEffect(() => {
    setImgError(false);
  }, [project.thumbnailUrl]);
  const safeThumb = !imgError ? sanitizeImageSrc(project.thumbnailUrl) : '';
  const isVertical = project.aspectRatio === '9:16';

  return (
    <article
      data-anim="project-card"
      className="group bg-surface rounded-[24px] p-5 flex flex-col border border-rule/80 h-full"
    >
      {/* Top Thumbnail Frame (Deep Charcoal Editing Viewport) */}
      <button
        type="button"
        data-scroll-lift
        onClick={() => onPlay(project)}
        aria-label={`Play video: ${project.title}`}
        className="pixel-frame relative w-full aspect-[16/10] overflow-hidden bg-viewport border-2 border-rule text-left focus-visible:outline-2 focus-visible:outline-charcoal focus-visible:outline-offset-2"
      >
        {safeThumb ? (
          <img
            src={safeThumb}
            alt={`Thumbnail for ${project.title}`}
            onError={() => setImgError(true)}
            className="pixel-photo w-full h-full object-cover opacity-90 transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          /* Minimalist monochrome video reel placeholder */
          <div className="w-full h-full bg-viewport relative flex items-center justify-center overflow-hidden">
            {/* Subtle film/frame corner marks */}
            <span className="absolute top-3 left-3 w-4 h-4 border-t border-l border-white/25" aria-hidden="true" />
            <span className="absolute top-3 right-3 w-4 h-4 border-t border-r border-white/25" aria-hidden="true" />
            <span className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-white/25" aria-hidden="true" />
            <span className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-white/25" aria-hidden="true" />
            <span className="absolute top-4 left-7 w-8 h-[2px] bg-accent/80" aria-hidden="true" />
            {/* Vertical reel silhouette guide if 9:16 */}
            {isVertical && (
              <div
                className="h-[82%] aspect-[9/16] border border-dashed border-white/25 rounded-md"
                aria-hidden="true"
              />
            )}
          </div>
        )}

        {/* Top-left Aspect Ratio Badge */}
        <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-viewport/90 text-charcoal text-[11px] font-bold tracking-wide border border-white/15">
          {project.aspectRatio || '16:9'}
        </span>

        {/* Centered Square Pixel Play Button */}
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="w-14 h-14 bg-accent text-viewport border-2 border-viewport shadow-[4px_4px_0_0_#F1F0EC] flex items-center justify-center transition-all duration-200 group-hover:scale-110 group-hover:bg-accent-hover">
            <span data-scroll-play className="inline-flex">
              <Play className="w-6 h-6 fill-current ml-0.5" strokeWidth={1.8} />
            </span>
          </span>
        </span>

        {/* Bottom-right Duration Badge */}
        {project.duration && (
          <span className="absolute bottom-3 right-3 px-2.5 py-0.5 rounded-full bg-viewport/90 text-charcoal text-[11px] font-bold tabular-nums">
            {project.duration}
          </span>
        )}
      </button>

      {/* Card Content */}
      <div className="pt-4 px-1 pb-1 flex flex-col flex-1 gap-2.5">
        <div className="flex items-start justify-between gap-2">
          <h3
            className="font-extrabold text-charcoal text-xl leading-snug line-clamp-1"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <button
              type="button"
              onClick={() => onPlay(project)}
              className="text-left hover:underline decoration-accent decoration-2 underline-offset-4 transition-colors"
            >
              {project.title}
            </button>
          </h3>

          {manageMode && (
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => onEdit(project)}
                aria-label={`Edit ${project.title}`}
                title="Edit project"
                className="w-7 h-7 rounded-full border border-rule flex items-center justify-center text-slate hover:text-viewport hover:border-accent hover:bg-accent transition-colors"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onDelete(project)}
                aria-label={`Delete ${project.title}`}
                title="Delete project"
                className="w-7 h-7 rounded-full border border-danger-rule flex items-center justify-center text-danger hover:bg-danger-soft hover:border-danger transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Soft amber category pill + neutral software badge */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-accent-soft text-charcoal text-xs font-bold leading-none">
            {project.category}
          </span>
          {project.software && (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-surface-muted text-slate text-[11px] font-semibold leading-none">
              {project.software}
            </span>
          )}
        </div>

        {/* 1-line gray description */}
        {project.description && (
          <p className="text-sm text-slate/90 leading-relaxed line-clamp-1 mt-auto pt-2">
            {project.description}
          </p>
        )}
      </div>
    </article>
  );
}
