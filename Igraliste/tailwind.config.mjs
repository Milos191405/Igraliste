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
        cream: {
          DEFAULT: "#FAF7F2",
          light: "#FFFDFB",
          dark: "#F1E7DA",
        },
        wood: {
          50: "#FAF5EE",
          100: "#F2E7D8",
          200: "#E6D7C5",
          500: "#C8A780",
          600: "#A8845B",
        },
        ink: {
          DEFAULT: "#24343B",
          dark: "#1B282E",
          muted: "#576268",
        },
        berry: {
          50: "#FDF2F3",
          100: "#FAE2E5",
          200: "#F4C2C9",
          500: "#D96B78",
          600: "#C45764",
        },
        tealbrand: {
          50: "#EEF8F6",
          100: "#D6EFEA",
          200: "#B0DFD7",
          500: "#2E8B82",
          600: "#23726B",
        },
        limebrand: {
          50: "#F1F8EC",
          100: "#DFEFD4",
          200: "#C3E0B0",
          500: "#63A34A",
          600: "#4F8938",
        },
        forest: {
          50: "#EEF5F1",
          100: "#D7E8DF",
          200: "#B2D2C2",
          700: "#245C46",
          800: "#1E4D3B",
          900: "#16382B",
        },
        sunny: {
          50: "#FEF8E7",
          100: "#FCECC2",
          500: "#E0962B",
        },
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        display: ["var(--font-nunito)", "system-ui", "sans-serif"],
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        hand: ["var(--font-caveat)", "cursive"],
      },
      boxShadow: {
        tactile: "0 4px 0 0 rgba(30, 77, 59, 0.14)",
        "tactile-sm": "0 3px 0 0 rgba(30, 77, 59, 0.12)",
        "tactile-lg": "0 6px 0 0 rgba(30, 77, 59, 0.16)",
      },
    },
  },
  plugins: [],
};
