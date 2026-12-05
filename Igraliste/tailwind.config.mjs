/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        xs: "270px",
      },
      colors: {
        ink: {
          DEFAULT: "#1E2B37",
          dark: "#15202B",
          muted: "#4B5563",
        },
        berry: {
          50: "#FDF2F8",
          100: "#FCE7F3",
          200: "#FBCFE8",
          500: "#E61E8C",
          600: "#C91678",
        },
        tealbrand: {
          50: "#ECFAF8",
          100: "#D1F4EE",
          200: "#A3E9DD",
          500: "#2FB9A8",
          600: "#239B8C",
        },
        limebrand: {
          50: "#F4FAE8",
          100: "#E6F5CC",
          200: "#CEEB9B",
          500: "#8CC63F",
          600: "#73A82F",
        },
        sunny: {
          50: "#FFFBEB",
          100: "#FEF3C7",
          500: "#F59E0B",
        },
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        display: ["var(--font-nunito)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
