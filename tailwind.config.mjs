/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}', '!./src/components/HeroFormStyles.astro'],
  theme: {
    extend: {
      colors: {
        ink: 'var(--ink)', primary: 'var(--primary)', accent: 'var(--accent)',
        sand: 'var(--sand)', line: 'var(--line)', muted: 'var(--muted)', sage: 'var(--sage)',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', 'Georgia', 'serif'],
        body: ['"Source Sans 3 Variable"', 'Segoe UI', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: { container: 'var(--container-width)' },
    },
  },
  plugins: [],
};
