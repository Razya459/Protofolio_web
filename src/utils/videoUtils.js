/**
 * Utilities for safely parsing and validating video & thumbnail URLs.
 */

export function sanitizeHref(url) {
  if (typeof url !== 'string') return '';
  const trimmed = url.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/') || trimmed.startsWith('#')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (['http:', 'https:', 'mailto:'].includes(parsed.protocol)) {
      return parsed.href;
    }
  } catch {
    return '';
  }
  return '';
}

export function sanitizeImageSrc(src) {
  if (typeof src !== 'string') return '';
  const trimmed = src.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('data:image/')) return trimmed;
  if (trimmed.startsWith('/')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (['http:', 'https:'].includes(parsed.protocol)) {
      return parsed.href;
    }
  } catch {
    return '';
  }
  return '';
}

/**
 * Parse a video URL into an embed/native playback descriptor.
 * Supports YouTube (watch, youtu.be, shorts, embed), Vimeo, and direct MP4/WebM/MOV files.
 */
export function parseVideoSource(rawUrl) {
  if (typeof rawUrl !== 'string') return { type: 'none', src: '' };
  const trimmed = rawUrl.trim();
  if (!trimmed) return { type: 'none', src: '' };

  let url;
  try {
    url = new URL(trimmed);
  } catch {
    // Support relative local video path e.g. /videos/reel.mp4
    if (trimmed.startsWith('/') && /\.(mp4|webm|mov|ogg)(\?.*)?$/i.test(trimmed)) {
      return { type: 'video', src: trimmed };
    }
    return { type: 'invalid', src: trimmed };
  }

  if (!['http:', 'https:'].includes(url.protocol)) {
    return { type: 'invalid', src: trimmed };
  }

  const host = url.hostname.replace(/^www\./, '').toLowerCase();

  // YouTube
  if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtu.be' || host === 'youtube-nocookie.com') {
    let videoId = '';
    if (host === 'youtu.be') {
      videoId = url.pathname.slice(1).split('/')[0];
    } else if (url.pathname.startsWith('/shorts/')) {
      videoId = url.pathname.split('/shorts/')[1]?.split('/')[0] || '';
    } else if (url.pathname.startsWith('/embed/')) {
      videoId = url.pathname.split('/embed/')[1]?.split('/')[0] || '';
    } else if (url.pathname === '/watch') {
      videoId = url.searchParams.get('v') || '';
    }

    if (videoId && /^[a-zA-Z0-9_-]{6,15}$/.test(videoId)) {
      return {
        type: 'iframe',
        provider: 'YouTube',
        src: `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`,
      };
    }
  }

  // Vimeo
  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    const match = url.pathname.match(/(?:\/video)?\/(\d{6,12})/);
    if (match) {
      return {
        type: 'iframe',
        provider: 'Vimeo',
        src: `https://player.vimeo.com/video/${match[1]}?autoplay=1`,
      };
    }
  }

  // Direct HTML5 video file
  if (/\.(mp4|webm|mov|ogg)(\?.*)?$/i.test(url.pathname)) {
    return { type: 'video', provider: 'Direct Video', src: url.href };
  }

  return { type: 'external', src: url.href };
}
