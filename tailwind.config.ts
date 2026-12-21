import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["'Newsreader'", "Georgia", "Cambria", "'Times New Roman'", "serif"],
        sans: ["'Plus Jakarta Sans'", "-apple-system", "BlinkMacSystemFont", "'Segoe UI'", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        parchment: "#F7F3EC",
        "parchment-light": "#FCFBF8",
        "parchment-dark": "#EFE8DC",
        ink: "#1B1714",
        "ink-muted": "#5E564E",
        "ink-subtle": "#857C72",
        espresso: "#18130F",
        "espresso-card": "#241D18",
        "espresso-border": "#3A3028",
        "amber-accent": "#B84F20",
        "amber-hover": "#9D4118",
        "amber-soft": "#F6E9E2",
        "sage-accent": "#3D5F50",
        "sage-soft": "#E8EFEA",
        "stone-border": "#E4DDD0",
        "stone-strong": "#CFC5B4",
      },
    },
  },
  plugins: [],
};

export default config;
