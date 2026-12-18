import React from 'react';

export interface SocialNetwork {
  id: string;
  name: string;
  bgClass: string;
  ringColor: string;
  majorGlobal?: boolean;
  renderIcon: (className?: string) => React.ReactNode;
}

// Major global social networks — strictly NO WhatsApp anywhere
export const SOCIAL_NETWORKS: SocialNetwork[] = [
  {
    id: 'facebook',
    name: 'Facebook',
    bgClass: 'bg-[#1877F2]',
    ringColor: '#1877F2',
    majorGlobal: true,
    renderIcon: (className = 'w-6 h-6') => (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.7v3h2.5V21h3.3z" />
      </svg>
    ),
  },
  {
    id: 'instagram',
    name: 'Instagram',
    bgClass: 'bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF]',
    ringColor: '#DD2A7B',
    majorGlobal: true,
    renderIcon: (className = 'w-6 h-6') => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    bgClass: 'bg-[#0F0F12]',
    ringColor: '#111111',
    majorGlobal: true,
    renderIcon: (className = 'w-6 h-6') => (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
      </svg>
    ),
  },
  {
    id: 'x',
    name: 'X (Twitter)',
    bgClass: 'bg-[#09090B]',
    ringColor: '#09090B',
    majorGlobal: true,
    renderIcon: (className = 'w-6 h-6') => (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    id: 'youtube',
    name: 'YouTube',
    bgClass: 'bg-[#FF0000]',
    ringColor: '#FF0000',
    majorGlobal: true,
    renderIcon: (className = 'w-6 h-6') => (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.56A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.56 9.38.56 9.38.56s7.5 0 9.38-.56a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
      </svg>
    ),
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    bgClass: 'bg-[#0A66C2]',
    ringColor: '#0A66C2',
    majorGlobal: true,
    renderIcon: (className = 'w-6 h-6') => (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    id: 'telegram',
    name: 'Telegram',
    bgClass: 'bg-[#229ED9]',
    ringColor: '#229ED9',
    majorGlobal: true,
    renderIcon: (className = 'w-6 h-6') => (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M21.93 4.33c.24-.97-.68-1.76-1.6-1.39L2.84 9.75c-.97.38-.92 1.77.07 2.08l4.52 1.4 1.74 5.5c.26.82 1.3.99 1.84.31l2.58-3.22 4.86 3.56c.75.55 1.82.14 2.02-.77l1.46-14.28zM8.68 12.6l8.92-5.6-6.83 7.2-.27 3.02-1.18-3.83-.64-.79z" />
      </svg>
    ),
  },
  {
    id: 'snapchat',
    name: 'Snapchat',
    bgClass: 'bg-[#F5C518]',
    ringColor: '#EAB308',
    majorGlobal: true,
    renderIcon: (className = 'w-6 h-6') => (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M12.166 3C8.55 3 6.84 5.57 6.84 8.39c0 .84.1 1.65.17 2.15-.33.15-.74.1-1.08-.03-.24-.09-.5-.13-.74-.04-.46.17-.64.68-.44 1.12.24.53.92.75 1.53.97.27.1.33.24.22.5-.55 1.25-1.7 2.52-3.27 2.8-.42.08-.72.42-.68.84.05.51.62.78 1.54.93.22.04.34.23.43.55.1.38.28.72.73.72.34 0 .74-.14 1.3-.14.59 0 1.13.21 1.85.64.79.47 1.69.85 2.78.85s1.99-.38 2.78-.85c.72-.43 1.26-.64 1.85-.64.56 0 .96.14 1.3.14.45 0 .63-.34.73-.72.09-.32.21-.51.43-.55.92-.15 1.49-.42 1.54-.93.04-.42-.26-.76-.68-.84-1.57-.28-2.72-1.55-3.27-2.8-.11-.26-.05-.4.22-.5.61-.22 1.29-.44 1.53-.97.2-.44.02-.95-.44-1.12-.24-.09-.5-.05-.74.04-.34.13-.75.18-1.08.03.07-.5.17-1.31.17-2.15C17.49 5.57 15.78 3 12.166 3z" />
      </svg>
    ),
  },
  {
    id: 'pinterest',
    name: 'Pinterest',
    bgClass: 'bg-[#E60023]',
    ringColor: '#E60023',
    renderIcon: (className = 'w-6 h-6') => (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M12.02 2C6.49 2 2 6.49 2 12.02c0 4.24 2.64 7.86 6.36 9.32-.09-.79-.17-2 .04-2.86.18-.78 1.18-5 1.18-5s-.3-.6-.3-1.49c0-1.4.81-2.44 1.82-2.44.86 0 1.27.64 1.27 1.41 0 .86-.55 2.15-.83 3.34-.24 1 .5 1.81 1.48 1.81 1.78 0 3.15-1.88 3.15-4.58 0-2.4-1.72-4.07-4.18-4.07-2.85 0-4.52 2.14-4.52 4.35 0 .86.33 1.79.75 2.29.08.1.09.19.07.29-.08.32-.25 1-.28 1.14-.04.19-.15.23-.34.14-1.27-.59-2.06-2.45-2.06-3.94 0-3.21 2.33-6.16 6.72-6.16 3.53 0 6.27 2.51 6.27 5.87 0 3.5-2.21 6.32-5.27 6.32-1.03 0-2-.54-2.33-1.17l-.63 2.41c-.23.88-.85 1.99-1.27 2.67.96.3 1.97.46 3.02.46 5.53 0 10.02-4.49 10.02-10.02C22.04 6.49 17.55 2 12.02 2z" />
      </svg>
    ),
  },
  {
    id: 'threads',
    name: 'Threads',
    bgClass: 'bg-[#171717]',
    ringColor: '#171717',
    renderIcon: (className = 'w-6 h-6') => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M19 12a7 7 0 1 0-7 7c2.8 0 5.5-1.4 6.5-4.1" />
        <path d="M15.5 11.5c0-2-1.5-3.2-3.5-3.2-2.1 0-3.5 1.4-3.5 3.2 0 1.9 1.4 3.2 3.4 3.2 1.9 0 3.4-1.1 3.6-3.2z" />
        <path d="M15.5 8.5v4.2c0 1.4.8 2.1 1.9 2.1 1.4 0 2.1-1.3 2.1-3.3" />
      </svg>
    ),
  },
  {
    id: 'messenger',
    name: 'Messenger',
    bgClass: 'bg-gradient-to-tr from-[#0084FF] via-[#A033FF] to-[#FF5280]',
    ringColor: '#0084FF',
    renderIcon: (className = 'w-6 h-6') => (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.14 2 11.25c0 2.91 1.45 5.51 3.72 7.21V22l3.4-1.87c.9.25 1.87.38 2.88.38 5.52 0 10-4.14 10-9.25S17.52 2 12 2zm1.07 12.45-2.55-2.72-4.97 2.72 5.47-5.8 2.61 2.72 4.91-2.72-5.47 5.8z" />
      </svg>
    ),
  },
];

export const MAJOR_GLOBAL_NETWORKS: SocialNetwork[] = SOCIAL_NETWORKS.filter(
  (n) => n.majorGlobal
);
