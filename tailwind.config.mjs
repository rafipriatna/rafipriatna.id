import typography from "@tailwindcss/typography";

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "var(--paper)",
        surface: "var(--surface)",
        "surface-2": "var(--surface-2)",
        ink: "var(--ink)",
        "ink-2": "var(--ink-2)",
        "ink-muted": "var(--ink-muted)",
        line: "var(--line)",
        "line-strong": "var(--line-strong)",
        signal: "var(--signal)",
        "signal-hover": "var(--signal-hover)",
        "signal-soft": "var(--signal-soft)",
        moss: "var(--moss)",
        "moss-soft": "var(--moss-soft)",
        "flag-red": "var(--flag-red)",
        "flag-white": "var(--flag-white)",
        neon: "var(--neon)",
      },
      fontFamily: {
        sans: ['"IBM Plex Sans Variable"', "system-ui", "-apple-system", "sans-serif"],
        serif: ['"Source Serif 4"', "Georgia", "Cambria", "serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      borderRadius: {
        DEFAULT: "var(--radius)",
      },
    },
  },
  plugins: [typography],
};
