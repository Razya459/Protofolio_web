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
      className="group bg-[#F6F5F1] rounded-[24px] p-5 flex flex-col border border-[#CBC7BE]/85 h-full"
    >
      {/* Top Thumbnail Frame (Deep Editing Viewport Charcoal) */}
      <button
        type="button"
        onClick={() => onPlay(project)}
        aria-label={`Play video: ${project.title}`}
        className="relative w-full aspect-[16/10] rounded-[16px] overflow-hidden bg-[#1B1D1F] text-left focus-visible:outline-2 focus-visible:outline-[#3D5E6B] focus-visible:outline-offset-2"
      >
        {safeThumb ? (
          <img
            src={safeThumb}
            alt={`Thumbnail for ${project.title}`}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover grayscale contrast-105 opacity-80 transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          /* Minimalist dark monochrome video reel placeholder */
          <div className="w-full h-full bg-[#1B1D1F] relative flex items-center justify-center overflow-hidden">
            {/* Subtle film/frame corner marks */}
            <span className="absolute top-3 left-3 w-4 h-4 border-t border-l border-white/25" aria-hidden="true" />
            <span className="absolute top-3 right-3 w-4 h-4 border-t border-r border-white/25" aria-hidden="true" />
            <span className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-white/25" aria-hidden="true" />
            <span className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-white/25" aria-hidden="true" />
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
        <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#141618]/85 text-[#F6F5F1] text-[11px] font-bold tracking-wide border border-white/15">
          {project.aspectRatio || '16:9'}
        </span>

        {/* Centered Circular Cinema Play Button */}
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="w-14 h-14 rounded-full bg-[#F6F5F1] text-[#1E2022] flex items-center justify-center transition-all duration-200 group-hover:scale-110 group-hover:bg-[#3D5E6B] group-hover:text-[#F6F5F1]">
            <Play className="w-6 h-6 fill-current ml-0.5" strokeWidth={1.8} />
          </span>
        </span>

        {/* Bottom-right Duration Badge */}
        {project.duration && (
          <span className="absolute bottom-3 right-3 px-2.5 py-0.5 rounded-full bg-[#141618]/90 text-[#F6F5F1] text-[11px] font-bold tabular-nums">
            {project.duration}
          </span>
        )}
      </button>

      {/* Card Content */}
      <div className="pt-4 px-1 pb-1 flex flex-col flex-1 gap-2.5">
        <div className="flex items-start justify-between gap-2">
          <h3
            className="font-extrabold text-[#1E2022] text-xl leading-snug line-clamp-1"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <button
              type="button"
              onClick={() => onPlay(project)}
              className="text-left hover:text-[#3D5E6B] transition-colors"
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
                className="w-7 h-7 rounded-full border border-[#CBC7BE] flex items-center justify-center text-[#5A5D60] hover:text-[#3D5E6B] hover:border-[#3D5E6B] hover:bg-[#3D5E6B]/10 transition-colors"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onDelete(project)}
                aria-label={`Delete ${project.title}`}
                title="Delete project"
                className="w-7 h-7 rounded-full border border-[#DEC8C5] flex items-center justify-center text-[#8E3B33] hover:bg-[#F4E3E1] hover:border-[#8E3B33] transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Muted slate category pill + tiny neutral software badge */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#D6E0E4] text-[#284049] text-xs font-bold leading-none">
            {project.category}
          </span>
          {project.software && (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#E8E6E0] text-[#5A5D60] text-[11px] font-semibold leading-none">
              {project.software}
            </span>
          )}
        </div>

        {/* 1-line gray description */}
        {project.description && (
          <p className="text-sm text-[#5A5D60] leading-relaxed line-clamp-1 mt-auto pt-1">
            {project.description}
          </p>
        )}
      </div>
    </article>
  );
}
