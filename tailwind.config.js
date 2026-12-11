/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Plus Jakarta Sans", "sans-serif"],
      },
      colors: {
        ink: "#0b1220",
        blue: "#2563eb",
        teal: "#14b8a6",
      },
    },
  },
  plugins: [],
};
