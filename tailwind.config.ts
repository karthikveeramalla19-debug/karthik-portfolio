import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#07080B",
          900: "#0B0D12",
          850: "#101319",
          800: "#151922",
          700: "#1D222C",
          600: "#2A303C",
          border: "#242A35"
        },
        fog: {
          100: "#F5F6F8",
          300: "#C7CBD4",
          500: "#8A90A0",
          600: "#6B7280"
        },
        signal: {
          DEFAULT: "#7C6FFF",
          soft: "#9B90FF",
          dim: "#443C99"
        },
        ember: {
          DEFAULT: "#F5A623",
          soft: "#FFC766"
        }
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"]
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, transparent, rgba(7,8,11,1)), linear-gradient(rgba(124,111,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(124,111,255,0.08) 1px, transparent 1px)",
        "signal-glow":
          "radial-gradient(circle at 50% 0%, rgba(124,111,255,0.25), transparent 60%)"
      },
      boxShadow: {
        glass: "0 1px 0 0 rgba(255,255,255,0.04) inset, 0 8px 32px rgba(0,0,0,0.4)"
      },
      animation: {
        "fade-up": "fadeUp 0.7s cubic-bezier(0.16,1,0.3,1) forwards",
        float: "float 6s ease-in-out infinite"
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" }
        }
      }
    }
  },
  plugins: []
};

export default config;
