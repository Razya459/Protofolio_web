import React, { useEffect, useState } from 'react';
import { Upload, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const ALLOWED_CATEGORIES = portfolioData.projectCategories.filter((c) => c !== 'All');
const DEFAULT_CATEGORY = ALLOWED_CATEGORIES[0] || 'Motion Graphic';

const EMPTY_FORM = {
  title: '',
  category: DEFAULT_CATEGORY,
  software: '',
  aspectRatio: '16:9',
  duration: '',
  videoUrl: '',
  thumbnailUrl: '',
  description: '',
};

export default function ProjectModal({ isOpen, editingProject, onClose, onSave }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState('');
  const [fileName, setFileName] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    if (editingProject) {
      setForm({
        title: editingProject.title || '',
        category: editingProject.category || DEFAULT_CATEGORY,
        software: editingProject.software || '',
        aspectRatio: editingProject.aspectRatio === '9:16' ? '9:16' : '16:9',
        duration: editingProject.duration || '',
        videoUrl: editingProject.videoUrl || '',
        thumbnailUrl: editingProject.thumbnailUrl || '',
        description: editingProject.description || '',
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setError('');
    setFileName('');
  }, [isOpen, editingProject]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (error) setError('');
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file (JPG, PNG, or WebP).');
      return;
    }
    if (file.size > 2.5 * 1024 * 1024) {
      setError('Image is too large. Please pick a file under 2.5 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateField('thumbnailUrl', reader.result);
        setFileName(file.name);
      }
    };
    reader.onerror = () => {
      setError('Could not read the selected image. You can paste a Thumbnail URL instead.');
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedTitle = form.title.trim();
    const trimmedUrl = form.videoUrl.trim();
    const trimmedDesc = form.description.trim();

    if (!trimmedTitle) {
      setError('Project Title is required.');
      return;
    }
    if (!trimmedUrl) {
      setError('Video URL is required (YouTube, Vimeo, or direct .mp4).');
      return;
    }
    if (
      !/^(https?:\/\/|\/)/i.test(trimmedUrl)
    ) {
      setError('Video URL must start with https://, http://, or /');
      return;
    }
    if (!trimmedDesc) {
      setError('Please add a short description for this work.');
      return;
    }

    onSave({
      id: editingProject?.id || `proj-${Date.now()}`,
      title: trimmedTitle,
      category: ALLOWED_CATEGORIES.includes(form.category)
        ? form.category
        : ALLOWED_CATEGORIES[0],
      software: form.software.trim(),
      aspectRatio: form.aspectRatio === '9:16' ? '9:16' : '16:9',
      duration: form.duration.trim(),
      videoUrl: trimmedUrl,
      thumbnailUrl: form.thumbnailUrl.trim(),
      description: trimmedDesc,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-viewport/85 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-surface w-full max-w-xl max-h-[90svh] border-2 border-rule flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-rule bg-surface-subtle flex items-center justify-between">
          <h3
            id="project-modal-title"
            className="text-xl font-extrabold text-charcoal"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {editingProject ? 'Edit Project' : 'Add New Project'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project form"
            className="w-9 h-9 rounded-full border border-rule bg-surface flex items-center justify-center text-charcoal hover:bg-accent hover:border-accent hover:text-viewport transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex flex-col flex-1 overflow-hidden">
          <div className="px-6 py-5 overflow-y-auto space-y-4 text-sm">
            {error && (
              <div
                role="alert"
                className="px-3.5 py-2.5 rounded-xl bg-danger-soft border border-danger-rule text-danger text-xs font-semibold"
              >
                {error}
              </div>
            )}

            {/* Title */}
            <div>
              <label htmlFor="proj-title" className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-1.5">
                Project Title <span className="text-danger">*</span>
              </label>
              <input
                id="proj-title"
                type="text"
                value={form.title}
                onChange={(e) => updateField('title', e.target.value)}
                placeholder="e.g. Nike Concept Reel 2026"
                className="w-full px-3.5 py-2.5 rounded-xl border border-rule bg-surface-subtle text-charcoal placeholder:text-slate focus:outline-none focus:border-accent focus:bg-surface"
              />
            </div>

            {/* Category & Software */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="proj-category" className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-1.5">
                  Category <span className="text-danger">*</span>
                </label>
                <select
                  id="proj-category"
                  value={form.category}
                  onChange={(e) => updateField('category', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-rule bg-surface-subtle text-charcoal placeholder:text-slate focus:outline-none focus:border-accent focus:bg-surface"
                >
                  {ALLOWED_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="proj-software" className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-1.5">
                  Software Used
                </label>
                <input
                  id="proj-software"
                  type="text"
                  value={form.software}
                  onChange={(e) => updateField('software', e.target.value)}
                  placeholder="e.g. After Effects, Premiere Pro"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-rule bg-surface-subtle text-charcoal placeholder:text-slate focus:outline-none focus:border-accent focus:bg-surface"
                />
              </div>
            </div>

            {/* Aspect Ratio & Duration */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-1.5">
                  Aspect Ratio
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {['16:9', '9:16'].map((ratio) => (
                    <button
                      key={ratio}
                      type="button"
                      onClick={() => updateField('aspectRatio', ratio)}
                      className={`py-2.5 rounded-xl border text-xs font-bold transition-colors ${
                        form.aspectRatio === ratio
                          ? 'bg-accent border-accent text-viewport'
                          : 'bg-surface-subtle border-rule text-slate hover:border-charcoal hover:text-charcoal'
                      }`}
                    >
                      {ratio} {ratio === '16:9' ? '(Wide)' : '(Reel)'}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="proj-duration" className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-1.5">
                  Duration
                </label>
                <input
                  id="proj-duration"
                  type="text"
                  value={form.duration}
                  onChange={(e) => updateField('duration', e.target.value)}
                  placeholder="e.g. 01:24"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-rule bg-surface-subtle text-charcoal placeholder:text-slate focus:outline-none focus:border-accent focus:bg-surface"
                />
              </div>
            </div>

            {/* Video URL */}
            <div>
              <label htmlFor="proj-video" className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-1.5">
                Video URL (YouTube, Vimeo, or .mp4) <span className="text-danger">*</span>
              </label>
              <input
                id="proj-video"
                type="url"
                value={form.videoUrl}
                onChange={(e) => updateField('videoUrl', e.target.value)}
                placeholder="https://www.youtube.com/watch?v=... or https://.../video.mp4"
                className="w-full px-3.5 py-2.5 rounded-xl border border-rule bg-surface-subtle text-charcoal placeholder:text-slate focus:outline-none focus:border-accent focus:bg-surface"
              />
            </div>

            {/* Thumbnail URL or Upload */}
            <div className="space-y-2">
              <label htmlFor="proj-thumb" className="block text-xs font-bold uppercase tracking-wider text-charcoal">
                Thumbnail URL <span className="text-slate font-medium normal-case">(optional)</span>
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  id="proj-thumb"
                  type="text"
                  value={form.thumbnailUrl}
                  onChange={(e) => {
                    setFileName('');
                    updateField('thumbnailUrl', e.target.value);
                  }}
                  placeholder="https://... or upload image below"
                  className="flex-1 px-3.5 py-2.5 rounded-xl border border-rule bg-surface-subtle text-charcoal placeholder:text-slate focus:outline-none focus:border-accent focus:bg-surface"
                />
                <label className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-charcoal text-xs font-bold text-charcoal cursor-pointer hover:bg-accent hover:border-accent hover:text-viewport transition-colors shrink-0">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="sr-only"
                  />
                </label>
              </div>
              {fileName && (
                <p className="text-xs text-slate">Loaded local image: {fileName}</p>
              )}
              {form.thumbnailUrl && (
                <div className="flex items-center gap-3 pt-1">
                  <img
                    src={form.thumbnailUrl}
                    alt="Thumbnail preview"
                    className="w-24 aspect-[16/10] object-cover rounded-lg border border-rule grayscale"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      updateField('thumbnailUrl', '');
                      setFileName('');
                    }}
                    className="text-xs font-semibold text-danger hover:underline"
                  >
                    Remove thumbnail
                  </button>
                </div>
              )}
            </div>

            {/* Description */}
            <div>
              <label htmlFor="proj-desc" className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-1.5">
                Short Description <span className="text-danger">*</span>
              </label>
              <textarea
                id="proj-desc"
                rows={2}
                value={form.description}
                onChange={(e) => updateField('description', e.target.value)}
                placeholder="One-line summary of the concept, editing pace, or motion style."
                className="w-full px-3.5 py-2.5 rounded-xl border border-rule bg-surface-subtle text-charcoal placeholder:text-slate focus:outline-none focus:border-accent focus:bg-surface resize-none"
              />
            </div>
          </div>

          {/* Footer Buttons */}
          <div className="px-6 py-4 border-t border-rule bg-surface-subtle flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="pixel-btn px-5 py-2.5 border-rule bg-surface text-xs font-bold text-charcoal hover:border-charcoal transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="pixel-btn px-6 py-2.5 bg-accent text-viewport border-viewport text-xs font-bold hover:bg-accent-hover transition-colors"
            >
              {editingProject ? 'Save Changes' : 'Add Project'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
