module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#6366f1",
        secondary: "#ec4899",
        accent: "#f59e0b",
      },
      animation: {
        "slide-up": "slideInUp 0.3s ease-out",
      },
    },
  },
  plugins: [],
  darkMode: "class",
}
