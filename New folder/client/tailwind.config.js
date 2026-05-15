/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        navy: "#0a1f3d",
        "navy-mid": "#132a4a",
        "navy-deep": "#051326",
        schoolred: "#b91c1c",
        "schoolred-bright": "#dc2626",
        cream: "#f4f7fb",
      },
      boxShadow: {
        soft: "0 18px 60px rgba(15, 23, 42, 0.14)",
      },
    },
  },
  plugins: [],
};
