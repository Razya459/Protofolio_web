/**
 * Single source of truth for all editable portfolio content.
 * Customize your personal info, bio, resume, contact links, and default project here.
 */

export const portfolioData = {
  // Identity
  name: 'Razya Fahmi',
  fullName: 'Razya Fahmi Afrianto',
  copyrightLabel: 'RAZYA FAHMI © 2026',
  heroBadge: 'Creative Visual',
  heroNote: 'Selected Video & Motion Works Until 2026',
  portraitImage: '', // Optional: e.g. '/images/portrait.webp' (leave empty to show stylized placeholder)

  // Navigation
  navLinks: [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ],

  // About & Bio
  aboutParagraphs: [
    "I'm Razya Fahmi, a Video Editor and Motion Graphic Designer turning raw footage and bold concepts into crisp, rhythm-driven visual stories. I specialize in kinetic typography, punchy brand reels, and clean editorial cuts.",
    'From dynamic social short-forms to polished commercial edits, every frame is paced with intention—blending sharp storytelling, tasteful motion design, and a playful creative eye.',
  ],

  // Contact Details (displayed beside QR card & Footer CTA)
  contact: {
    email: 'halo@razyafahmi.dev',
    whatsapp: '+62 812 3456 7890',
    whatsappHref: 'https://wa.me/6281234567890',
    instagram: '@razyafahmi',
    instagramHref: 'https://instagram.com',
    portfolioLabel: 'razyafahmi.dev',
    portfolioHref: '#projects',
  },

  // Social Links (Footer)
  socials: [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'Behance', href: 'https://behance.net' },
    { label: 'Vimeo', href: 'https://vimeo.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
  ],

  // Education (About Section)
  education: [
    {
      period: '2022–2026',
      degree: 'B.A. Visual Communication Design',
      school: '[Your University Name]',
    },
    {
      period: '2020–2022',
      degree: 'Motion & Post-Production Track',
      school: '[School / Course Name]',
    },
  ],

  // Software Skills (4-column rounded-square grid)
  softwareSkills: [
    { code: 'Ae', name: 'After Effects' },
    { code: 'Pr', name: 'Premiere Pro' },
    { code: 'Ps', name: 'Photoshop' },
    { code: 'Dr', name: 'DaVinci Resolve' },
    { code: 'Ai', name: 'Illustrator' },
    { code: 'Lr', name: 'Lightroom' },
    { code: 'Au', name: 'Audition' },
    { code: 'Bl', name: 'Blender' },
  ],

  // Working Experience (2-column typographic timeline)
  experience: [
    {
      role: 'Motion Graphic Designer',
      company: '[Creative Studio / Freelance]',
      period: '2024–Present',
    },
    {
      role: 'Short-Form Video Editor',
      company: '[Brand / Agency Name]',
      period: '2023–2024',
    },
    {
      role: 'Post-Production Intern',
      company: '[Production House]',
      period: '2022–2023',
    },
    {
      role: 'Visual Content Creator',
      company: 'Independent Projects',
      period: '2021–2022',
    },
  ],

  // Table Of Content / Services (4 amber squircle cards)
  services: [
    {
      id: 'graphic-design',
      title: 'Graphic Design',
      targetFilter: 'Motion Graphics',
    },
    {
      id: 'photographer',
      title: 'Photographer',
      targetFilter: 'All',
    },
    {
      id: 'videographer',
      title: 'Videographer',
      targetFilter: 'Video Editing',
    },
    {
      id: 'video-photo-editor',
      title: 'Video & Photo Editor',
      targetFilter: 'Short-Form / Reels',
    },
  ],

  // Project Filter Categories
  projectCategories: ['All', 'Motion Graphics', 'Video Editing', 'Short-Form / Reels'],

  // CRITICAL: Start with ONLY 1 default sample video project card
  defaultProjects: [
    {
      id: 'sample-kinetic-reel-2026',
      title: 'Kinetic Brand Launch Opener',
      category: 'Motion Graphics',
      software: 'After Effects',
      aspectRatio: '16:9',
      duration: '01:24',
      videoUrl: 'https://www.youtube.com/watch?v=ScMzIvxBSi4',
      thumbnailUrl: '',
      description: 'High-energy kinetic typography and modular brand opener built for a digital product launch.',
    },
  ],
};
