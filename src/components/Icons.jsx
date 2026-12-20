import React from 'react'

/* ── Signature 3-glyph zine divider (8-point burst, 4-point diamond, clover) ── */
export function BurstIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 64 64" fill="currentColor" className={className} aria-hidden="true">
      <path d="M32 2l5.8 14.5L53 8l-4.2 15.8L63 29l-14.2 6.8L54 51l-15.2-4.6L32 62l-6.8-15.6L10 51l5.2-15.2L1 29l14.2-5.2L11 8l15.2 8.5L32 2z" />
    </svg>
  )
}

export function SparkleIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 64 64" fill="currentColor" className={className} aria-hidden="true">
      <path d="M32 3c2 17 12 27 29 29-17 2-27 12-29 29-2-17-12-27-29-29 17-2 27-12 29-29z" />
    </svg>
  )
}

export function ClubIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 64 64" fill="currentColor" className={className} aria-hidden="true">
      <circle cx="32" cy="19" r="12" />
      <circle cx="19" cy="34" r="11.5" />
      <circle cx="45" cy="34" r="11.5" />
      <path d="M27 38h10l5 19H22l5-19z" />
    </svg>
  )
}

export function GlyphTrio({ className = 'gap-3 text-[#111111]', size = 'w-6 h-6 md:w-7 md:h-7' }) {
  return (
    <div className={`inline-flex items-center ${className}`}>
      <BurstIcon className={size} />
      <SparkleIcon className={size} />
      <ClubIcon className={size} />
    </div>
  )
}

export function GithubMark({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  )
}

export function InstagramMark({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}

/* ── Official-style rounded-square Skills Grid icons ── */
export const SKILL_ITEMS = [
  {
    name: 'TypeScript',
    bg: '#3178C6',
    content: (
      <span className="font-bold text-white text-[18px] tracking-tighter select-none" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
        TS
      </span>
    ),
  },
  {
    name: 'JavaScript',
    bg: '#F7DF1E',
    content: (
      <span className="font-extrabold text-[#111111] text-[18px] tracking-tighter select-none" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
        JS
      </span>
    ),
  },
  {
    name: 'Python',
    bg: '#1E293B',
    content: (
      <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
        <path
          fill="#3776AB"
          d="M23.7 6c-7.6 0-7.2 3.3-7.2 3.3l.01 3.4h7.3v1.1H13.6S8.8 13.3 8.8 20.9s4.2 7.4 4.2 7.4h2.5v-3.5s-.1-4.2 4.1-4.2h7.2s4-.06 4-3.9V10.1S31.4 6 23.7 6zm-4 2.4a1.3 1.3 0 110 2.6 1.3 1.3 0 010-2.6z"
        />
        <path
          fill="#FFD43B"
          d="M24.3 42c7.6 0 7.2-3.3 7.2-3.3l-.01-3.4h-7.3v-1.1h10.2s4.8.5 4.8-7.1-4.2-7.4-4.2-7.4h-2.5v3.5s.1 4.2-4.1 4.2h-7.2s-4 .06-4 3.9v6.6S16.6 42 24.3 42zm4-2.4a1.3 1.3 0 110-2.6 1.3 1.3 0 010 2.6z"
        />
      </svg>
    ),
  },
  {
    name: 'React',
    bg: '#0B1320',
    content: (
      <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" aria-hidden="true">
        <circle cx="24" cy="24" r="3.4" fill="#61DAFB" />
        <ellipse cx="24" cy="24" rx="16" ry="6.2" stroke="#61DAFB" strokeWidth="2.2" />
        <ellipse cx="24" cy="24" rx="16" ry="6.2" stroke="#61DAFB" strokeWidth="2.2" transform="rotate(60 24 24)" />
        <ellipse cx="24" cy="24" rx="16" ry="6.2" stroke="#61DAFB" strokeWidth="2.2" transform="rotate(120 24 24)" />
      </svg>
    ),
  },
  {
    name: 'After Effects',
    bg: '#00005B',
    border: '#9999FF',
    content: (
      <span className="font-bold text-[#9999FF] text-[19px] tracking-tight select-none" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
        Ae
      </span>
    ),
  },
  {
    name: 'Blender',
    bg: '#F4F4F2',
    border: '#E5E5E0',
    content: (
      <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
        <path
          fill="#E87D0D"
          d="M27.8 20.3L19.5 14a1.6 1.6 0 00-2 2.5l4.9 3.7H11.8a1.6 1.6 0 000 3.2h7.6l-7.2 5.6a1.7 1.7 0 102.1 2.7l7.5-5.8c-.2 5.4 4.2 9.9 9.7 9.9 5.6 0 10.1-4.3 10.1-9.6 0-5.4-4.5-9.7-10.1-9.7-1.3 0-2.5.2-3.7.7zm3.7 12.1a4 4 0 110-8 4 4 0 010 8z"
        />
        <circle cx="31.5" cy="28.4" r="2.7" fill="#265787" />
      </svg>
    ),
  },
  {
    name: 'Claude',
    bg: '#D97757',
    content: (
      <svg viewBox="0 0 48 48" className="w-7 h-7" fill="#FFF7F2" aria-hidden="true">
        <path d="M24 6l2.4 13.6L38 11l-8.6 11.6L43 24l-13.6 2.4L38 37l-11.6-8.6L24 42l-2.4-13.6L10 37l8.6-10.6L5 24l13.6-1.4L10 11l11.6 8.6L24 6z" />
      </svg>
    ),
  },
  {
    name: 'AI / ML',
    bg: '#141414',
    border: '#E61923',
    content: (
      <span className="font-bold text-white text-[13px] leading-none tracking-tight select-none text-center" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
        AI<span className="text-[#E61923]">/</span>ML
      </span>
    ),
  },
  {
    name: 'Swift',
    bg: '#F05138',
    content: (
      <svg viewBox="0 0 48 48" className="w-7 h-7" fill="#FFFFFF" aria-hidden="true">
        <path d="M35.5 29.8c1.4-4.2.5-9.5-2.6-13.9 4.5 2.7 7.1 7.6 6.8 12.8-.2 2.9-.9 5.5-2.1 7.6 1.2 1.2 1.8 2.6 1.8 4.2-3.4-1.8-6.4-1.4-9.8.3-4.3 2.1-10.1 2.2-15.6-.7-4.4-2.3-7.6-5.9-9.2-9.9 2.4 2.1 5.3 3.7 8.4 4.5 3.1.8 6.4.6 9.3-.4-5.1-3.3-9.3-8-12-13.6 2.9 2.8 6.3 5 9.9 6.6-2.8-2.9-5-6.4-6.4-10.3 3.8 3.6 8.4 6.5 13.4 8.5-.4-2.8-1.4-5.7-3-8.5 5 3.3 8.8 8.3 10.6 14 .3.9.4 1.8.5 2.8z" />
      </svg>
    ),
  },
]
