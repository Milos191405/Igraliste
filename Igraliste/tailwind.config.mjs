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
          50: "#FDF4F6",
          100: "#FCE7EC",
          200: "#F7CED9",
          500: "#E26D8A",
          600: "#CC5875",
        },
        tealbrand: {
          50: "#EEF9F7",
          100: "#D7F1EC",
          200: "#B0E3DA",
          500: "#3FB3A5",
          600: "#2F998C",
        },
        limebrand: {
          50: "#F5FAEE",
          100: "#E8F3D8",
          200: "#D2E7B3",
          500: "#89BC56",
          600: "#72A341",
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
