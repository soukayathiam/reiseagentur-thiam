/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FFFDF8",
        butter: "#FFF5D6",
        sun: "#F5C842",
        ink: "#2B2620",
        muted: "#4F473D",
        ochre: "#7A5A00",
        line: "#E6DCC6",
      },
      fontFamily: {
        serif: ['"Fraunces Variable"', "Georgia", "serif"],
        sans: ['"Inter Variable"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
