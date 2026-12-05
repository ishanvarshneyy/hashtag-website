/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'bg-base':        '#F5F0DC',
        'bg-container':   '#FFFDF5',
        'bg-hi':          '#D4D0C8',
        'bg-top':         '#C0C0C0',
        'bg-bright':      '#FFFFFF',
        primary:          '#3116E4',
        secondary:        '#DCFF02',
        tertiary:         '#FF34B1',
        'tertiary-ink':   '#C3006C',
        'accent-red':     '#D92B04',
        'accent-crimson': '#B80F0A',
        'text-primary':   '#111111',
        'text-muted':     '#2B2B2B',
        'text-faint':     '#555555',
        outline:          '#111111',
        'outline-var':    '#808080',
      },
      fontFamily: {
        hero:  'var(--font-headline)',
        pixel: 'var(--font-pixel)',
        body:  'var(--font-copy)',
        label: 'var(--font-copy)',
        mono:  'var(--font-copy)',
      },
      boxShadow: {
        'retro':      '4px 4px 0px #111111',
        'retro-lg':   '8px 8px 0px #111111',
        'retro-lime': '6px 6px 0px var(--secondary)',
        'retro-pink': '6px 6px 0px var(--tertiary)',
        'retro-blue': '6px 6px 0px var(--primary)',
        'win95':      'inset -2px -2px 0px #808080, inset 2px 2px 0px #FFFFFF',
        'win95-in':   'inset 2px 2px 0px #808080, inset -2px -2px 0px #FFFFFF',
      },
      animation: {
        marquee: 'marquee 26s linear infinite',
      },
      keyframes: {
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
      },
    },
  },
  plugins: [],
}
