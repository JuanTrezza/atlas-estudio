/** @type {import('tailwindcss').Config} */
export default {
  // Los estados hover solo aplican con puntero real (no quedan pegados en táctiles).
  future: { hoverOnlyWhenSupported: true },
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'warm-cream': '#EDE8DC',
        'near-black': '#0D0D0D',
        vermilion: '#FF3B1F',
        surface: '#EDE8DC',
        'on-surface': '#0D0D0D',
        'surface-inverted': '#0D0D0D',
        'on-surface-inverted': '#EDE8DC',
        primary: '#0D0D0D',
        'on-primary': '#EDE8DC',
        accent: '#FF3B1F',
        // Variante oscurecida del acento SOLO para texto chico sobre fondo claro (AA 4.5:1; #FF3B1F da 2.91:1).
        'accent-ink': '#CC1900',
        'on-accent': '#0D0D0D',
        muted: '#49473E',
        'muted-inverted': '#AFABA0',
        outline: '#0D0D0D',
        'outline-subtle': '#CBC6BB',
      },
      borderRadius: {
        none: '0px',
        DEFAULT: '0px',
      },
      spacing: {
        'gutter-xs': '4px',
        'gutter-sm': '8px',
        'gutter-md': '16px',
        'gutter-lg': '24px',
        'gutter-xl': '32px',
        section: '96px',
        'page-margin': '32px',
      },
      fontFamily: {
        display: ['"Anton"', 'sans-serif'],
        headline: ['"Archivo Narrow"', 'sans-serif'],
        body: ['"DM Sans Variable"', '"DM Sans"', 'sans-serif'],
        label: ['"JetBrains Mono"', 'monospace'],
      },
      fontSize: {
        'display-xl': ['136px', { lineHeight: 'var(--atlas-leading-display)', letterSpacing: '-0.02em', fontWeight: '400' }],
        'display-xl-mobile': ['36px', { lineHeight: 'var(--atlas-leading-display)', letterSpacing: '-0.01em', fontWeight: '400' }],
        'display-stat': ['160px', { lineHeight: '0.88', letterSpacing: '-0.02em', fontWeight: '400' }],
        'display-stat-mobile': ['48px', { lineHeight: '0.95', letterSpacing: '-0.01em', fontWeight: '400' }],
        'display-lg': ['72px', { lineHeight: 'var(--atlas-leading-display)', letterSpacing: '-0.02em', fontWeight: '700' }],
        'display-lg-mobile': ['32px', { lineHeight: 'var(--atlas-leading-display)', letterSpacing: '-0.02em', fontWeight: '700' }],
        'display-md': ['48px', { lineHeight: 'var(--atlas-leading-display)', letterSpacing: '-0.02em', fontWeight: '700' }],
        'display-md-mobile': ['28px', { lineHeight: 'var(--atlas-leading-display)', letterSpacing: '-0.01em', fontWeight: '700' }],
        'headline-lg': ['36px', { lineHeight: '1.1', letterSpacing: '-0.01em', fontWeight: '700' }],
        'headline-lg-mobile': ['24px', { lineHeight: '1.15', letterSpacing: '-0.01em', fontWeight: '700' }],
        'headline-md': ['24px', { lineHeight: '1.15', letterSpacing: '0em', fontWeight: '700' }],
        'body-lg': ['44px', { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '400' }],
        'body-lg-mobile': ['24px', { lineHeight: '1.3', letterSpacing: '-0.01em', fontWeight: '400' }],
        'body-md': ['16px', { lineHeight: '1.6', letterSpacing: '0em', fontWeight: '400' }],
        'label-lg': ['13px', { lineHeight: '1.2', letterSpacing: '0.08em', fontWeight: '500' }],
        'label-md': ['12px', { lineHeight: '1.2', letterSpacing: '0.1em', fontWeight: '500' }],
        'label-sm': ['12px', { lineHeight: '1.2', letterSpacing: '0.12em', fontWeight: '400' }],
      },
      lineHeight: {
        display: 'var(--atlas-leading-display)',
      },
      transitionDuration: {
        'state-change': '120ms',
      },
      transitionTimingFunction: {
        'state-change': 'cubic-bezier(0.2, 0, 0, 1)',
      },
    },
  },
  plugins: [],
};
