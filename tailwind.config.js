/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#1F1B16",
          800: "#2B2620",
          700: "#38322A",
        },
        paper: "#FAF6EE",
        forest: {
          DEFAULT: "#19673B",
          50: "#EAF3EC",
          400: "#2C8557",
          600: "#145030",
          900: "#0D3620",
        },
        ember: {
          DEFAULT: "#F66304",
          600: "#C7591A",
        },
      },
      fontFamily: {
        display: ["Fraunces", "ui-serif", "Georgia", "serif"],
        sans: ["Manrope", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      maxWidth: {
        prose: "42rem",
        content: "1280px",
      },
      letterSpacing: {
        widest2: "0.2em",
      },
    },
  },
  plugins: [],
};
