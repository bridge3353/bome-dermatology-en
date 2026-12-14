import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        bg: '#F5F2EE',
        surface: '#EAE3DA',
        porcelain: '#FFFFFF',
        studio: '#FAF8F5',
        ink: '#1B1816',
        muted: '#59504A',
        bronze: '#8C7261',
        field: '#1A1816',
        'field-ink': '#F5F2EE',
        'field-muted': '#B9AEA5',
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // 13px is the floor for any UI label on this site.
        label: ['0.8125rem', { lineHeight: '1.45' }],
        small: ['0.9375rem', { lineHeight: '1.55' }],
        body: ['1.0625rem', { lineHeight: '1.7' }],
        lead: ['clamp(1.25rem, 1.1rem + 0.6vw, 1.5rem)', { lineHeight: '1.55' }],
        h3: ['clamp(1.6rem, 1.3rem + 1vw, 2.15rem)', { lineHeight: '1.1', letterSpacing: '-0.015em' }],
        h2: ['clamp(2.25rem, 1.6rem + 2.6vw, 3.9rem)', { lineHeight: '1.02', letterSpacing: '-0.025em' }],
        h1: ['clamp(2.6rem, 1.4rem + 4.6vw, 5.9rem)', { lineHeight: '0.98', letterSpacing: '-0.028em' }],
        mega: ['clamp(5rem, 18vw, 17rem)', { lineHeight: '0.82', letterSpacing: '-0.04em' }],
      },
      maxWidth: {
        page: '92rem',
        prose: '40rem',
      },
      spacing: {
        gutter: 'clamp(1.25rem, 5.5vw, 6rem)',
        section: 'clamp(6.5rem, 12vw, 12.5rem)',
      },
      transitionTimingFunction: {
        quiet: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      aspectRatio: {
        studio: '3 / 4',
        wide: '16 / 10',
        pano: '21 / 9',
      },
    },
  },
  plugins: [],
};

export default config;
