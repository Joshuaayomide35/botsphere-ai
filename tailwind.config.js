import animate from "tailwindcss-animate";

/** Botsphere console: shadcn/ui new-york, zinc base. Retell-style density. */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["Inter", "system-ui", "sans-serif"], mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"] },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: { DEFAULT: "hsl(var(--primary))", foreground: "hsl(var(--primary-foreground))" },
        secondary: { DEFAULT: "hsl(var(--secondary))", foreground: "hsl(var(--secondary-foreground))" },
        destructive: { DEFAULT: "hsl(var(--destructive))", foreground: "hsl(var(--destructive-foreground))" },
        muted: { DEFAULT: "hsl(var(--muted))", foreground: "hsl(var(--muted-foreground))" },
        accent: { DEFAULT: "hsl(var(--accent))", foreground: "hsl(var(--accent-foreground))" },
        popover: { DEFAULT: "hsl(var(--popover))", foreground: "hsl(var(--popover-foreground))" },
        // Brand: deep ocean teal. Active nav marker, focus, switches, chart bars, links. Primary buttons stay ink (zinc-900).
        brand: { 50: "#EEF7F8", 100: "#D5ECEF", 200: "#A9D7DD", 300: "#73BAC4", 500: "#1F8494", 600: "#0F6E7D", 700: "#0C5967", 800: "#0A4752", 900: "#07343C" },
        success: "#16A34A",
        danger: "#DC2626",
        warning: "#D97706",
      },
      keyframes: {
        "accordion-down": { from: { height: "0" }, to: { height: "var(--radix-accordion-content-height)" } },
        "accordion-up": { from: { height: "var(--radix-accordion-content-height)" }, to: { height: "0" } },
      },
      animation: { "accordion-down": "accordion-down 0.15s ease-out", "accordion-up": "accordion-up 0.15s ease-out" },
      borderRadius: { lg: "var(--radius)", md: "calc(var(--radius) - 0px)", sm: "calc(var(--radius) - 2px)" },
    },
  },
  plugins: [animate],
};
