import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Premium neutral palette. Token names kept from v1 so existing
        // class usage remaps cleanly: ink is now the light foreground,
        // paper is the dark page background, estate is the brass accent.
        ink: "#F2EEE4",
        paper: "#0E0D0B",
        card: "#161513",
        cardup: "#1D1B18",
        estate: { DEFAULT: "#C2AD83", dark: "#A89265", light: "#1B1915" },
        saffron: { DEFAULT: "#D9C9A4", light: "#211E18" },
        line: "#2A2723",
        muted: "#A59C8C"
      },
      fontFamily: {
        display: ["Cormorant Garamond", "Georgia", "serif"],
        body: ["Public Sans", "system-ui", "sans-serif"],
        mono: ["IBM Plex Mono", "ui-monospace", "monospace"]
      },
      maxWidth: { shell: "76rem" }
    }
  },
  plugins: []
};
export default config;
