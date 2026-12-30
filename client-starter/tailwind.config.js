/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      // Protita project e sudhu ei rong bodlalei notun look
      colors: { brand: { DEFAULT: "#1d4ed8", dark: "#1e3a8a", soft: "#dbeafe" } },
    },
  },
  plugins: [],
};
